export const UTILITY_LINKS = [
  { label: 'Investors', href: '#investors' },
  { label: 'Careers', href: '#careers' },
  { label: 'Media', href: '#news-media' },
];

export const MAIN_NAV_ITEMS = [
  { id: 'about', label: 'About', hasDropdown: true, href: '#philosophy' },
  { id: 'industries', label: 'Industries', hasDropdown: true, href: '#businesses' },
  { id: 'companies', label: 'Companies', hasDropdown: true, href: '#businesses' },
  { id: 'sustainability', label: 'Sustainability', hasDropdown: false, href: '#direction' },
  { id: 'news', label: 'News & Media', hasDropdown: false, href: '#news-media' },
];

export const ABOUT_LINKS = [
  {
    title: 'The SRAM Philosophy',
    subtitle: 'Different paths. One purpose.',
    href: '/#philosophy',
  },
  {
    title: 'Our Direction',
    subtitle: 'Think ahead, grow responsibly, move together.',
    href: '/#direction',
  },
  {
    title: 'Leadership',
    subtitle: 'Voices of the future across the group.',
    href: '/#leadership',
  },
];

export const INDUSTRIES_MENU = [
  {
    id: 'construction',
    title: 'Construction & Engineering',
    companies: 'SRAM India Developers',
    count: '1 company',
    accent: 'orange',
    icon: '/icons/sector-construction.svg',
  },
  {
    id: 'metals',
    title: 'Metals & Lead',
    companies: 'Vipul Enterprises · SRAM India Logam',
    count: '2 companies',
    accent: 'green',
    icon: '/icons/sector-metals.svg',
  },
  {
    id: 'energy',
    title: 'Clean Energy & Mobility',
    companies: 'SRAM India EV · Elpro Automotive Vehicles',
    count: '2 companies',
    accent: 'navy',
    icon: '/icons/sector-energy.svg',
  },
  {
    id: 'technology',
    title: 'Technology & Innovation',
    companies: 'SRAM India Innovations',
    count: '1 company',
    accent: 'orange',
    icon: '/icons/sector-tech.svg',
  },
  {
    id: 'trading',
    title: 'Trading & Consulting',
    companies: 'SRAM India Commodity',
    count: '1 company',
    accent: 'green',
    icon: '/icons/sector-trading.svg',
  },
  {
    id: 'health',
    title: 'Health & Wellness',
    companies: 'SRAM India Ayush',
    count: '1 company',
    accent: 'navy',
    icon: '/icons/sector-health.svg',
  },
  {
    id: 'hospitality',
    title: 'Hospitality',
    companies: 'Sneh Basera',
    count: '1 company',
    accent: 'orange',
    icon: '/icons/sector-hospitality.svg',
  },
  {
    id: 'sustainability',
    title: 'Sustainability',
    companies: 'Swatex Excel',
    count: '1 company',
    accent: 'green',
    icon: '/icons/sector-welfare.svg',
  },
];

export const COMPANIES_MENU = [
  // Column 1
  [
    { name: 'SRAM India Developers', sector: 'Construction & Engineering', accent: 'orange' },
    { name: 'SRAM India Logam', sector: 'Metals & Rare Earth', accent: 'green' },
    { name: 'Nestenviron, Cambodia', sector: 'Metals & Rare Earth', accent: 'green' },
    { name: 'SRAM India Csepel EV', sector: 'Clean Energy & Mobility', accent: 'navy' },
  ],
  // Column 2
  [
    { name: 'Elpro Automotive Vehicles', sector: 'Clean Energy & Mobility', accent: 'navy' },
    { name: 'SRAM India Innovations', sector: 'Technology & Innovation', accent: 'orange' },
    { name: 'SRAM India Commodity', sector: 'Trading & Consulting', accent: 'green' },
    { name: 'Swatex Excel', sector: 'Trading & Consulting', accent: 'green' },
  ],
  // Column 3
  [
    { name: 'SRAM India Ayush', sector: 'Health & Agri-Sciences', accent: 'navy' },
    { name: 'Smart Anti-Toxic Nutrient Tech.', sector: 'Health & Agri-Sciences', accent: 'navy' },
    { name: 'Snowhill Resorts', sector: 'Hospitality', accent: 'orange' },
    { name: 'OM Charitable Trust', sector: 'Social Welfare', accent: 'green' },
  ],
];
