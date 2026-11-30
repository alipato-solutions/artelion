import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/images/portfolio/*.{jpg,jpeg,png}', { eager: true });

/** Look up a client photo by its PDF-page prefix, e.g. "p19_11". */
export function img(prefix: string): ImageMetadata {
  const key = Object.keys(files).find((p) => p.split('/').pop()!.startsWith(prefix + '_'));
  if (!key) throw new Error(`Photo ${prefix} is missing from src/assets/images/portfolio/`);
  return files[key].default;
}
