import { placement, type Box } from './core.ts';
import { imageAsset } from './image-assets';
import type { albumTemplates } from './album-templates';

export type AlbumTemplate = (typeof albumTemplates)[number];
interface Frame extends Box {
  mask: Path2D;
}

export const gridWidth = 158;
export const gridHeight = 223;
const geometry = new Map<AlbumTemplate, Frame[]>();

export function frameGeometry(template: AlbumTemplate): Frame[] {
  const cached = geometry.get(template);
  if (cached) return cached;
  const namespace = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(namespace, 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('album-measure');
  document.body.append(svg);
  try {
    const frames = template.frames.map((outline) => {
      const element = document.createElementNS(namespace, 'path');
      element.setAttribute('d', outline);
      svg.append(element);
      const { x, y, width, height } = element.getBBox();
      return { x, y, w: width, h: height, mask: new Path2D(outline) };
    });
    geometry.set(template, frames);
    return frames;
  } finally {
    svg.remove();
  }
}

async function loadImage(source: string) {
  const image = new Image();
  image.src = source;
  await image.decode();
  return image;
}

export async function paintAlbumPage(
  canvas: HTMLCanvasElement,
  template: AlbumTemplate,
  sources: readonly (string | null)[],
  signal?: AbortSignal,
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas ist nicht verfügbar');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const [background, ...photos] = await Promise.all([
    loadImage(imageAsset(template.file)),
    ...sources.map((source) => (source ? loadImage(source) : null)),
  ]);
  if (signal?.aborted) return;
  ctx.drawImage(background, 0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.scale(canvas.width / gridWidth, canvas.height / gridHeight);
  frameGeometry(template).forEach((frame, index) => {
    const image = photos[index];
    if (!image) return;
    const { x, y, w, h } = placement(image.naturalWidth, image.naturalHeight, frame, { zoom: 1, x: 0, y: 0 });
    ctx.save();
    ctx.clip(frame.mask);
    ctx.drawImage(image, x, y, w, h);
    ctx.restore();
  });
  ctx.restore();
}

export async function prepareAlbumPhoto(file: File): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const image = await loadImage(url);
    const scale = Math.min(1, 2400 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) throw new Error('Canvas ist nicht verfügbar');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', 0.91);
  } finally {
    URL.revokeObjectURL(url);
  }
}
