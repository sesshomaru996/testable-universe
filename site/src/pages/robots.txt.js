export const GET = ({ site }) => new Response(`User-agent: *
Allow: /
Sitemap: ${new URL('/sitemap-index.xml', site)}
`);
