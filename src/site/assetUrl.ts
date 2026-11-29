// Lovable asset URLs (/__l5e/assets-v1/...) are served only by Lovable hosting.
// On other hosts (e.g. Vercel) load them from the published Lovable site instead.
const LOVABLE_ORIGIN = 'https://choose-and-shape-websites.lovable.app';

const isLovableHost = (): boolean => {
  if (typeof window === 'undefined') return true;
  const h = window.location.hostname;
  return h === 'localhost' || h === '127.0.0.1' || h.endsWith('.lovable.app') || h.endsWith('.lovableproject.com');
};

export function assetUrl(url: string): string {
  if (!url.startsWith('/__l5e/') || isLovableHost()) return url;
  return LOVABLE_ORIGIN + url;
}
