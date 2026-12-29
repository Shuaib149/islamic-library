/* Redirect only the retired addresses with corresponding current content. */
const ORIGIN = 'https://muslimduas.com';

export function legacyTarget(input) {
  const url = new URL(input);
  if (!['http:', 'https:'].includes(url.protocol) ||
      !['muslimduas.com', 'www.muslimduas.com'].includes(url.hostname)) return null;
  const path = url.pathname.replace(/\/$/, '');
  if (path === '/home') return ORIGIN + '/';
  if (path === '/duas/all-dua-in-urdu') return ORIGIN + '/urdu-duas.html';
  if (/^\/duas\/dua-from-quran(?:\/page-[1-9]\d*)?$/.test(path)) {
    return ORIGIN + '/quranic-duas.html';
  }
  return null;
}

export default {
  async fetch(request) {
    const target = legacyTarget(request.url);
    if (target && ['GET', 'HEAD'].includes(request.method)) {
      return new Response(null, {
        status: 301,
        headers: { Location: target, 'Cache-Control': 'public, max-age=3600' }
      });
    }
    // Narrow route prefixes can also match unrelated suffixes; retain origin behaviour.
    return fetch(request);
  }
};
