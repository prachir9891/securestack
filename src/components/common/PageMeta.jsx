import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { BRAND_NAME } from '../../config/brand';

export default function PageMeta({ title, description }) {
  const location = useLocation();

  useEffect(() => {
    const fullTitle = title ? `${title} | ${BRAND_NAME}` : `${BRAND_NAME} | Smartphone Financing & MDM`;
    document.title = fullTitle;

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${window.location.origin}${location.pathname}`);
  }, [title, description, location.pathname]);

  return null;
}
