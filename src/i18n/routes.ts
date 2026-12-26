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

// Versione a pagina unica: le voci del menu portano alle sezioni della home.
export type SectionKey = 'offer' | 'projects' | 'principles' | 'contact';
export const sectionKeys: SectionKey[] = ['offer', 'projects', 'principles', 'contact'];
export const sections: Record<SectionKey, Record<Lang, string>> = {
  offer: { it: 'cosa-offro', en: 'what-i-offer' },
  projects: { it: 'progetti', en: 'projects' },
  principles: { it: 'come-lavoro', en: 'how-i-work' },
  contact: { it: 'contatti', en: 'contact' },
};
export const sectionHref = (key: SectionKey, lang: Lang) => `${routes.home[lang]}#${sections[key][lang]}`;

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
