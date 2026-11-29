import { useEffect } from 'react';
import { ModuleNav } from './ModuleNav';
import { startDiary } from './diary-editor';

export function Diary() {
  useEffect(() => startDiary(), []);
  return (
    <>
      <svg className="svg-sprite" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <symbol id="i-anchor" viewBox="0 0 24 24">
            <circle cx="12" cy="5" r="2" />
            <path d="M12 7v14M8 11h8M3 13v3a9 9 0 0 0 18 0v-3M1 15l2-2 3 2m12 0 3-2 2 2" />
          </symbol>
          <symbol id="i-upload" viewBox="0 0 24 24">
            <path d="M12 16V3m-5 5 5-5 5 5M4 15v5h16v-5" />
          </symbol>
          <symbol id="i-download" viewBox="0 0 24 24">
            <path d="M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5" />
          </symbol>
          <symbol id="i-image" viewBox="0 0 24 24">
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <circle cx="8" cy="8" r="1.5" />
            <path d="m4 18 5-6 4 4 3-5 5 7" />
          </symbol>
          <symbol id="i-plus" viewBox="0 0 24 24">
            <path d="M12 5v14M5 12h14" />
          </symbol>
          <symbol id="i-check" viewBox="0 0 24 24">
            <path d="m5 12 4 4L19 6" />
          </symbol>
          <symbol id="i-chevron" viewBox="0 0 24 24">
            <path d="m9 5 7 7-7 7" />
          </symbol>
          <symbol id="i-text" viewBox="0 0 24 24">
            <path d="M4 6V3h16v3M12 3v18M8 21h8" />
          </symbol>
          <symbol id="i-reset" viewBox="0 0 24 24">
            <path d="M3 9a9 9 0 1 1 0 6M3 3v6h6" />
          </symbol>
          <symbol id="i-undo" viewBox="0 0 24 24">
            <path d="m9 5-6 6 6 6M3 11h12a6 6 0 0 1 6 6v3" />
          </symbol>
          <symbol id="i-redo" viewBox="0 0 24 24">
            <path d="m15 5 6 6-6 6m6-6H9a6 6 0 0 0-6 6v3" />
          </symbol>
          <symbol id="i-trash" viewBox="0 0 24 24">
            <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7" />
          </symbol>
          <symbol id="i-swap" viewBox="0 0 24 24">
            <path d="M3 7h17m-4-4 4 4-4 4M21 17H4m4-4-4 4 4 4" />
          </symbol>
          <symbol id="i-info" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 11v6m0-10v1" />
          </symbol>
          <symbol id="i-move" viewBox="0 0 24 24">
            <path d="M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3m14-6 3 3-3 3" />
          </symbol>
          <symbol id="i-close" viewBox="0 0 24 24">
            <path d="m6 6 12 12M6 18 18 6" />
          </symbol>
          <symbol id="i-expand" viewBox="0 0 24 24">
            <path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6" />
          </symbol>
          <symbol id="i-eye" viewBox="0 0 24 24">
            <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" />
            <circle cx="12" cy="12" r="3" />
          </symbol>
          <symbol id="i-spark" viewBox="0 0 24 24">
            <path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5ZM20 2v4m-2-2h4" />
          </symbol>
          <symbol id="i-book" viewBox="0 0 24 24">
            <path d="M12 5v16M3 3l9 2 9-2v16l-9 2-9-2Z" />
          </symbol>
          <symbol id="i-lock" viewBox="0 0 24 24">
            <rect x="5" y="10" width="14" height="11" rx="2" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3" />
          </symbol>
        </defs>
      </svg>
      <ModuleNav current="diary" />
      <header className="app-header">
        <a className="brand" href="./" aria-label="Logbuch — Startseite">
          <span className="brand-mark">
            <svg>
              <use href="#i-anchor" />
            </svg>
          </span>
          <span>
            logbuch<span className="brand-dot">.</span>
          </span>
          <span className="studio-label">STUDIO</span>
        </a>
        <span className="header-divider"></span>
        <div className="project-name">
          <input
            id="project-title"
            aria-label="Projektname"
            maxLength={80}
            defaultValue="Unser großes Abenteuer"
          />
          <span className="project-tag">Persönliches Projekt</span>
        </div>
        <div className="header-actions">
          <span id="save-status" className="save-status" role="status">
            <span className="status-dot"></span> Projekt wird geladen …
          </span>
          <button className="button button-quiet" id="help-button" aria-label="So funktioniert’s">
            <svg>
              <use href="#i-info" />
            </svg>
          </button>
          <span className="action-divider"></span>
          <button className="button button-light" id="upload-button">
            <svg>
              <use href="#i-plus" />
            </svg>
            <span>Fotos hinzufügen</span>
          </button>
          <button className="button button-light" id="import-button">
            <svg>
              <use href="#i-upload" />
            </svg>
            <span>JSON importieren</span>
          </button>
          <button className="button button-primary" id="export-button">
            <svg>
              <use href="#i-download" />
            </svg>
            Exportieren<span className="export-count">2</span>
          </button>
        </div>
      </header>
      <main className="editor">
        <section className="workspace" aria-label="Logbuch bearbeiten">
          <div className="workspace-toolbar">
            <div className="view-switch" role="group" aria-label="Seitenansicht">
              <button className="active" data-view="spread">
                <svg>
                  <use href="#i-book" />
                </svg>
                Beide Seiten
              </button>
              <button data-view="0">1</button>
              <button data-view="1">2</button>
            </div>
            <p className="editing-hint">
              Klicke auf einen Rahmen für ein Foto oder auf ein Textfeld zum Schreiben.
            </p>
            <div className="history-controls">
              <button
                className="icon-button"
                id="undo-button"
                aria-label="Rückgängig"
                title="Rückgängig (Strg+Z)"
                disabled
              >
                <svg>
                  <use href="#i-undo" />
                </svg>
              </button>
              <button
                className="icon-button"
                id="redo-button"
                aria-label="Wiederholen"
                title="Wiederholen (Strg+Umschalt+Z)"
                disabled
              >
                <svg>
                  <use href="#i-redo" />
                </svg>
              </button>
              <span className="toolbar-divider"></span>
              <button
                className="icon-button"
                id="preview-button"
                aria-label="Vorschau ohne Markierungen"
                title="Vorschau ohne Markierungen"
                aria-pressed="false"
              >
                <svg>
                  <use href="#i-eye" />
                </svg>
              </button>
            </div>
          </div>
          <div className="canvas-scroller" id="canvas-scroller">
            <div className="spread" id="spread">
              <article className="page-wrap" data-page="0">
                <div className="page-caption">
                  <span>SEITE 01</span>
                  <span>Unsere Reise</span>
                </div>
                <div className="page-surface">
                  <canvas
                    id="page-0"
                    width="1054"
                    height="1492"
                    aria-label="Erste Seite: Reisetagebuch"
                  ></canvas>
                  <div className="page-overlays" id="overlays-0"></div>
                </div>
              </article>
              <article className="page-wrap" data-page="1">
                <div className="page-caption">
                  <span>SEITE 02</span>
                  <span>Abenteuer in Bildern</span>
                </div>
                <div className="page-surface">
                  <canvas
                    id="page-1"
                    width="1054"
                    height="1492"
                    aria-label="Zweite Seite: acht Fotos und Erinnerungen"
                  ></canvas>
                  <div className="page-overlays" id="overlays-1"></div>
                </div>
              </article>
            </div>
          </div>
          <div className="workspace-footer">
            <span className="photo-count-label">
              <svg>
                <use href="#i-image" />
              </svg>
              <span id="photo-count">0 / 9</span>
              <span>Fotos</span>
            </span>
            <span>
              <span className="live-dot"></span>Alle Änderungen werden automatisch gespeichert
            </span>
            <div className="canvas-zoom">
              <button className="icon-button" id="zoom-out" aria-label="Seiten verkleinern">
                −
              </button>
              <button id="fit-button" title="An die Ansicht anpassen">
                Einpassen
              </button>
              <button className="icon-button" id="zoom-in" aria-label="Seiten vergrößern">
                +
              </button>
            </div>
          </div>
        </section>
      </main>
      <div
        id="photo-toolbar"
        className="photo-toolbar"
        role="toolbar"
        aria-label="Werkzeuge für das ausgewählte Foto"
        hidden
      >
        <div className="photo-toolbar-top">
          <strong id="selected-title">Foto 01</strong>
          <span>Zwei Finger: Zoom und Drehung</span>
          <button id="close-photo-tools" className="icon-button" aria-label="Bildausschnitt bestätigen">
            <svg>
              <use href="#i-check" />
            </svg>
          </button>
        </div>
        <div className="photo-toolbar-controls">
          <button id="photo-minus" className="icon-button" aria-label="Foto verkleinern">
            −
          </button>
          <input
            id="photo-zoom"
            type="range"
            min="0.001"
            max="6"
            step="0.001"
            defaultValue="1"
            aria-label="Fotovergrößerung"
          />
          <button id="photo-plus" className="icon-button" aria-label="Foto vergrößern">
            +
          </button>
          <input
            id="photo-scale"
            type="number"
            inputMode="decimal"
            step="any"
            min="0"
            max="600"
            defaultValue="100"
            aria-label="Fotogröße in Prozent"
            title="Gib einen beliebigen Prozentwert größer als null ein"
          />
          <span className="scale-unit">%</span>
          <span className="toolbar-divider"></span>
          <button
            id="replace-photo"
            className="icon-button"
            aria-label="Foto austauschen"
            title="Foto austauschen"
          >
            <svg>
              <use href="#i-swap" />
            </svg>
          </button>
          <button
            id="reset-crop"
            className="icon-button"
            aria-label="Bildausschnitt zurücksetzen"
            title="Bildausschnitt zurücksetzen"
          >
            <svg>
              <use href="#i-reset" />
            </svg>
          </button>
          <button
            id="remove-photo"
            className="icon-button"
            aria-label="Ausgewähltes Foto entfernen"
            title="Foto entfernen"
          >
            <svg>
              <use href="#i-trash" />
            </svg>
          </button>
        </div>
        <div className="photo-rotation-controls">
          <span>Drehung</span>
          <button id="rotate-left" className="icon-button" aria-label="Foto um 90 Grad nach links drehen">
            ↶
          </button>
          <label>
            <input
              id="photo-rotation"
              type="number"
              step="1"
              defaultValue="0"
              aria-label="Fotodrehung in Grad"
            />
            °
          </label>
          <button id="rotate-right" className="icon-button" aria-label="Foto um 90 Grad nach rechts drehen">
            ↷
          </button>
        </div>
      </div>
      <input id="photos-input" type="file" accept="image/jpeg,image/png,image/webp" multiple hidden />
      <input id="replace-input" type="file" accept="image/jpeg,image/png,image/webp" hidden />
      <input id="json-input" type="file" accept="application/json,.json" hidden />
      <div id="toast" className="toast" role="status" hidden></div>
      <dialog id="export-dialog">
        <div className="dialog-top">
          <div>
            <span className="eyebrow">BEREIT ZUM SPEICHERN</span>
            <h2>Erinnerungen zum Mitnehmen.</h2>
          </div>
          <button className="icon-button close-dialog" aria-label="Schließen">
            <svg>
              <use href="#i-close" />
            </svg>
          </button>
        </div>
        <p>Beide Seiten, alle Fotos und deine Geschichte.</p>
        <button id="download-png" className="export-option">
          <span className="export-icon">
            <svg>
              <use href="#i-image" />
            </svg>
          </span>
          <span>
            <strong>PNG herunterladen</strong>
            <small>2 einzelne Dateien · jeweils 1054 × 1492 px</small>
          </span>
          <svg>
            <use href="#i-download" />
          </svg>
        </button>
        <section id="png-downloads" hidden>
          <p>Deine Dateien sind fertig. Du kannst jede Seite auch einzeln herunterladen.</p>
          <div id="png-download-links"></div>
        </section>
        <button id="download-json" className="export-option">
          <span className="export-icon">
            <svg>
              <use href="#i-book" />
            </svg>
          </span>
          <span>
            <strong>Projekt als JSON speichern</strong>
            <small>Fotos, Bildausschnitte und Texte · zum Weiterbearbeiten</small>
          </span>
          <svg>
            <use href="#i-download" />
          </svg>
        </button>
        <div className="dialog-note">
          <svg>
            <use href="#i-info" />
          </svg>
          Die JSON-Datei ist deine Sicherungskopie. Importiere sie auf einem anderen Gerät, um
          weiterzuarbeiten.
        </div>
      </dialog>
      <dialog id="help-dialog">
        <div className="dialog-top">
          <div>
            <span className="eyebrow">WILLKOMMEN AN BORD</span>
            <h2>Dein Logbuch in 3 Schritten.</h2>
          </div>
          <button className="icon-button close-dialog" aria-label="Schließen">
            <svg>
              <use href="#i-close" />
            </svg>
          </button>
        </div>
        <ol className="help-steps">
          <li>
            <strong>9 Fotos hinzufügen</strong>
            <span>
              Wähle alle Fotos auf einmal aus oder füge sie einzeln hinzu. Das erste kommt auf die erste
              Seite, die übrigen auf die zweite. Du kannst auch einen Rahmen anklicken oder eine Datei
              hineinziehen.
            </span>
          </li>
          <li>
            <strong>Gestalten und erzählen</strong>
            <span>
              Verschiebe Fotos frei im Rahmen. Am Smartphone verschiebst du mit einem Finger; mit zwei Fingern
              kannst du zoomen und drehen. Mit dem Regler oder dem Mausrad änderst du die Größe. Du kannst
              auch einen beliebigen positiven Prozentwert eingeben. Freie Flächen bleiben weiß. Klicke auf ein
              Textfeld und schreibe direkt auf die Seite. Die Fotowerkzeuge erscheinen beim ausgewählten
              Rahmen.
            </span>
          </li>
          <li>
            <strong>Erinnerungen sichern</strong>
            <span>
              Lade beide Seiten als einzelne PNG-Dateien herunter oder speichere das bearbeitbare Projekt als
              JSON. Alle Änderungen werden automatisch auf diesem Gerät gespeichert.
            </span>
          </li>
        </ol>
        <p className="dialog-note">
          Dein Projekt bleibt im selben Browser unter derselben Adresse gespeichert. Beim Löschen der
          Websitedaten geht es verloren. Bewahre deshalb eine JSON-Sicherungskopie auf.
        </p>
        <button className="button button-primary full close-dialog">
          Auf ins Abenteuer
          <svg>
            <use href="#i-chevron" />
          </svg>
        </button>
      </dialog>
    </>
  );
}
