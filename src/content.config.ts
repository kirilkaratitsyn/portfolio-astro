import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Case studies: src/content/projects/<locale>/<slug>.md
const projects = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/projects' }),
  schema: z.object({
    order: z.number().int().positive(),
    title: z.string(),
    /** Search title: the store and what was done, e.g. "Jula Bloom: WooCommerce to Shopify Migration" (the site name is added). */
    seoTitle: z.string().optional(),
    summary: z.string(),
    brandSummary: z.string(),
    brandDescription: z.string(),
    image: z.string(),
    mobileImage: z.string().optional(),
    liveUrl: z.url(),
    /** The store has closed: keep the case study, hide links to the store. */
    archived: z.boolean().optional(),
    /** The live store is not the version delivered (another theme is published): keep the case study, no link or domain. */
    noLiveLink: z.boolean().optional(),
    tags: z.array(z.string()),
    challenge: z.string(),
    scope: z.array(z.string()),
    solution: z.array(z.string()),
    outcome: z.array(z.string()).min(1),
    stack: z.array(z.string()),
    screenshotCaptions: z.array(z.string()).optional(),
    /** The client's Upwork review, word for word and unnamed (shown in English on every locale). */
    review: z.object({ quote: z.string(), rating: z.number().min(1).max(5) }).optional(),
    /** The client's trade in a few words, for the fact bar under the hero (e.g. "Professionelle Hautpflege"). */
    industry: z.string().optional(),
    /** When the work ran, only where it is known (e.g. "Januar bis Juli 2026", "seit Ende 2025"). */
    period: z.string().optional(),
    /** Up to 3 big numbers on the hero for store owners, each a fact already in the outcome. */
    highlights: z.array(z.object({ value: z.string(), label: z.string() })).max(3).optional(),
    /** What the store needed, and what was done about it, in the owner's words. */
    needs: z.array(z.object({ need: z.string(), answer: z.string() })).optional(),
  }),
});

// Project catalog cards, one entry per project with descriptions for every locale.
const works = defineCollection({
  loader: file('./src/content/works.yaml'),
  schema: z.object({
    order: z.number().int().positive(),
    title: z.string(),
    url: z.url(),
    /** The theme the live store runs on (schema_name of Shopify.theme on its homepage); "Custom" for own themes. */
    theme: z.string(),
    /** What the work was, for the filters on /projects (lib/content.ts WORK_KINDS). */
    work: z.array(z.enum(['build', 'migration', 'redesign', 'features', 'speed', 'support', 'launch'])).min(1),
    /** Where the store is based (Shopify /meta.json), for the globe section. */
    country: z.string().length(2).optional(),
    city: z.string().optional(),
    lat: z.number().optional(),
    lng: z.number().optional(),
    image: z.string(),
    /** Mobile screenshot (Safari viewport, 1179x1977); case studies may set it in their own frontmatter instead. */
    mobileImage: z.string().optional(),
    caseStudySlug: z.string().optional(),
    archived: z.boolean().optional(),
    noLiveLink: z.boolean().optional(),
    /** Brand color of the project (scripts/make-accents.mjs), used as the background of its card. */
    accent: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
    accentLocked: z.boolean().optional(),
    tech: z.object({ en: z.string(), de: z.string(), uk: z.string() }),
  }),
});

// Blog posts: src/content/blog/<locale>/<slug>.md
const blog = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/blog' }),
  schema: z.object({
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    title: z.string(),
    /** Shorter search title when the headline runs past ~60 characters (the headline stays the H1). */
    seoTitle: z.string().optional(),
    date: z.string(),
    readingTime: z.string(),
    excerpt: z.string(),
    image: z.string(),
    /** The kind of article, for the topic filter on /blog (labels: i18n blog.topics). */
    topic: z.enum(['build', 'migration', 'speed', 'redesign', 'support']).optional(),
    tags: z.array(z.string()).optional(),
  }),
});

// Service pages: src/content/services/<locale>/<slug>.md, one per kind of work that has its own page.
const services = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/services' }),
  schema: z.object({
    order: z.number().int().positive(),
    /** The kind of work in works.yaml / lib/content.ts WORK_KINDS; the Services row of that kind links here. */
    kind: z.enum(['build', 'migration', 'redesign', 'features', 'speed', 'support', 'launch']).optional(),
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    lead: z.string(),
    /** Up to three short points under the lead on the first screen; href links a point (a case page). */
    points: z.array(z.object({ text: z.string(), href: z.string().optional() })).max(3).optional(),
    /** A client's words under the buttons: the entry in testimonials.yaml and a short excerpt in the page's language. */
    voice: z.object({ person: z.string(), quote: z.string(), context: z.string().optional() }).optional(),
    /** The main button: the free store check (default) or a project enquiry, for readers who have no shop yet. */
    cta: z.enum(['check', 'project']).default('check'),
    audience: z.array(z.string()).min(1),
    scope: z.array(z.object({ title: z.string(), text: z.string() })).min(1),
    steps: z.array(z.object({ title: z.string(), text: z.string() })).min(1),
    /** A case study that proves the service, with a few lines about it. */
    caseSlug: z.string(),
    caseText: z.array(z.string()).min(1),
    /** Other case studies that show this kind of work; their pages link here too. */
    alsoCases: z.array(z.string()).optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })),
    /** A blog article on the same topic, if there is one. */
    articleSlug: z.string().optional(),
    /** More articles on the same topic, listed under the first one. */
    alsoArticles: z.array(z.string()).optional(),
    /** A local page ("Shopify developer in <place>"): the places it serves. It stays out of the Services row and the footer. */
    area: z.object({ place: z.string(), nearby: z.array(z.string()).min(1) }).optional(),
  }),
});

// Personal testimonials (photo, name, quote), one entry per client: src/content/testimonials.yaml
const testimonials = defineCollection({
  loader: file('./src/content/testimonials.yaml'),
  schema: z.object({
    order: z.number().int().positive(),
    name: z.string(),
    project: z.string(),
    /** Their title at the client, shown before the project name, e.g. "Co-Founder". */
    role: z.string().optional(),
    /** The case study of the project (src/content/projects/<locale>/<caseSlug>.md). */
    caseSlug: z.string().optional(),
    rating: z.number().min(1).max(5).optional(),
    /** Where the words were published first, e.g. "Upwork". */
    source: z.string().optional(),
    photo: z.string(),
    /** The client's own words, in the language they wrote them. */
    quote: z.string(),
    /** German translation, shown on the German pages with a button to the original. */
    de: z.string().optional(),
  }),
});

export const collections = { projects, works, blog, services, testimonials };
