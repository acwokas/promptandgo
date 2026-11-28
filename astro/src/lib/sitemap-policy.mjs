// Cloudflare Pages serves these page families at a terminal trailing-slash URL.
const terminalSlashRoute = /^\/(?:library(?:\/[^/]+){0,2}|packs(?:\/[^/]+)?|models|optimize)\/?$/;

export function canonicalPageUrl(page) {
  const url = new URL(page);
  if (
    url.origin === 'https://www.promptandgo.ai' &&
    terminalSlashRoute.test(url.pathname) &&
    !url.pathname.endsWith('/')
  ) {
    url.pathname += '/';
    return url.href;
  }
  return page;
}

export function canonicalSitemapEntry(entry) {
  return { ...entry, url: canonicalPageUrl(entry.url) };
}
