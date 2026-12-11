import { useEffect } from 'react';
import { profileData } from '@/data/profile';

interface PageMetaProps {
  title?: string;
  description?: string;
}

export function PageMeta({ title, description }: PageMetaProps) {
  useEffect(() => {
    const resolvedTitle = title ? `${title} — ${profileData.name}` : profileData.seo.defaultTitle;
    const resolvedDesc = description ?? profileData.seo.defaultDescription;

    document.title = resolvedTitle;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', resolvedDesc);
    setMeta('meta[property="og:title"]', resolvedTitle);
    setMeta('meta[property="og:description"]', resolvedDesc);
    setMeta('meta[name="twitter:title"]', resolvedTitle);
    setMeta('meta[name="twitter:description"]', resolvedDesc);
  }, [title, description]);

  return null;
}
