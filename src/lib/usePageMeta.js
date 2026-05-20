import { useEffect } from 'react';
import { business } from '../data/site.js';

// Updates <title> and meta description per route so each page has unique SEO metadata.
export default function usePageMeta({ title, description }) {
  useEffect(() => {
    const fullTitle = title ? `${title} · ${business.name}` : `${business.name} — ${business.tagline}`;
    document.title = fullTitle;

    if (description) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', 'description');
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', description);
    }
  }, [title, description]);
}
