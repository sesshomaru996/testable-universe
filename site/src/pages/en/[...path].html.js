import { pageUrl, paths } from '../../data.js';

// Static endpoints stay out of Starlight's sitemap.
export function getStaticPaths() {
  return paths.map(path => {
    const target = pageUrl('en', path);
    return { params: { path: target.slice(1) + 'index' }, props: { target } };
  });
}

export function GET({ props: { target }, site }) {
  return new Response(`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<title>Page moved</title>
<link rel="canonical" href="${new URL(target, site)}">
<script>location.replace("${target}" + location.search + location.hash)</script>
<meta http-equiv="refresh" content="0;url=${target}">
</head><body><a href="${target}">Continue</a></body></html>`, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}
