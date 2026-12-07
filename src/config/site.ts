export interface NavItem {
  label: string;
  href: string;
}

export const SITE = {
  title: 'Xu Sun (PamixSun)',
  shortTitle: 'PamixSun',
  description:
    'AI Engineer & Researcher building autonomous AI agents, multimodal 3D systems, and medical vision foundation models.',
  author: 'Xu Sun',
  role: 'AI Engineer & Researcher',
  email: 'pamixsun@gmail.com',
  siteUrl: 'https://pamixsun.github.io',
  avatar: '/assets/images/avatar-cartoon.jpg',
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Work', href: '/work' },
    { label: 'Blog', href: '/blog' },
    { label: 'Publications', href: '/publications' },
    { label: 'Discussions', href: '/discussions' },
    { label: 'About', href: '/about' },
  ] as NavItem[],
  socials: {
    github: 'https://github.com/PamixSun',
    huggingface: 'https://huggingface.co/pamixsun',
    scholar: 'https://scholar.google.com/citations?user=c1PjjLMAAAAJ&hl=en',
    researchgate: 'https://www.researchgate.net/profile/Xu_Sun12',
    linkedin: 'https://www.linkedin.com/in/',
    stackoverflow: 'https://stackoverflow.com/users/3949420/xu-sun',
  },
  // Configured via https://giscus.app/
  giscus: {
    repo: 'PamixSun/pamixsun.github.io',
    repoId: 'MDEwOlJlcG9zaXRvcnkyMjk4Mzg0Ng==',
    category: 'General',
    categoryId: 'DIC_kwDOAV60ps4DMtCd',
  },
  // GoatCounter privacy-friendly analytics (https://www.goatcounter.com)
  // Register your site code (e.g. "pamixsun" -> https://pamixsun.goatcounter.com)
  analytics: {
    goatcounterCode: 'pamixsun',
  },
} as const;
