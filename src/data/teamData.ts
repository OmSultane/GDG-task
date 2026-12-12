import { PowerUpType } from '../components/PixelArt';
import { createPixelPortrait } from '../utils/avatarGenerator';

export interface Organizer {
  id: string;
  name: string;
  designation: string;
  photo: string;
  track?: string;
}

export interface OrganizerGroup {
  id: string;
  title: string;
  stageTag: string;
  organizers: Organizer[];
}

export interface DomainHead {
  name: string;
  designation: string;
  photo: string;
  description?: string;
}

export interface DomainData {
  id: string;
  worldCode: string;
  domainName: string;
  levelTitle: string;
  biomeLabel: string;
  accentColor: string;
  levelBg: string;
  powerUp: PowerUpType;
  head: DomainHead;
  organizerGroups: OrganizerGroup[];
}

export const TEAM_DOMAINS: DomainData[] = [
  {
    id: 'technical',
    worldCode: 'WORLD 1-1',
    domainName: 'Technical Domain',
    levelTitle: 'THE CODE KINGDOM',
    biomeLabel: 'UNDERGROUND DEV CAVERN',
    accentColor: '#E52521',
    levelBg: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)',
    powerUp: 'fire-flower',
    head: {
      name: 'Aarav Sharma',
      designation: 'Technical Domain Head',
      photo: createPixelPortrait({
        bg: '#DBEAFE',
        hatColor: '#E52521',
        capInitial: 'T',
        shirtColor: '#2563EB',
        skinColor: '#F3C6A5',
        hairColor: '#1E1B18',
        glasses: true,
      }),
      description:
        'Architects club hackathons, open-source sprints, and technical mentorship across web, mobile, algorithms, and AI tracks.',
    },
    organizerGroups: [
      {
        id: 'web-dev',
        title: 'Web Development Organizers',
        stageTag: 'STAGE 1A',
        organizers: [
          {
            id: 'tech-web-1',
            name: 'Riya Verma',
            designation: 'Web Development Organizer',
            track: 'FRONTEND & UI',
            photo: createPixelPortrait({
              bg: '#FEF3C7',
              shirtColor: '#E52521',
              skinColor: '#EBB692',
              hairColor: '#291D1A',
              hairStyle: 'long',
              glasses: true,
            }),
          },
          {
            id: 'tech-web-2',
            name: 'Kabir Mehta',
            designation: 'Web Development Organizer',
            track: 'BACKEND & APIS',
            photo: createPixelPortrait({
              bg: '#E0F2FE',
              hatColor: '#049CD8',
              capInitial: 'W',
              shirtColor: '#0F172A',
              skinColor: '#D99B72',
              hairColor: '#18181B',
            }),
          },
          {
            id: 'tech-web-3',
            name: 'Tanvi Joshi',
            designation: 'Web Development Organizer',
            track: 'FULL-STACK',
            photo: createPixelPortrait({
              bg: '#DCFCE7',
              shirtColor: '#43B047',
              skinColor: '#F4C7A6',
              hairColor: '#3B2314',
              hairStyle: 'bun',
            }),
          },
        ],
      },
      {
        id: 'app-dev',
        title: 'App Development Organizers',
        stageTag: 'STAGE 1B',
        organizers: [
          {
            id: 'tech-app-1',
            name: 'Devansh Nair',
            designation: 'App Development Organizer',
            track: 'FLUTTER & MOBILE',
            photo: createPixelPortrait({
              bg: '#FCE7F3',
              hatColor: '#43B047',
              capInitial: 'A',
              shirtColor: '#1D4ED8',
              skinColor: '#C68B63',
              hairColor: '#171717',
            }),
          },
          {
            id: 'tech-app-2',
            name: 'Meera Kulkarni',
            designation: 'App Development Organizer',
            track: 'ANDROID / KOTLIN',
            photo: createPixelPortrait({
              bg: '#EDE9FE',
              shirtColor: '#7C3AED',
              skinColor: '#E9B18A',
              hairColor: '#241816',
              hairStyle: 'curly',
            }),
          },
        ],
      },
      {
        id: 'cp',
        title: 'Competitive Programming Organizers',
        stageTag: 'STAGE 1C',
        organizers: [
          {
            id: 'tech-cp-1',
            name: 'Siddharth Rao',
            designation: 'Competitive Programming Organizer',
            track: 'DSA & CONTESTS',
            photo: createPixelPortrait({
              bg: '#FEF9C3',
              shirtColor: '#CA8A04',
              skinColor: '#E2AC85',
              hairColor: '#1E1B18',
              glasses: true,
            }),
          },
          {
            id: 'tech-cp-2',
            name: 'Neha Bansal',
            designation: 'Competitive Programming Organizer',
            track: 'PROBLEM SETTING',
            photo: createPixelPortrait({
              bg: '#FFE4E6',
              shirtColor: '#E11D48',
              skinColor: '#F3C6A5',
              hairColor: '#2B1B17',
              hairStyle: 'long',
            }),
          },
        ],
      },
      {
        id: 'other-tech',
        title: 'Other Technical Organizers',
        stageTag: 'STAGE 1D',
        organizers: [
          {
            id: 'tech-other-1',
            name: 'Ishan Malhotra',
            designation: 'AI / ML & Systems Organizer',
            track: 'ML & CLOUD',
            photo: createPixelPortrait({
              bg: '#CFFAFE',
              hatColor: '#C84C0C',
              capInitial: 'X',
              shirtColor: '#0F766E',
              skinColor: '#ECC09B',
              hairColor: '#1F1B18',
              glasses: true,
            }),
          },
          {
            id: 'tech-other-2',
            name: 'Pranav Iyer',
            designation: 'Open Source & DevOps Organizer',
            track: 'GIT & INFRA',
            photo: createPixelPortrait({
              bg: '#F1F5F9',
              shirtColor: '#334155',
              skinColor: '#D49A73',
              hairColor: '#111827',
            }),
          },
        ],
      },
    ],
  },
  {
    id: 'design',
    worldCode: 'WORLD 1-2',
    domainName: 'Design Domain',
    levelTitle: 'PIXEL PALETTE ISLAND',
    biomeLabel: 'RAINBOW STUDIO SKY',
    accentColor: '#049CD8',
    levelBg: 'linear-gradient(180deg, #172554 0%, #1e3a8a 100%)',
    powerUp: 'star',
    head: {
      name: 'Ananya Sen',
      designation: 'Design Domain Head',
      photo: createPixelPortrait({
        bg: '#FCE7F3',
        hatColor: '#049CD8',
        capInitial: 'D',
        shirtColor: '#EC4899',
        skinColor: '#F5CBB0',
        hairColor: '#2C1810',
        hairStyle: 'long',
      }),
      description:
        'Shapes the club’s visual identity, UI/UX systems, event posters, and retro motion graphics.',
    },
    organizerGroups: [
      {
        id: 'design-squad',
        title: 'UI/UX & Brand Design Organizers',
        stageTag: 'STAGE 2A',
        organizers: [
          {
            id: 'des-1',
            name: 'Zoya Khan',
            designation: 'UI/UX Design Organizer',
            track: 'PRODUCT DESIGN',
            photo: createPixelPortrait({
              bg: '#E0E7FF',
              shirtColor: '#4F46E5',
              skinColor: '#EBB692',
              hairColor: '#1E1B18',
              hairStyle: 'bun',
              glasses: true,
            }),
          },
          {
            id: 'des-2',
            name: 'Rohan Das',
            designation: 'Graphic Design Organizer',
            track: 'BRANDING & PRINT',
            photo: createPixelPortrait({
              bg: '#FEF3C7',
              hatColor: '#FBD000',
              capInitial: 'G',
              shirtColor: '#DC2626',
              skinColor: '#D2946C',
              hairColor: '#18181B',
            }),
          },
          {
            id: 'des-3',
            name: 'Kiara Kapoor',
            designation: 'Motion & Illustration Organizer',
            track: 'MOTION & 3D',
            photo: createPixelPortrait({
              bg: '#DCFCE7',
              shirtColor: '#059669',
              skinColor: '#F4C8A8',
              hairColor: '#3B2314',
              hairStyle: 'curly',
            }),
          },
        ],
      },
    ],
  },
  {
    id: 'events',
    worldCode: 'WORLD 1-3',
    domainName: 'Event Management',
    levelTitle: 'WARP PIPE ARENA',
    biomeLabel: 'STADIUM OVERWORLD',
    accentColor: '#43B047',
    levelBg: 'linear-gradient(180deg, #112a1d 0%, #16422b 100%)',
    powerUp: 'one-up',
    head: {
      name: 'Vikramaditya Joshi',
      designation: 'Event Management Head',
      photo: createPixelPortrait({
        bg: '#DCFCE7',
        hatColor: '#43B047',
        capInitial: 'E',
        shirtColor: '#15803D',
        skinColor: '#DDA178',
        hairColor: '#171717',
      }),
      description:
        'Orchestrates flagship hackathons, speaker summits, logistics, and seamless stage operations.',
    },
    organizerGroups: [
      {
        id: 'events-squad',
        title: 'Operations & Hackathon Organizers',
        stageTag: 'STAGE 3A',
        organizers: [
          {
            id: 'evt-1',
            name: 'Shruti Patel',
            designation: 'Logistics & Venue Organizer',
            track: 'OPERATIONS',
            photo: createPixelPortrait({
              bg: '#FEF9C3',
              shirtColor: '#16A34A',
              skinColor: '#EBB692',
              hairColor: '#271A16',
              hairStyle: 'long',
            }),
          },
          {
            id: 'evt-2',
            name: 'Arjun Menon',
            designation: 'Stage & Schedule Organizer',
            track: 'SHOWFLOW',
            photo: createPixelPortrait({
              bg: '#E0F2FE',
              shirtColor: '#0284C7',
              skinColor: '#C88E66',
              hairColor: '#18181B',
              glasses: true,
            }),
          },
          {
            id: 'evt-3',
            name: 'Nandini Gupta',
            designation: 'Hospitality & Speaker Organizer',
            track: 'GUEST OPS',
            photo: createPixelPortrait({
              bg: '#FCE7F3',
              shirtColor: '#BE185D',
              skinColor: '#F3C6A5',
              hairColor: '#2E1E19',
              hairStyle: 'bun',
            }),
          },
        ],
      },
    ],
  },
  {
    id: 'marketing',
    worldCode: 'WORLD 1-4',
    domainName: 'Marketing Domain',
    levelTitle: 'COIN BLOCK PLAZA',
    biomeLabel: 'GOLD RUSH CITADEL',
    accentColor: '#D97706',
    levelBg: 'linear-gradient(180deg, #271a0c 0%, #432810 100%)',
    powerUp: 'coin',
    head: {
      name: 'Kriti Malhotra',
      designation: 'Marketing Domain Head',
      photo: createPixelPortrait({
        bg: '#FEF3C7',
        hatColor: '#D97706',
        capInitial: 'M',
        shirtColor: '#B45309',
        skinColor: '#F2C19F',
        hairColor: '#261712',
        hairStyle: 'curly',
      }),
      description:
        'Drives campus-wide campaigns, social growth, launch reels, and sponsorship outreach.',
    },
    organizerGroups: [
      {
        id: 'marketing-squad',
        title: 'Growth & Campaign Organizers',
        stageTag: 'STAGE 4A',
        organizers: [
          {
            id: 'mkt-1',
            name: 'Harshvardhan Roy',
            designation: 'Social Media & Reels Organizer',
            track: 'CAMPAIGNS',
            photo: createPixelPortrait({
              bg: '#FFE4E6',
              shirtColor: '#E11D48',
              skinColor: '#DFA57E',
              hairColor: '#18181B',
            }),
          },
          {
            id: 'mkt-2',
            name: 'Sanya Agarwal',
            designation: 'Brand Outreach Organizer',
            track: 'SPONSORSHIPS',
            photo: createPixelPortrait({
              bg: '#FEF9C3',
              shirtColor: '#CA8A04',
              skinColor: '#F3C6A5',
              hairColor: '#2B1B17',
              hairStyle: 'long',
              glasses: true,
            }),
          },
          {
            id: 'mkt-3',
            name: 'Yashwant Rao',
            designation: 'Campus Ambassador Organizer',
            track: 'OUTREACH',
            photo: createPixelPortrait({
              bg: '#E0F2FE',
              shirtColor: '#0369A1',
              skinColor: '#CE926B',
              hairColor: '#111827',
            }),
          },
        ],
      },
    ],
  },
  {
    id: 'content',
    worldCode: 'WORLD 1-5',
    domainName: 'Content & Documentation',
    levelTitle: 'TOAD ARCHIVE LIBRARY',
    biomeLabel: 'ANCIENT LORE VAULT',
    accentColor: '#C84C0C',
    levelBg: 'linear-gradient(180deg, #271510 0%, #3e2017 100%)',
    powerUp: 'feather',
    head: {
      name: 'Aditi Chatterjee',
      designation: 'Content & Documentation Head',
      photo: createPixelPortrait({
        bg: '#FFEDD5',
        hatColor: '#C84C0C',
        capInitial: 'C',
        shirtColor: '#9A3412',
        skinColor: '#F4C7A6',
        hairColor: '#231613',
        hairStyle: 'bun',
        glasses: true,
      }),
      description:
        'Crafts technical blogs, workshop handbooks, tenure reports, and crystal-clear club documentation.',
    },
    organizerGroups: [
      {
        id: 'content-squad',
        title: 'Editorial & Tech Writing Organizers',
        stageTag: 'STAGE 5A',
        organizers: [
          {
            id: 'cnt-1',
            name: 'Raghavendra Kulkarni',
            designation: 'Technical Documentation Organizer',
            track: 'DOCS & GUIDES',
            photo: createPixelPortrait({
              bg: '#F1F5F9',
              shirtColor: '#475569',
              skinColor: '#E0A882',
              hairColor: '#1E1B18',
              glasses: true,
            }),
          },
          {
            id: 'cnt-2',
            name: 'Ishita Bose',
            designation: 'Editorial & Copywriting Organizer',
            track: 'BLOGS & COPY',
            photo: createPixelPortrait({
              bg: '#FCE7F3',
              shirtColor: '#DB2777',
              skinColor: '#F3C6A5',
              hairColor: '#2A1812',
              hairStyle: 'long',
            }),
          },
        ],
      },
    ],
  },
  {
    id: 'pr',
    worldCode: 'WORLD 1-6',
    domainName: 'Public Relations',
    levelTitle: 'BOWSER DIPLOMACY KEEP',
    biomeLabel: 'STARLIGHT BRIDGE',
    accentColor: '#7C3AED',
    levelBg: 'linear-gradient(180deg, #1e1338 0%, #311f5c 100%)',
    powerUp: 'crown',
    head: {
      name: 'Nikhil Deshmukh',
      designation: 'Public Relations Head',
      photo: createPixelPortrait({
        bg: '#EDE9FE',
        hatColor: '#7C3AED',
        capInitial: 'P',
        shirtColor: '#5B21B6',
        skinColor: '#DDA077',
        hairColor: '#18181B',
      }),
      description:
        'Builds partnerships with tech communities, alumni mentors, industry speakers, and partner clubs.',
    },
    organizerGroups: [
      {
        id: 'pr-squad',
        title: 'Partnerships & Media Organizers',
        stageTag: 'STAGE 6A',
        organizers: [
          {
            id: 'pr-1',
            name: 'Palak Singhania',
            designation: 'Industry Relations Organizer',
            track: 'PARTNERSHIPS',
            photo: createPixelPortrait({
              bg: '#F3E8FF',
              shirtColor: '#9333EA',
              skinColor: '#F3C6A5',
              hairColor: '#291B17',
              hairStyle: 'long',
            }),
          },
          {
            id: 'pr-2',
            name: 'Manav Chawla',
            designation: 'Alumni & Media Organizer',
            track: 'MEDIA & ALUMNI',
            photo: createPixelPortrait({
              bg: '#E0F2FE',
              shirtColor: '#0284C7',
              skinColor: '#D69971',
              hairColor: '#1C1917',
              glasses: true,
            }),
          },
        ],
      },
    ],
  },
  {
    id: 'community',
    worldCode: 'WORLD 1-7',
    domainName: 'Community Management',
    levelTitle: 'YOSHI VILLAGE COMMONS',
    biomeLabel: 'FRIENDLY CO-OP MEADOW',
    accentColor: '#0D9488',
    levelBg: 'linear-gradient(180deg, #0d2b2a 0%, #134e4a 100%)',
    powerUp: 'mushroom',
    head: {
      name: 'Diya Krishnan',
      designation: 'Community Management Head',
      photo: createPixelPortrait({
        bg: '#CCFBF1',
        hatColor: '#0D9488',
        capInitial: 'C',
        shirtColor: '#0F766E',
        skinColor: '#E5AE87',
        hairColor: '#1C1615',
        hairStyle: 'curly',
      }),
      description:
        'Keeps Discord & campus chapters vibrant with study jams, newcomer onboarding, and peer circles.',
    },
    organizerGroups: [
      {
        id: 'community-squad',
        title: 'Member Engagement Organizers',
        stageTag: 'STAGE 7A',
        organizers: [
          {
            id: 'com-1',
            name: 'Varun Reddy',
            designation: 'Discord & Forum Organizer',
            track: 'ONLINE COMMUNITY',
            photo: createPixelPortrait({
              bg: '#D1FAE5',
              shirtColor: '#059669',
              skinColor: '#D2956D',
              hairColor: '#18181B',
            }),
          },
          {
            id: 'com-2',
            name: 'Anushka Tiwari',
            designation: 'Onboarding & Study Jam Organizer',
            track: 'MEMBER SUCCESS',
            photo: createPixelPortrait({
              bg: '#FEF3C7',
              shirtColor: '#D97706',
              skinColor: '#F4C8A8',
              hairColor: '#2B1B17',
              hairStyle: 'bun',
            }),
          },
          {
            id: 'com-3',
            name: 'Kunal Bhatia',
            designation: 'Peer Mentorship Organizer',
            track: 'CO-OP CIRCLES',
            photo: createPixelPortrait({
              bg: '#E0E7FF',
              shirtColor: '#4338CA',
              skinColor: '#E3AC86',
              hairColor: '#1F1B18',
              glasses: true,
            }),
          },
        ],
      },
    ],
  },
];

export function getTotalOrganizersCount(domain: DomainData): number {
  return domain.organizerGroups.reduce(
    (sum, group) => sum + group.organizers.length,
    0
  );
}
