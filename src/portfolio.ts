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
    detail: '.NET 10, Linux',
    href: 'https://github.com/zaynedoc/opacity',
    // The mockup uses the listening history screen from Opacity's predecessor.
    image: '/media/wmpl-wrap.webp',
    video: '/media/wmpl-wrap.mp4',
    alt: 'Listening history in WMPL Wrap',
  },
  {
    name: 'Fleurish',
    detail: 'React + Expo Go',
    href: 'https://github.com/Kevinli7673/Fleurish',
    image: '/media/fleurish.webp',
    video: '/media/fleurish.mp4',
    alt: 'Fleurish flower finder on two phones',
  },
  {
    name: 'Vigil SIEM',
    detail: 'Next.js + Python',
    href: 'https://github.com/project-vigil-knighthacks/vigil',
    image: '/media/vigil.webp',
    video: '/media/vigil.mp4',
    alt: 'Vigil security dashboard and alerts',
  },
  {
    name: 'Crisis-Net.tech',
    detail: 'Next.js',
    href: 'https://github.com/hackusf-2026-crisis-net/crisis-net',
    image: '/media/crisis-net.webp',
    video: '/media/crisis-net.mp4',
    alt: 'Crisis-Net disaster response dashboard for Tampa, Florida',
  },
];

export const experience: Entry[] = [
  {
    name: 'BNY',
    detail: 'SWE Intern',
    href: 'https://www.bny.com/',
    image: '/media/bny3.webp',
    alt: 'Zayne and the BNY team in front of their presentation',
  },
  {
    name: 'Figma',
    detail: 'Campus Leader',
    href: 'https://www.figma.com/',
    image: '/media/figma2.webp',
    alt: 'Figma Best Design Track presentation on campus',
  },
  {
    name: 'KDI',
    detail: 'Web Developer',
    href: 'https://www.instagram.com/kdi.club/',
    image: '/media/kdi1.webp',
    alt: 'Knights Design Interactive logo',
  },
  {
    name: 'Knight Hacks',
    detail: 'Outreach',
    href: 'https://club.knighthacks.org/',
    image: '/media/knighthacks1.webp',
    alt: 'Knight Hacks logo',
  },
];
