export type Lang = 'it' | 'en';
export type PageKey = 'home' | 'projects' | 'reflection' | 'about' | 'contact' | 'privacy';

// Indirizzo di ogni pagina nelle due lingue: serve al menu, al cambio lingua e a hreflang.
export const routes: Record<PageKey, Record<Lang, string>> = {
  home: { it: '/', en: '/en/' },
  projects: { it: '/progetti/', en: '/en/projects/' },
  reflection: { it: '/visione/', en: '/en/vision/' },
  about: { it: '/curriculum/', en: '/en/cv/' },
  contact: { it: '/contatti/', en: '/en/contact/' },
  privacy: { it: '/privacy/', en: '/en/privacy/' },
};

export const navKeys: PageKey[] = ['about', 'reflection', 'projects', 'contact'];

export const site = {
  name: 'Luigi Grillo',
  email: 'luigi.grillo@dolifarm.com',
  linkedin: 'https://www.linkedin.com/in/luigigrillo',
  github: 'https://github.com/grillol',
  dolifarm: 'https://dolifarm.com',
  // Quando il CV in PDF è pronto: copiarlo in public/cv/ e scrivere qui il nome del file,
  // per esempio '/cv/Luigi-Grillo-CV.pdf'. Finché è null il link non compare.
  cv: null as string | null,
};
