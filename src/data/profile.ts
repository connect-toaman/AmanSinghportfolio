export interface ProfileData {
  name: string;
  monogram: string;
  headline: string;
  tagline: string;
  positioning: string[];
  shortIntro: string;
  aboutIntro: string;
  developmentApproach: string;
  availability: string[];
  portraitUrl?: string;
  portraitPending: boolean;
  seo: {
    defaultTitle: string;
    defaultDescription: string;
  };
}

export const profileData: ProfileData = {
  name: 'Aman Kumar Singh',
  monogram: 'AS',
  headline: 'Full-Stack Developer | AI Application Development | Generative AI',
  tagline: 'Engineering intelligent web systems and spatial digital experiences.',
  positioning: [
    'Software Developer',
    'Full-Stack Web Developer',
    'AI Application Developer',
    'Generative AI Developer',
  ],
  shortIntro:
    'Building full-stack web applications, generative AI workflows, and interactive 3D interfaces with a focus on clarity, performance, and craft.',
  aboutIntro:
    'I am a software developer focused on full-stack web engineering, AI application development, and interactive frontend architecture. I combine structured backend systems with expressive, responsive user interfaces.',
  developmentApproach:
    'I primarily write code manually and use AI tools as assistance for exploration, verification, and acceleration—prioritizing maintainable architecture, semantic accessibility, and measurable reliability.',
  availability: [
    'Full-Time Roles',
    'Remote Opportunities',
    'Freelance Projects',
    'International Collaborations',
  ],
  portraitUrl: '/assets/images/portrait.jpg',
  portraitPending: false,
  seo: {
    defaultTitle: 'Aman Kumar Singh — Full-Stack & AI Application Developer',
    defaultDescription:
      'Interactive 3D portfolio of Aman Kumar Singh — Full-Stack Developer, AI Application Developer, and Generative AI Developer.',
  },
};
