import type {
  Article,
  ArticleSummary,
  ArticleSection,
  GetArticlesResponse,
} from '@statepress/shared';
import { DEFAULT_PAGE_SIZE } from '@statepress/shared';

// ---------------------------------------------------------------------------
// In-memory article fixtures (replaced by DB later)
// ---------------------------------------------------------------------------

const FIXTURES: Article[] = [
  {
    id: '1',
    slug: 'asu-launches-new-sustainability-initiative',
    title: 'ASU Launches New Sustainability Initiative',
    subtitle: 'University aims for carbon neutrality by 2030',
    excerpt:
      'Arizona State University announced a sweeping sustainability initiative that will affect every campus and research center.',
    authors: [{ name: 'Maria Gonzalez', slug: 'maria-gonzalez' }],
    section: 'news',
    publishedAt: '2026-03-12T08:00:00Z',
    heroImage: {
      url: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80',
      alt: 'ASU campus aerial view',
      caption: 'ASU Tempe campus',
    },
    body: [
      {
        type: 'paragraph',
        html: '<p>Arizona State University announced a sweeping sustainability initiative on Wednesday that aims to make every campus carbon neutral by 2030. The plan involves a mixture of solar energy expansion, building retrofits, and new research partnerships.</p>',
      },
      {
        type: 'paragraph',
        html: '<p>University President Michael Crow described the initiative as "the most ambitious sustainability commitment of any American university." The plan will create over 200 new jobs focused on clean energy infrastructure.</p>',
      },
      {
        type: 'quote',
        text: 'We have both the obligation and the opportunity to lead on climate action.',
        attribution: 'Michael Crow, ASU President',
      },
      {
        type: 'paragraph',
        html: '<p>The initiative will be funded through a combination of federal grants, private donations, and reallocated operating funds. Construction on the first solar array expansion begins this summer.</p>',
      },
    ],
    tags: ['sustainability', 'campus', 'energy'],
    canonicalUrl: 'https://statepress.com/article/2026/03/asu-launches-new-sustainability-initiative',
  },
  {
    id: '2',
    slug: 'sun-devils-clinch-pac-12-title',
    title: 'Sun Devils Clinch Pac-12 Title in Overtime Thriller',
    excerpt:
      'A last-second three-pointer sent the game to overtime, where ASU pulled away for the conference championship.',
    authors: [
      { name: 'James Park', slug: 'james-park' },
      { name: 'Aisha Williams', slug: 'aisha-williams' },
    ],
    section: 'sports',
    publishedAt: '2026-03-11T22:30:00Z',
    heroImage: {
      url: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&q=80',
      alt: 'Basketball court during a game',
      caption: 'Desert Financial Arena',
    },
    body: [
      {
        type: 'paragraph',
        html: "<p>The ASU Sun Devils captured their first Pac-12 basketball title in over a decade with a dramatic 87-82 overtime victory Saturday night. Guard Jaylen Thompson's clutch three-pointer with 1.2 seconds remaining in regulation forced the extra period.</p>",
      },
      {
        type: 'paragraph',
        html: '<p>In overtime, the Sun Devils outscored their opponents 12-7, sealing the conference championship in front of a raucous home crowd of 14,198 at Desert Financial Arena.</p>',
      },
    ],
    tags: ['basketball', 'pac-12', 'championship'],
    canonicalUrl: 'https://statepress.com/article/2026/03/sun-devils-clinch-pac-12-title',
  },
  {
    id: '3',
    slug: 'tuition-increase-proposal-draws-student-pushback',
    title: 'Tuition Increase Proposal Draws Student Pushback',
    subtitle: 'Board of Regents to vote on 4.5% increase for fall semester',
    excerpt:
      'Students organized rallies across campus in response to a proposed tuition hike that would raise costs by over $500 annually.',
    authors: [{ name: 'Derek Chen', slug: 'derek-chen' }],
    section: 'news',
    publishedAt: '2026-03-11T14:00:00Z',
    heroImage: {
      url: 'https://images.unsplash.com/photo-1523050854058-8df90110c476?w=800&q=80',
      alt: 'Students walking on campus',
    },
    body: [
      {
        type: 'paragraph',
        html: '<p>Hundreds of ASU students rallied on the Tempe campus lawn Thursday in response to the Arizona Board of Regents proposed 4.5% tuition increase for the 2026-27 academic year.</p>',
      },
      {
        type: 'paragraph',
        html: '<p>The increase would add approximately $540 per year to resident undergraduate tuition, bringing the annual cost to over $12,400. Student government leaders have called the hike "unsustainable" and are urging the Board to consider alternatives.</p>',
      },
    ],
    tags: ['tuition', 'student-government', 'regents'],
    canonicalUrl:
      'https://statepress.com/article/2026/03/tuition-increase-proposal-draws-student-pushback',
  },
  {
    id: '4',
    slug: 'opinion-ai-policy-needs-student-voices',
    title: 'Opinion: AI Policy Needs Student Voices at the Table',
    excerpt:
      'As the university drafts its artificial intelligence guidelines, students must have a meaningful seat in shaping policy.',
    authors: [{ name: 'Sophie Martinez', slug: 'sophie-martinez' }],
    section: 'opinion',
    publishedAt: '2026-03-10T16:00:00Z',
    body: [
      {
        type: 'paragraph',
        html: "<p>ASU's task force on AI policy has been meeting for three months, yet only one of its 15 members is a current student. This imbalance threatens to produce guidelines that don't reflect the realities of academic life in 2026.</p>",
      },
      {
        type: 'paragraph',
        html: '<p>Students are the ones navigating AI tools daily — in coursework, research, and creative projects. Their perspectives on fairness, accessibility, and academic integrity should be central, not peripheral.</p>',
      },
    ],
    tags: ['opinion', 'ai', 'policy'],
    canonicalUrl:
      'https://statepress.com/article/2026/03/opinion-ai-policy-needs-student-voices',
  },
  {
    id: '5',
    slug: 'local-music-scene-thrives-in-tempe',
    title: 'Local Music Scene Thrives in Tempe',
    subtitle: 'New venues and student bands fuel a creative renaissance',
    excerpt:
      'Tempe is experiencing a surge of live music culture, driven in part by ASU students launching independent bands and venues.',
    authors: [{ name: 'Lena Okafor', slug: 'lena-okafor' }],
    section: 'culture',
    publishedAt: '2026-03-09T12:00:00Z',
    heroImage: {
      url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
      alt: 'Live music performance',
      caption: 'A local band performing at The Rhythm Room in Tempe',
    },
    body: [
      {
        type: 'paragraph',
        html: '<p>Walk down Mill Avenue on any given weekend and you can hear it — the hum of amplifiers, the strum of guitars, the murmur of crowds gathering at newly opened venues. Tempe\'s live music scene is experiencing a revival.</p>',
      },
      {
        type: 'paragraph',
        html: '<p>At least four new small venues have opened in the past year, many of them run by ASU students or recent graduates. The combination of affordable rent in fringe neighborhoods and a built-in college audience has created fertile ground for independent artists.</p>',
      },
    ],
    tags: ['culture', 'music', 'tempe'],
    canonicalUrl: 'https://statepress.com/article/2026/03/local-music-scene-thrives-in-tempe',
  },
  {
    id: '6',
    slug: 'state-legislature-debates-higher-ed-funding',
    title: 'State Legislature Debates Higher-Ed Funding Formula',
    excerpt:
      'Arizona lawmakers are weighing a new funding formula that could shift millions in state support among the three public universities.',
    authors: [{ name: 'Derek Chen', slug: 'derek-chen' }],
    section: 'politics',
    publishedAt: '2026-03-08T10:00:00Z',
    body: [
      {
        type: 'paragraph',
        html: '<p>A bipartisan group of Arizona legislators introduced a bill this week that would overhaul the way the state allocates funding to its three public universities. The proposal ties funding more closely to graduation rates and workforce outcomes.</p>',
      },
      {
        type: 'paragraph',
        html: '<p>ASU stands to benefit under most versions of the formula due to its high enrollment and improving graduation metrics, but critics warn the approach could disadvantage smaller institutions with fewer resources.</p>',
      },
    ],
    tags: ['legislature', 'funding', 'higher-ed'],
    canonicalUrl:
      'https://statepress.com/article/2026/03/state-legislature-debates-higher-ed-funding',
  },
];

// ---------------------------------------------------------------------------
// Service methods
// ---------------------------------------------------------------------------

function toSummary(article: Article): ArticleSummary {
  return {
    id: article.id,
    slug: article.slug,
    title: article.title,
    excerpt: article.excerpt,
    authors: article.authors,
    section: article.section,
    publishedAt: article.publishedAt,
    heroImage: article.heroImage,
    tags: article.tags,
  };
}

export function listArticles(params: {
  limit?: number;
  cursor?: string;
  section?: ArticleSection;
}): GetArticlesResponse {
  const { limit = DEFAULT_PAGE_SIZE, cursor, section } = params;

  let filtered = section ? FIXTURES.filter((a) => a.section === section) : [...FIXTURES];

  // Cursor-based pagination: cursor is the article id after which to start
  if (cursor) {
    const idx = filtered.findIndex((a) => a.id === cursor);
    if (idx !== -1) {
      filtered = filtered.slice(idx + 1);
    }
  }

  const page = filtered.slice(0, limit);
  const hasMore = filtered.length > limit;

  return {
    data: page.map(toSummary),
    nextCursor: hasMore ? page[page.length - 1].id : null,
    hasMore,
  };
}

export function getArticleByIdOrSlug(idOrSlug: string): Article | undefined {
  return FIXTURES.find((a) => a.id === idOrSlug || a.slug === idOrSlug);
}

export function searchArticles(params: {
  q: string;
  limit?: number;
  cursor?: string;
}): GetArticlesResponse {
  const { q, limit = DEFAULT_PAGE_SIZE, cursor } = params;
  const query = q.toLowerCase();

  let matched = FIXTURES.filter(
    (a) =>
      a.title.toLowerCase().includes(query) ||
      (a.excerpt?.toLowerCase().includes(query) ?? false) ||
      a.tags.some((t) => t.toLowerCase().includes(query)) ||
      a.authors.some((au) => au.name.toLowerCase().includes(query)),
  );

  if (cursor) {
    const idx = matched.findIndex((a) => a.id === cursor);
    if (idx !== -1) {
      matched = matched.slice(idx + 1);
    }
  }

  const page = matched.slice(0, limit);
  const hasMore = matched.length > limit;

  return {
    data: page.map(toSummary),
    nextCursor: hasMore ? page[page.length - 1].id : null,
    hasMore,
  };
}
