import { Helmet } from 'react-helmet-async';

export default function SEO({ title, description = 'A modern blog and CMS platform.', image, type = 'website' }) {
  const fullTitle = title ? `${title} | BlogCMS` : 'BlogCMS';
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      {image && <meta property="og:image" content={image} />}
      <meta name="twitter:card" content={image ? 'summary_large_image' : 'summary'} />
    </Helmet>
  );
}
