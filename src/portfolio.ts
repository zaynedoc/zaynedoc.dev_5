export interface Entry {
  name: string;
  detail: string;
  href: string;
  image: string;
  alt: string;
  video?: string;
}

export const projects: Entry[] = [
  {
    name: 'Opacity',
    detail: '.NET 10, WPF, SQLite, Linux',
    href: 'https://github.com/zaynedoc/opacity',
    image: '/images/projects/opacity.webp',
    video: '/videos/projects/opacity.mp4',
    alt: 'Opacity music library with recent albums and listening stats',
  },
  {
    name: 'Fleurish',
    detail: 'React Native, Expo Go, Supabase',
    href: 'https://github.com/Kevinli7673/Fleurish',
    image: '/images/projects/fleurish.webp',
    video: '/videos/projects/fleurish.mp4',
    alt: 'Fleurish flower finder on two phones',
  },
  {
    name: 'Vigil SIEM',
    detail: 'Next.js, TypeScript, FastAPI, SQLite',
    href: 'https://github.com/project-vigil-knighthacks/vigil',
    image: '/images/projects/vigil.webp',
    video: '/videos/projects/vigil.mp4',
    alt: 'Vigil security dashboard and alerts',
  },
  {
    name: 'Crisis-Net.tech',
    detail: 'Next.js, Google ADK, Vercel, SQLite',
    href: 'https://github.com/hackusf-2026-crisis-net/crisis-net',
    image: '/images/projects/crisis-net.webp',
    video: '/videos/projects/crisis-net.mp4',
    alt: 'Crisis-Net disaster response dashboard for Tampa, Florida',
  },
];

export const experience: Entry[] = [
  {
    name: 'BNY',
    detail: 'Software Engineering Intern',
    href: 'https://www.bny.com/',
    image: '/images/roles/bny3.webp',
    alt: 'Zayne and the BNY team in front of their presentation',
  },
  {
    name: 'Figma',
    detail: 'Campus Leader',
    href: 'https://www.figma.com/',
    image: '/images/roles/figma2.webp',
    alt: 'Figma Best Design Track presentation on campus',
  },
  {
    name: 'KDI',
    detail: 'Web Development Team',
    href: 'https://www.instagram.com/kdi.club/',
    image: '/images/roles/kdi1.webp',
    alt: 'Knights Design Interactive logo',
  },
  {
    name: 'Knight Hacks',
    detail: 'Mentor + Outreach Team',
    href: 'https://club.knighthacks.org/',
    image: '/images/roles/knighthacks1.webp',
    alt: 'Knight Hacks logo',
  },
];
