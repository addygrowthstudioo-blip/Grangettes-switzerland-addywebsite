import { assetUrl } from './assetUrl';
// Maps the original /public file paths used across the site (e.g. "/HERO SECTION IMAGE 1.png")
// to their CDN-hosted Lovable Asset URLs. Unknown paths are returned unchanged.
type AssetPointer = { url: string; original_filename: string };

const pointers = import.meta.glob<AssetPointer>('./media/*.asset.json', {
  eager: true,
  import: 'default',
});

const normalize = (p: string) => {
  let s = p;
  try {
    s = decodeURIComponent(p);
  } catch {
    /* keep raw */
  }
  return s
    .replace(/^\/+/, '')
    .replace(/%/g, '')
    .replace(/\s+/g, '_')
    .toLowerCase();
};

const MAP: Record<string, string> = {};
for (const [file, pointer] of Object.entries(pointers)) {
  const name = file.split('/').pop()!.replace(/\.asset\.json$/, '');
  MAP[normalize(name)] = assetUrl(pointer.url);
}

// Aliases where the uploaded file name differs from the name used in code
const ALIASES: Record<string, string> = {
  'dna_video_background.mp4': 'dna_video_background_squished.mp4',
};

export function pub(path: string): string {
  const key = normalize(path);
  return MAP[key] ?? MAP[ALIASES[key] ?? ''] ?? path;
}
