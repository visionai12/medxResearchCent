import { useEffect } from 'react';
import { PageType } from '../types';

const SITE_URL = 'https://medxrc.com';

const PAGE_META: Record<PageType, { title: string; description: string }> = {
  home: {
    title: 'MedX Research Center | Medical Research & Scientific Publication Support',
    description:
      'MedX Research Center provides expert medical research support, manuscript preparation and scientific publication guidance for doctors, clinicians, researchers and students.',
  },
  services: {
    title: 'Medical Research Support Services | MedX Research Center',
    description:
      'Explore our medical research services: study design, data analysis, manuscript writing, journal selection and scientific publication support for healthcare professionals.',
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
    title: 'Contact Us | Medical Research Consultation | MedX Research Center',
    description:
      'Contact MedX Research Center to discuss your medical research project, manuscript or scientific publication. Reach us by form or WhatsApp.',
  },
};

const setMeta = (selector: string, attr: string, value: string) => {
  document.head.querySelector(selector)?.setAttribute(attr, value);
};

/** Keeps the document title, description, canonical and social tags in sync with the current page. */
export const usePageMeta = (page: PageType) => {
  useEffect(() => {
    const { title, description } = PAGE_META[page];
    const url = page === 'home' ? `${SITE_URL}/` : `${SITE_URL}/${page}`;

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
