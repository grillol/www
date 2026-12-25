import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Una scheda per progetto, in src/content/projects/it/ e src/content/projects/en/.
// Lo stesso nome di file nelle due cartelle collega le due traduzioni.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    kicker: z.string(),          // riga breve sopra il titolo (tipo di lavoro)
    role: z.string(),
    period: z.string(),
    order: z.number(),
    icon: z.string(),             // icona Lucide: https://lucide.dev/icons
    tone: z.enum(['green', 'ochre', 'clay', 'teal']).default('green'),
    // competenze dimostrate: digital = innovazione digitale, research = ricerca applicata,
    // participatory = progettazione partecipata e facilitazione
    areas: z.array(z.enum(['digital', 'research', 'participatory'])),
    link: z.object({ label: z.string(), url: z.url() }).optional(),
    links: z.array(z.object({ label: z.string(), url: z.url() })).optional(), // più link
  }),
});

// Vecchie note "Osservo" (2019-2020), solo in italiano, escluse dai motori di ricerca.
const archivio = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/archivio' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    image: z.string().optional(),   // percorso in public/archivio/
    imageAlt: z.string().optional(),
  }),
});

// Testi lunghi delle pagine Chi sono e Privacy, in src/content/pages/it/ e /en/.
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({ title: z.string() }),
});

export const collections = { projects, archivio, pages };
