export default function sitemap() {
  const b = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  return ['', '/hi', '/pa', '/login', '/institutions', '/status'].map((p) => ({ url: b + p, lastModified: new Date() }));
}
