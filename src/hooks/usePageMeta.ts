import { useEffect } from 'react';
import { PageType } from '../types';

const SITE_URL = 'https://medxrc.com';

const PAGE_META: Record<PageType, { title: string; description: string }> = {
  home: {
    title: 'Medical Research Consultancy UK | MedX Research Center',
    description:
      'MedX Research Center provides medical research consultation, statistical analysis, biostatistics, medical writing, and scientific publication support for researchers across the UK.',
  },
  services: {
    title: 'Statistical Analysis & Medical Writing Services UK | MedX Research Center',
    description:
      'Medical research consultancy services across the UK: statistical analysis, biostatistics, medical writing, manuscript editing and scientific publication support.',
  },
  'research-support': {
    title: 'Medical Research Support Framework | MedX Research Center',
    description:
      'Our structured medical research support framework guides clinicians from idea and study design through manuscript preparation to scientific publication.',
  },
  'why-choose-us': {
    title: 'Why Choose MedX | Trusted Medical Research Support',
    description:
      'See why doctors, clinicians and researchers trust MedX Research Center for rigorous medical research guidance and scientific publication support.',
  },
  membership: {
    title: 'Membership Plans | MedX Research Center',
    description:
      'Join MedX Research Center membership for ongoing medical research mentoring, manuscript review and scientific publication support.',
  },
  contact: {
    title: 'Clinical Research Consultation UK | Contact MedX Research Center',
    description:
      'Contact MedX Research Center for clinical research consultation, statistical analysis, medical writing and scientific publication support across the UK. Reach us by form or WhatsApp.',
  },
  portal: {
    title: 'Research Project Portal | MedX Research Center',
    description:
      'Secure MedX Research Center portal for clients to follow their medical research, statistical analysis and scientific publication projects.',
  },
  '404': {
    title: 'Page Not Found (404) | MedX Research Center',
    description:
      'The page you are looking for does not exist. Return to MedX Research Center for medical research consultancy and scientific publication support.',
  },
};

const setMeta = (selector: string, attr: string, value: string) => {
  document.head.querySelector(selector)?.setAttribute(attr, value);
};

/** Keeps the document title, description, canonical and social tags in sync with the current page. */
export const usePageMeta = (page: PageType) => {
  useEffect(() => {
    const { title, description } = PAGE_META[page];
    const url = page === 'home' || page === '404' ? `${SITE_URL}/` : `${SITE_URL}/${page}`;

    document.title = title;
    setMeta('meta[name="description"]', 'content', description);
    setMeta('link[rel="canonical"]', 'href', url);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);
  }, [page]);
};
