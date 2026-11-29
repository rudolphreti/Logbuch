import { useEffect, useLayoutEffect, useRef, useState, type ChangeEvent } from 'react';
import { ModuleNav } from './ModuleNav';
import { albumTemplates } from './album-templates';
import {
  frameGeometry,
  gridHeight,
  gridWidth,
  paintAlbumPage,
  prepareAlbumPhoto,
  type AlbumTemplate,
} from './album-canvas';
import { openAlbum, saveAlbum, type AlbumPage, type AlbumProject } from './album-storage';
import { imageAsset } from './image-assets';

const templates = new Map(albumTemplates.map((template) => [template.name, template]));
const initialProject: AlbumProject = { title: 'Unser Klassenfotoalbum', pages: [] };

export function Album() {
  const [project, setProject] = useState(initialProject);
  const projectRef = useRef(project);
  const database = useRef<IDBDatabase>(null);
  const saveSequence = useRef(0);
  const [loaded, setLoaded] = useState(false);
  const [storage, setStorage] = useState('Album wird geöffnet …');
  const [message, setMessage] = useState('');
  const [pageId, setPageId] = useState<string>();
  const activePageId = useRef<string>(undefined);
  const [frame, setFrame] = useState<number>();
  const picker = useRef<HTMLDialogElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const upload = useRef<{ pageId: string; frame: number }>(null);
  const pendingPhoto = useRef(false);
  const active = project.pages.find((page) => page.id === pageId);

  useEffect(() => {
    let mounted = true;
    openAlbum()
      .then(
        ({ database: db, project: saved }) => {
          if (!mounted) {
            db.close();
            return;
          }
          database.current = db;
          projectRef.current = saved;
          setProject(saved);
          activePageId.current = saved.pages[0]?.id;
          setPageId(activePageId.current);
          setStorage('Am Gerät gespeichert');
        },
        () => {
          if (mounted) setStorage('Lokaler Speicher nicht verfügbar. Sichere Seiten als PNG.');
        },
      )
      .finally(() => {
        if (mounted) setLoaded(true);
      });
    return () => {
      mounted = false;
      database.current?.close();
      database.current = null;
    };
  }, []);

  function update(next: AlbumProject) {
    projectRef.current = next;
    setProject(next);
    const db = database.current;
    if (!db) return;
    const sequence = ++saveSequence.current;
    setStorage('Wird gespeichert …');
    saveAlbum(db, next).then(
      () => {
        if (sequence === saveSequence.current) setStorage('Am Gerät gespeichert');
      },
      () => {
        if (sequence === saveSequence.current) setStorage('Album konnte nicht gespeichert werden.');
      },
    );
  }

  function selectPage(id: string | undefined) {
    activePageId.current = id;
    setPageId(id);
    setFrame(undefined);
    setMessage('');
  }

  function addPage(template: AlbumTemplate) {
    const page = {
      id: crypto.randomUUID(),
      template: template.name,
      photos: Array<null>(template.frames.length).fill(null),
    };
    update({ ...project, pages: [...project.pages, page] });
    picker.current?.close();
    selectPage(page.id);
  }

  function movePage(index: number, direction: number) {
    const pages = [...project.pages];
    const next = index + direction;
    [pages[index], pages[next]] = [pages[next], pages[index]];
    update({ ...project, pages });
  }

  function removePage(index: number) {
    if (!window.confirm('Diese Albumseite entfernen?')) return;
    const pages = project.pages.filter((_, position) => position !== index);
    update({ ...project, pages });
    if (project.pages[index].id === pageId) selectPage((pages[index] ?? pages[index - 1])?.id);
  }

  function choosePhoto(index: number) {
    if (!active || pendingPhoto.current) return;
    upload.current = { pageId: active.id, frame: index };
    fileInput.current?.click();
  }

  function updatePhoto(id: string, index: number, photo: string | null) {
    const current = projectRef.current;
    if (!current.pages.some((page) => page.id === id)) return;
    update({
      ...current,
      pages: current.pages.map((page) =>
        page.id === id
          ? {
              ...page,
              photos: page.photos.map((source, position) => (position === index ? photo : source)),
            }
          : page,
      ),
    });
  }

  async function receivePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = '';
    const target = upload.current;
    if (!file || !target || pendingPhoto.current) return;
    setMessage('');
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 30 * 1024 * 1024) {
      setMessage('Wähle ein JPG-, PNG- oder WebP-Foto mit höchstens 30 MB.');
      return;
    }
    pendingPhoto.current = true;
    try {
      updatePhoto(target.pageId, target.frame, await prepareAlbumPhoto(file));
      if (activePageId.current === target.pageId) setFrame(target.frame);
    } catch {
      setMessage('Das Foto konnte nicht geöffnet werden.');
    } finally {
      pendingPhoto.current = false;
    }
  }

  return (
    <>
      <ModuleNav current="album" />
      <main className="album">
        <header className="album-heading">
          <div>
            <h1>Klassenfotoalbum</h1>
            <p id="album-storage" role="status">
              {storage}
            </p>
          </div>
          <label className="album-name">
            Albumname
            <input
              id="album-title"
              maxLength={80}
              value={project.title}
              disabled={!loaded}
              onChange={(event) => update({ ...project, title: event.currentTarget.value })}
            />
          </label>
        </header>
        <div className="album-layout">
          <aside className="album-sidebar">
            <div className="album-section-heading">
              <h2>Deine Seiten</h2>
              <button
                className="button button-primary"
                type="button"
                disabled={!loaded}
                onClick={() => picker.current?.showModal()}
              >
                Seite hinzufügen
              </button>
            </div>
            <ol id="album-pages">
              {project.pages.map((page, index) => (
                <li key={page.id}>
                  <button
                    type="button"
                    className="album-page-select"
                    aria-current={page.id === pageId || undefined}
                    onClick={() => selectPage(page.id)}
                  >
                    {index + 1}. {page.template}
                  </button>
                  <div className="album-page-actions">
                    <button
                      type="button"
                      className="button button-light"
                      disabled={index === 0}
                      aria-label={`Seite ${index + 1} nach oben verschieben`}
                      onClick={() => movePage(index, -1)}
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      className="button button-light"
                      disabled={index === project.pages.length - 1}
                      aria-label={`Seite ${index + 1} nach unten verschieben`}
                      onClick={() => movePage(index, 1)}
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      className="button button-light"
                      aria-label={`Seite ${index + 1} entfernen`}
                      onClick={() => removePage(index)}
                    >
                      Entfernen
                    </button>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
          <section className="album-editor" aria-label="Albumseite bearbeiten">
            {active ? (
              <AlbumEditor
                key={active.id}
                page={active}
                pageNumber={project.pages.indexOf(active) + 1}
                title={project.title}
                frame={frame}
                selectFrame={setFrame}
                choosePhoto={choosePhoto}
                removePhoto={(index) => {
                  updatePhoto(active.id, index, null);
                  setFrame(undefined);
                }}
              />
            ) : (
              <div id="album-empty">
                <h2>Wähle eine Vorlage für deine erste Seite</h2>
                <button
                  className="button button-primary"
                  type="button"
                  disabled={!loaded}
                  onClick={() => picker.current?.showModal()}
                >
                  Vorlagen ansehen
                </button>
              </div>
            )}
            <p id="album-message" role="status">
              {message}
            </p>
          </section>
        </div>
        <input
          id="album-file"
          ref={fileInput}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          hidden
          onChange={receivePhoto}
        />
      </main>
      <dialog id="album-picker" ref={picker} aria-labelledby="album-picker-title">
        <div className="album-section-heading">
          <h2 id="album-picker-title">Seitenvorlage auswählen</h2>
          <form method="dialog">
            <button className="button button-light">Schließen</button>
          </form>
        </div>
        <div id="album-templates">
          {albumTemplates.map((template) => (
            <button
              key={template.file}
              className="album-template"
              type="button"
              onClick={() => addPage(template)}
            >
              <img src={imageAsset(template.file)} loading="lazy" alt="" width={1054} height={1492} />
              {template.name}
            </button>
          ))}
        </div>
      </dialog>
    </>
  );
}

interface EditorProps {
  page: AlbumPage;
  pageNumber: number;
  title: string;
  frame: number | undefined;
  selectFrame(index: number): void;
  choosePhoto(index: number): void;
  removePhoto(index: number): void;
}

function AlbumEditor({ page, pageNumber, title, frame, selectFrame, choosePhoto, removePhoto }: EditorProps) {
  const template = templates.get(page.template)!;
  const canvas = useRef<HTMLCanvasElement>(null);
  const [frames, setFrames] = useState<ReturnType<typeof frameGeometry>>([]);
  const [painted, setPainted] = useState<AlbumPage>();
  const [error, setError] = useState('');

  useLayoutEffect(() => setFrames(frameGeometry(template)), [template]);
  useEffect(() => {
    const controller = new AbortController();
    setError('');
    paintAlbumPage(canvas.current!, template, page.photos, controller.signal).then(
      () => {
        if (!controller.signal.aborted) setPainted(page);
      },
      () => {
        if (!controller.signal.aborted) setError('Die Seite konnte nicht vollständig geladen werden.');
      },
    );
    return () => controller.abort();
  }, [page, template]);

  function download() {
    const name = (title.trim() || 'Klassenfotoalbum').replace(/[^\p{L}\p{N}_-]+/gu, '-');
    canvas.current?.toBlob((blob) => {
      if (!blob) {
        setError('Die PNG-Datei konnte nicht erstellt werden.');
        return;
      }
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `${name}-seite-${pageNumber}.png`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 10000);
    }, 'image/png');
  }

  return (
    <div id="album-page">
      <div className="album-section-heading">
        <h2>{page.template}</h2>
        <button
          className="button button-primary"
          type="button"
          disabled={painted !== page}
          onClick={download}
        >
          Seite als PNG speichern
        </button>
      </div>
      <div id="album-stage" className="page-surface">
        <canvas
          id="album-canvas"
          ref={canvas}
          width={1054}
          height={1492}
          aria-label="Vorschau der Albumseite"
        />
        <div className="page-overlays">
          {frames.map((box, index) => {
            const filled = Boolean(page.photos[index]);
            return (
              <button
                key={index}
                className="album-frame"
                type="button"
                aria-pressed={frame === index}
                aria-label={`Foto ${index + 1} ${filled ? 'auswählen' : 'hinzufügen'}`}
                style={{
                  left: `${((box.x + box.w / 2) / gridWidth) * 100}%`,
                  top: `${((box.y + box.h / 2) / gridHeight) * 100}%`,
                }}
                onClick={() => (filled ? selectFrame(index) : choosePhoto(index))}
              >
                {filled ? index + 1 : '+'}
              </button>
            );
          })}
        </div>
      </div>
      {frame !== undefined && (
        <div id="album-photo-controls">
          <button className="button button-light" type="button" onClick={() => choosePhoto(frame)}>
            Foto austauschen
          </button>
          <button className="button button-light" type="button" onClick={() => removePhoto(frame)}>
            Foto entfernen
          </button>
        </div>
      )}
      {error && <p role="status">{error}</p>}
    </div>
  );
}
