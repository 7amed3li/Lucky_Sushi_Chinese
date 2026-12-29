
// Weekly ISR (see app/[locale]/layout.js).
export const revalidate = 604800;
export default function robots() {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.luckysushichinese.com.tr').replace(/\/$/, '');
  
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
