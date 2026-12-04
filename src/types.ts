export type Language = 'km' | 'en';

export type AppCategory = 'AI' | 'FinTech' | '3D Game' | 'Productivity' | 'Utility' | 'Other';

export interface HubApp {
  id: string;
  name: string;
  descriptionKm: string;
  descriptionEn: string;
  category: AppCategory;
  url: string;
  emblemKey: 'ai' | 'pay' | 'arena' | 'cube' | 'custom';
  isDefault?: boolean;
  createdAt: number;
}

export const DEFAULT_APPS: HubApp[] = [
  {
    id: 'piseth-ai',
    name: 'PisethAi™',
    descriptionKm: 'ជំនួយការ AI ឆ្លាតវៃ សម្រាប់ការងារ ការសិក្សា និងការច្នៃប្រឌិតប្រចាំថ្ងៃ។',
    descriptionEn: 'Intelligent AI assistant engineered for productivity, research, and creative workflows.',
    category: 'AI',
    url: 'https://pisethai2027.onrender.com/',
    emblemKey: 'ai',
    isDefault: true,
    createdAt: 1,
  },
  {
    id: 'piseth-pay',
    name: 'PisethPay™',
    descriptionKm: 'ប្រព័ន្ធគ្រប់គ្រងហិរញ្ញវត្ថុឌីជីថល (D.F.T.C) តាមដានចំណូលចំណាយ និងសុវត្ថិភាពខ្ពស់។',
    descriptionEn: 'Digital Finance Management System (D.F.T.C) for streamlined transaction tracking and control.',
    category: 'FinTech',
    url: 'https://pisethpay2027.netlify.app/',
    emblemKey: 'pay',
    isDefault: true,
    createdAt: 2,
  },
  {
    id: 'piseth-arena-3d',
    name: 'PisethArena 3D™',
    descriptionKm: 'ហ្គេមបាញ់គ្នា 3D 2-Players ស្ទីល GTA (D.G.T.C) លេងបានពីរនាក់លើអេក្រង់តែមួយ។',
    descriptionEn: '3D 2-Player GTA-style action shooter (D.G.T.C) built for intense head-to-head combat.',
    category: '3D Game',
    url: 'https://pisetharena.netlify.app/',
    emblemKey: 'arena',
    isDefault: true,
    createdAt: 3,
  },
  {
    id: 'piseth-cube-3d',
    name: 'PisethCube 3D™',
    descriptionKm: 'ហ្គេមរៀបគូប Rubik\'s Cube 3D ជាមួយចលនាបង្វិលរលូន និងបញ្ហាប្រឈមគ្រប់កម្រិត។',
    descriptionEn: 'Interactive 3D Rubik\'s Cube puzzle experience with smooth spatial controls and speed challenges.',
    category: '3D Game',
    url: 'https://pisethcube3d.netlify.app/',
    emblemKey: 'cube',
    isDefault: true,
    createdAt: 4,
  },
];

export const CATEGORIES: AppCategory[] = ['AI', 'FinTech', '3D Game', 'Productivity', 'Utility', 'Other'];
