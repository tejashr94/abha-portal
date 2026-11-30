export default function manifest() {
  return { name: 'ABHA Health Record', short_name: 'ABHA Records', description: 'One Nation One Health Record', start_url: '/dashboard', display: 'standalone', background_color: '#f8fafc', theme_color: '#0f766e', icons: [{ src: '/logo.svg', sizes: 'any', type: 'image/svg+xml' }] };
}
