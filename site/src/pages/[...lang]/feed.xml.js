import { articleDates, languages, localize, pageUrl, project } from '../../data.js';

export function getStaticPaths() {
  return Object.keys(languages).map(lang => ({ params: { lang: pageUrl(lang).slice(1,-1) || undefined }, props: { lang } }));
}

const xml = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');

export function GET({ site, props: { lang } }) {
  const { ui, base, items } = localize(lang);
  const entries = [
    ...Object.entries(articleDates).map(([path,date]) => ({ date, title: ui['nav.'+path], href: base+path+'/' })),
    ...items.map(h => ({ date: String(h.registered_on).slice(0,10), title: h.page.title, href: h.href })),
  ].sort((a,b) => b.date.localeCompare(a.date));
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>${xml(project.name[lang])}</title><link>${new URL(base,site)}</link>
<description>${xml(project.tagline[lang])}</description><language>${lang}</language>
${entries.map(({ date, title, href }) => {
    const url = xml(new URL(href,site).href);
    return `<item><title>${xml(title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${new Date(date).toUTCString()}</pubDate></item>`;
  }).join('\n')}
</channel></rss>`, { headers: { 'Content-Type':'application/rss+xml; charset=utf-8' } });
}
