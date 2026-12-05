import logoImg from '../assets/images/underground-fx-logo.png';
import musicVideoImg from '../assets/images/music-video.jpg';
import visualEffectsImg from '../assets/images/visual-effects.jpg';
import releaseVisualsImg from '../assets/images/release-visuals.jpg';

export type ServiceId = 'music-video' | 'visual-effects' | 'release-visuals' | 'other';
export type BudgetId = 'not-sure' | 'under-500' | '500-1000' | '1000-2500' | '2500-plus';

export interface ServiceItem {
  id: Exclude<ServiceId, 'other'>;
  number: string;
  title: string;
  tag: string;
  image: string;
  alt: string;
  description: string;
  items: string[];
  action: string;
  iconName: 'clapperboard' | 'sparkles' | 'audio-lines';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  iconName: 'audio-lines' | 'sparkles' | 'clapperboard';
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
}

export const SITE_ASSETS = {
  logo: logoImg,
  musicVideo: musicVideoImg,
  visualEffects: visualEffectsImg,
  releaseVisuals: releaseVisualsImg,
} as const;

export const DISCIPLINES = [
  'HIP-HOP & RAP',
  'AI MUSIC VIDEOS',
  'VISUAL EFFECTS',
  'RELEASE VISUALS',
  'YOUR VISION, AMPLIFIED',
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'music-video',
    number: '01',
    title: 'AI Music Videos',
    tag: 'YOUR TRACK. ITS OWN UNIVERSE.',
    image: musicVideoImg,
    alt: 'Hip-hop artist in an electric-blue cinematic city scene',
    description:
      'Give your track a world of its own. Original concepts, cinematic scenes, and an edit that moves with your music.',
    items: ['Concept & visual direction', 'AI-generated scenes', 'Music-driven editing'],
    action: 'Create my music video',
    iconName: 'clapperboard',
  },
  {
    id: 'visual-effects',
    number: '02',
    title: 'Visual Effects',
    tag: 'MAKE THE IMPOSSIBLE YOUR SIGNATURE.',
    image: visualEffectsImg,
    alt: 'An artist suspended among blue glass shards in a surreal subway scene',
    description:
      'Break reality with surreal environments, dramatic transformations, and effects designed to make your visuals unmistakable.',
    items: ['Surreal environments', 'Scene transformations', 'Custom visual treatments'],
    action: 'Explore my effects',
    iconName: 'sparkles',
  },
  {
    id: 'release-visuals',
    number: '03',
    title: 'Visualizers & Promos',
    tag: 'KEEP THE RELEASE IN MOTION.',
    image: releaseVisualsImg,
    alt: 'Chrome boombox and floating vinyl record surrounded by blue light',
    description:
      'Build a whole visual world around your release, from a looping visualizer to short clips that put your next drop in the spotlight.',
    items: ['Music visualizers', 'Release teasers', 'Social video edits'],
    action: 'Build my release visuals',
    iconName: 'audio-lines',
  },
];

export const SERVICE_OPTIONS: SelectOption<ServiceId>[] = [
  ...SERVICES.map((service) => ({ value: service.id, label: service.title })),
  { value: 'other', label: 'Something else' },
];

export const BUDGET_OPTIONS: SelectOption<BudgetId>[] = [
  { value: 'not-sure', label: 'Let’s figure it out' },
  { value: 'under-500', label: 'Under $500' },
  { value: '500-1000', label: '$500–$1,000' },
  { value: '1000-2500', label: '$1,000–$2,500' },
  { value: '2500-plus', label: '$2,500+' },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Drop the vision.',
    description:
      'Share your track, your idea, and the feeling you want people to leave with. References welcome. A full treatment isn’t required.',
    iconName: 'audio-lines',
  },
  {
    number: '02',
    title: 'Shape the world.',
    description:
      'We align on the creative direction, scope, budget, and timeline before building the scenes and effects around your music.',
    iconName: 'sparkles',
  },
  {
    number: '03',
    title: 'Make it release-ready.',
    description:
      'Review the edit, refine it within the agreed scope, and receive the final formats planned for your release.',
    iconName: 'clapperboard',
  },
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    question: 'Can you make a video without a traditional shoot?',
    answer:
      'Yes. An AI-led production can build scenes around your track, concept, and visual references without a full location shoot. If you want your own likeness featured, include that in your inquiry so we can plan the right source material and approach.',
  },
  {
    question: 'Can you work with footage I already have?',
    answer:
      'Yes. Tell us what you have and the effects or new scenes you want. We’ll review how your footage can fit into the project before defining the scope.',
  },
  {
    question: 'How much does a project cost?',
    answer:
      'Every project is quoted individually. The video length, number of scenes, visual complexity, source material, and requested formats all shape the scope. Share your idea and a comfortable budget range to start the conversation.',
  },
  {
    question: 'How long will my video take?',
    answer:
      'Timing depends on the concept, length, effects, and revision scope. Include your target release date in the quote form. We’ll agree on the schedule before production begins.',
  },
  {
    question: 'What should I send to get started?',
    answer:
      'Start with a link to your song, a few sentences about the idea, and any visual references you love. You don’t need a finished treatment. If you have existing footage, mention it in the brief.',
  },
  {
    question: 'Is this only for hip-hop and rap?',
    answer:
      'Hip-hop and rap are our main focus. If you have a different sound or a creative project that fits our visual style, select ‘Something else’ in the quote form and tell us what you’re imagining.',
  },
];
