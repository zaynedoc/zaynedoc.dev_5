export const author = 'Zayne Dockery';
export const description = 'Zayne Dockery’s full-stack engineering and cloud infrastructure projects, experience, and student leadership at UCF.';

const preview = (path: string, alt: string, width = 1200, height = 630) => ({ path, alt, width, height });
const portfolio = preview('/images/social-thumbnail.png?v=5050611bdb',
  'Zayne Dockery’s portfolio with his engineering experience, recent projects, and contact links.');

interface Page {
  title: string;
  description: string;
  image?: ReturnType<typeof preview>;
  article?: boolean;
  priority?: number;
  placeholder?: string;
}

// Only routes with a priority are indexable and included in sitemap.xml.
export const pages: Record<string, Page> = {
  '/': {
    title: 'Zayne Dockery: Portfolio',
    description,
    image: portfolio,
    priority: 1,
  },
  '/roles': {
    title: 'Experience of Zayne Dockery',
    description: 'Software engineering experience and community roles held by Zayne Dockery at BNY, Figma, and UCF.',
    image: portfolio,
    priority: 0.8,
    placeholder: 'Experience',
  },
  '/works': {
    title: 'Projects of Zayne Dockery',
    description: 'Selected projects by Zayne Dockery across UX/UI, software development, DevOps, and application security.',
    image: portfolio,
    priority: 0.8,
    placeholder: 'Projects',
  },
  '/me': {
    title: 'About Zayne Dockery',
    description: 'Learn more about Zayne Dockery, his interests, Genesis Coupe, and CD album collection.',
    image: portfolio,
    priority: 0.8,
    placeholder: 'About me',
  },
  '/works/opacity': {
    title: 'Opacity (case study) by Zayne Dockery',
    description: 'How I replaced Windows Media Player Legacy and WMPL Wrap with Opacity, a Windows app for ripping CDs, tagging music, and tracking every listen.',
    image: preview('/og/case-studies/opacity.png',
      'Opacity case study by Zayne Dockery. The desktop player shows album artwork, playback controls, and the queue.'),
    article: true,
    priority: 0.8,
  },
  '/library': {
    title: 'Music Library | Zayne Dockery',
    description: "Browse 55 albums in Zayne Dockery's physical music collection, with track listings and listening counts.",
    image: preview('/images/library-og.png?v=880edaa1634c72f0',
      'Windows Media Player-style music library preview featuring Minecraft Volume Beta, The Legend of Zelda Breath of the Wild Original Soundtrack (ゼルダの伝説 ブレス オブ ザ ワイルド オリジナルサウンドトラック), 蒼'),
    placeholder: 'Music Library',
  },
  '/wave': {
    title: 'Wave | Zayne Dockery',
    description: 'A darting arrow travels through a deadly corridor.',
    image: preview('/images/wave-og.png', 'A wave climbing through tight switchbacks on Hard difficulty.'),
    placeholder: 'Wave',
  },
  '/resume': {
    title: 'Resume | Zayne Dockery',
    description: 'Resume for Zayne Dockery.',
    placeholder: 'Resume',
  },
  '/works/szg': {
    title: 'Super Zayne Galaxy | Zayne Dockery',
    description: 'A 3D space experience inspired by Super Mario Galaxy.',
    image: preview('/og/szg.jpg', 'Super Zayne Galaxy'),
    placeholder: 'Super Zayne Galaxy',
  },
  '/works/1118': {
    title: '1118 | Zayne Dockery',
    description: '',
    image: preview('/og/1118.png', 'A character at a rainy city intersection in 1118.', 384, 288),
    placeholder: '1118',
  },
};

export function structuredData(site: URL) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: author,
      url: site.origin,
      sameAs: [
        'https://github.com/zaynedoc',
        'https://www.figma.com/@zaynedoc',
        'https://www.linkedin.com/in/zaynedoc/',
      ],
      knowsAbout: ['Software development', 'Cloud infrastructure', 'UX/UI design', 'DevOps', 'Application security'],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: site.hostname,
      url: site.origin,
      description,
      inLanguage: 'en-US',
    },
  ];
}
