import type { Lang } from './routes';

// Contenuti della pagina Riflessione, tratti dal documento
// "A proposal for reflection on new Digital Technologies in Education" (Luigi Grillo).
// Icone: nomi Lucide (https://lucide.dev/icons). Toni: green, ochre, clay, teal.

type Tone = 'green' | 'ochre' | 'clay' | 'teal';
interface Item { icon: string; tone: Tone; title: string; text: string }

interface Reflection {
  title: string;
  description: string;
  intro: string[];
  features: { title: string; lead: string; items: Item[]; ai: string };
  principles: { title: string; lead: string; items: Item[] };
  practice: { title: string; text: string; rolesIntro: string; roles: { icon: string; tone: Tone; title: string; text: string }[]; services: string };
  refsTitle: string;
}

const refs = [
  { text: 'Han, B.-C. (2017). In the Swarm: Digital Prospects. MIT Press.' },
  { text: 'Han, B.-C. (2017). Psychopolitics: Neoliberalism and New Technologies of Power. Verso.' },
  { text: 'Wilmer, H. H., Sherman, L. E., & Chein, J. M. (2017). Smartphones and cognition: A review of research exploring the links between mobile technology habits and cognitive functioning. Frontiers in Psychology, 8, 605.' },
  { text: 'Lee, H.-P., et al. (2025). The Impact of Generative AI on Critical Thinking: Self-Reported Reductions in Cognitive Effort and Confidence Effects From a Survey of Knowledge Workers. Proceedings of CHI 2025.' },
  { text: 'Fang, C. M., et al. (2025). How AI and Human Behaviors Shape Psychosocial Effects of Extended Chatbot Use: A Longitudinal Controlled Study. MIT Media Lab.' },
  { text: 'Phang, J., et al. (2025). Investigating Affective Use and Emotional Wellbeing on ChatGPT. MIT Media Lab and OpenAI.' },
  { text: 'Dittmer, K. M., Burns, S., Shelton, S., & Wollenberg, E. (2024). Principles for Socially Inclusive Digital Tools for Smallholder Farmers: A Guide. Version 2. Alliance of Bioversity International and CIAT.' },
];
export const references = refs;

export const reflection: Record<Lang, Reflection> = {
  it: {
    title: 'Una tecnologia al servizio delle comunità',
    description: 'La visione di Luigi Grillo sulle tecnologie digitali: cosa le rende diverse e i sette principi perché sostengano lo sviluppo umano e sostenibile.',
    intro: [
      'La tecnologia accompagna da sempre l’evoluzione umana. Il digitale, però, si distingue perché non offre soltanto strumenti: è pervasivo e influenza il modo in cui pensiamo e interagiamo. Questa pagina descrive brevemente il mio approccio alle tecnologie digitali.',
    ],
    features: {
      title: 'Cosa rende diverse le tecnologie digitali',
      lead: 'Non estendono soltanto le nostre capacità fisiche: influenzano sempre di più l’ambiente cognitivo, sociale e informativo in cui viviamo. Ne riassumo qui le caratteristiche principali.',
      items: [
        { icon: 'network', tone: 'teal', title: 'Pervasività', text: 'Sono presenti in quasi ogni ambito della vita e collegano di continuo persone, dispositivi e istituzioni.' },
        { icon: 'bell-ring', tone: 'clay', title: 'Dipendenza', text: 'Accesso immediato, notifiche, personalizzazione e ricompense favoriscono l’uso abituale e rendono difficile staccarsi.' },
        { icon: 'brain', tone: 'ochre', title: 'Il modo di pensare', text: 'Cambiano come cerchiamo, elaboriamo e ricordiamo le informazioni, e possono ridurre lo sforzo della riflessione autonoma.' },
        { icon: 'message-circle', tone: 'green', title: 'Le relazioni', text: 'Permettono di comunicare sempre, ma ridisegnano intimità, presenza, riconoscimento e aspettative di disponibilità.' },
        { icon: 'database', tone: 'teal', title: 'Dati e sorveglianza', text: 'Trasformano i comportamenti umani in dati da raccogliere, analizzare, prevedere e monetizzare.' },
        { icon: 'sliders-horizontal', tone: 'clay', title: 'Algoritmi', text: 'Selezionano e ordinano le informazioni: influenzano cosa vediamo, sappiamo, desideriamo e riteniamo importante.' },
        { icon: 'zap', tone: 'ochre', title: 'Velocità e scala', text: 'Informazioni e comportamenti si diffondono in tutto il mondo quasi all’istante, amplificando opportunità e rischi.' },
        { icon: 'funnel', tone: 'green', title: 'Concentrazione del potere', text: 'Il controllo di piattaforme, dati e intelligenza artificiale dà a poche organizzazioni un’influenza enorme sulla vita sociale ed economica.' },
        { icon: 'eye-off', tone: 'teal', title: 'Opacità', text: 'Il loro funzionamento è spesso difficile da capire: è difficile accorgersi di come influenzano decisioni e comportamenti, e i costi nascosti passano inosservati.' },
      ],
      ai: 'Con l’intelligenza artificiale questi effetti si intensificano. Deleghiamo scrittura, ragionamento e decisioni, a volte accettando risposte plausibili senza verificarle; cresce la pressione su velocità e prestazioni; contenuti sintetici possono alterare il dibattito pubblico.',
    },
    principles: {
      title: 'Principi fondamentali su cui baso la mia visione',
      lead: 'Ispirandomi all’agroecologia, credo che i seguenti principi possano guidare lo sviluppo della tecnologia in tutti gli ambiti in cui si cercano sostenibilità e rispetto per l’evoluzione umana.',
      items: [
        { icon: 'users', tone: 'green', title: 'Coinvolgere utenti diversi', text: 'Chi è incluso, e quali bisogni o punti di vista restano fuori?' },
        { icon: 'accessibility', tone: 'teal', title: 'Ampliare l’accesso', text: 'Lo strumento è economico, accessibile, comprensibile e disponibile per persone con capacità e risorse diverse?' },
        { icon: 'handshake', tone: 'clay', title: 'Co-creare conoscenze e pratiche', text: 'Chi lo usa contribuisce a progettarlo, o deve solo adattarsi?' },
        { icon: 'scale', tone: 'ochre', title: 'Usare la tecnologia in modo appropriato', text: 'Risponde a un bisogno reale? È meglio di un’alternativa più semplice o non digitale?' },
        { icon: 'shield-check', tone: 'teal', title: 'Usare i dati con responsabilità', text: 'Privacy, consenso, proprietà e controllo dei dati personali sono rispettati?' },
        { icon: 'search-check', tone: 'green', title: 'Sviluppare con responsabilità', text: 'Gli effetti sono valutati, i limiti dichiarati, chi sviluppa ne risponde?' },
        { icon: 'coins', tone: 'ochre', title: 'Valutare i costi', text: 'Quali sono i costi reali a breve, medio e lungo termine? Ci sono costi nascosti?' },
      ],
    },
    practice: {
      title: 'Come lavoro nei progetti',
      text: 'In doliFARM e nei progetti questi principi diventano scelte concrete: software open source, dati che restano a chi li produce, funzioni introdotte solo quando rispondono a un bisogno, formazione in presenza, e la disponibilità a riconoscere quando la soluzione migliore non è digitale.',
      rolesIntro: 'Il mio duplice ruolo si traduce in:',
      roles: [
        { icon: 'layers', tone: 'green', title: 'Responsabile della parte digitale', text: 'In progetti di ricerca e innovazione multi-attore: analisi dei bisogni, progettazione della soluzione, implementazione, governance dei dati, interoperabilità, piano di adozione e formazione.' },
        { icon: 'handshake', tone: 'clay', title: 'Facilitatore tra ricerca e campo', text: 'Tra ricercatori, agricoltori e comunità: organizzo il confronto, traduco tra linguaggi diversi, costruisco fiducia e aiuto a portare i risultati nella pratica.' },
      ],
      services: 'Per implementazioni, hosting e formazione su doliFARM: dolifarm.com',
    },
    refsTitle: 'Riferimenti',
  },
  en: {
    title: 'Technology in service of communities',
    description: 'Luigi Grillo’s vision of digital technology: what makes it different, and seven principles so that it supports human and sustainable development.',
    intro: [
      'Technology has always accompanied human evolution. Digital technology, however, stands apart because it offers more than tools: it is pervasive and shapes the way we think and interact. This page briefly describes my approach to digital technologies.',
    ],
    features: {
      title: 'What makes digital technologies different',
      lead: 'They do not simply extend our physical capabilities: they increasingly shape the cognitive, social and informational environments in which we live. Here are their main characteristics.',
      items: [
        { icon: 'network', tone: 'teal', title: 'Pervasiveness', text: 'They operate across almost every area of life, connecting people, devices and institutions continuously.' },
        { icon: 'bell-ring', tone: 'clay', title: 'Dependence', text: 'Instant access, notifications, personalisation and reward mechanisms encourage habitual use and make disconnection difficult.' },
        { icon: 'brain', tone: 'ochre', title: 'How we think', text: 'They change how we access, process and remember information, potentially reducing the effort of independent reflection.' },
        { icon: 'message-circle', tone: 'green', title: 'Relationships', text: 'They enable constant communication while reshaping intimacy, social presence, recognition and expectations of availability.' },
        { icon: 'database', tone: 'teal', title: 'Data and surveillance', text: 'They translate human behaviour into data that can be collected, analysed, predicted and monetised.' },
        { icon: 'sliders-horizontal', tone: 'clay', title: 'Algorithms', text: 'They select and prioritise information, influencing what we see, know, desire and consider important.' },
        { icon: 'zap', tone: 'ochre', title: 'Speed and scale', text: 'Information and behaviours spread globally almost instantly, amplifying both opportunities and risks.' },
        { icon: 'funnel', tone: 'green', title: 'Concentration of power', text: 'Control over platforms, data and AI gives a small number of organisations significant influence over social and economic life.' },
        { icon: 'eye-off', tone: 'teal', title: 'Opacity', text: 'Their workings are often hard to understand, so it is hard to see how they influence decisions and behaviour, and their hidden costs go unnoticed.' },
      ],
      ai: 'With artificial intelligence these effects intensify. We delegate writing, reasoning and decisions, sometimes accepting plausible answers without enough scrutiny; pressure for speed and output grows; synthetic content can undermine public debate.',
    },
    principles: {
      title: 'Core principles behind my vision',
      lead: 'Drawing on agroecology, I believe the following principles can guide the development of technology in every field that seeks sustainability and respect for human development.',
      items: [
        { icon: 'users', tone: 'green', title: 'Engage diverse users', text: 'Who is included, and whose needs or perspectives are overlooked?' },
        { icon: 'accessibility', tone: 'teal', title: 'Enhance access', text: 'Is the tool affordable, accessible, understandable and available to people with different abilities and resources?' },
        { icon: 'handshake', tone: 'clay', title: 'Co-create knowledge and practices', text: 'Do users shape how it is designed and used, or are they expected to adapt to it?' },
        { icon: 'scale', tone: 'ochre', title: 'Use technology appropriately', text: 'Does it address a genuine need? Is it better than a simpler or non-digital alternative?' },
        { icon: 'shield-check', tone: 'teal', title: 'Use data responsibly', text: 'Are privacy, consent, ownership and control over personal data respected?' },
        { icon: 'search-check', tone: 'green', title: 'Develop tools responsibly', text: 'Are its effects evaluated, its limitations made clear, its developers held accountable?' },
        { icon: 'coins', tone: 'ochre', title: 'Evaluate the costs', text: 'What are the actual costs in the short, medium and long term? Are there hidden costs?' },
      ],
    },
    practice: {
      title: 'How I work in projects',
      text: 'In doliFARM and in my projects these principles become concrete choices: open-source software, data that stays with those who produce it, features introduced only when they answer a need, on-site training, and the willingness to recognise when the best solution is not digital.',
      rolesIntro: 'In practice, my dual role means:',
      roles: [
        { icon: 'layers', tone: 'green', title: 'Digital lead', text: 'In multi-actor research and innovation projects: needs assessment, solution design, implementation, data governance, interoperability, adoption planning and training.' },
        { icon: 'handshake', tone: 'clay', title: 'Facilitator between research and the field', text: 'Between researchers, farmers and communities: I organise the dialogue, translate between different languages, build trust and help bring results into practice.' },
      ],
      services: 'For doliFARM implementations, hosting and training: dolifarm.com',
    },
    refsTitle: 'References',
  },
};
