export type Lang = 'it' | 'en' | 'fr' | 'es';
export const langs: Lang[] = ['it', 'en', 'fr', 'es'];
export type PageKey = 'home' | 'projects' | 'reflection' | 'about' | 'contact' | 'privacy';

// Indirizzo di ogni pagina nelle lingue in cui esiste: serve al menu, al cambio lingua e a hreflang.
// Curriculum, Progetti e Contatti esistono solo in italiano e inglese (vecchie pagine, fuori da Google).
export const routes: Record<PageKey, Partial<Record<Lang, string>>> = {
  home: { it: '/', en: '/en/', fr: '/fr/', es: '/es/' },
  projects: { it: '/progetti/', en: '/en/projects/' },
  reflection: { it: '/visione/', en: '/en/vision/', fr: '/fr/vision/', es: '/es/vision/' },
  about: { it: '/curriculum/', en: '/en/cv/' },
  contact: { it: '/contatti/', en: '/en/contact/' },
  privacy: { it: '/privacy/', en: '/en/privacy/', fr: '/fr/confidentialite/', es: '/es/privacidad/' },
};

export const navKeys: PageKey[] = ['about', 'reflection', 'projects', 'contact'];

// Versione a pagina unica: le voci del menu portano alle sezioni della home.
export type SectionKey = 'offer' | 'projects' | 'principles' | 'contact';
export const sectionKeys: SectionKey[] = ['offer', 'projects', 'principles', 'contact'];
export const sections: Record<SectionKey, Record<Lang, string>> = {
  offer: { it: 'cosa-offro', en: 'what-i-offer', fr: 'mon-offre', es: 'que-ofrezco' },
  projects: { it: 'progetti', en: 'projects', fr: 'projets', es: 'proyectos' },
  principles: { it: 'come-lavoro', en: 'how-i-work', fr: 'ma-methode', es: 'como-trabajo' },
  contact: { it: 'contatti', en: 'contact', fr: 'contact', es: 'contacto' },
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
