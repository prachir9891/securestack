export const HEADER_NAV = [
  { label: 'Platform', path: '/platform' },
  {
    label: 'Solutions',
    children: [
      {
        label: 'Distributor Solutions',
        path: '/solutions/distributors',
        description: 'Key allocation, territory visibility, and retailer onboarding.',
      },
      {
        label: 'Retailer Solutions',
        path: '/solutions/retailers',
        description: 'Point-of-sale activation, customer schedules, and EMI alerts.',
      },
      {
        label: 'NBFC & Lending Partners',
        path: '/solutions/nbfc-lenders',
        description: 'Portfolio visibility, policy governance, and recovery workflows.',
      },
    ],
  },
  {
    label: 'Product',
    children: [
      {
        label: 'How It Works',
        path: '/how-it-works',
        description: 'Five-stage lifecycle from onboarding to final installment.',
      },
      {
        label: 'Product Features',
        path: '/features',
        description: 'Explore our mobile device management and EMI tools.',
      },
      {
        label: 'Mobile Application',
        path: '/mobile-app',
        description: 'Field-ready Android management app for store teams.',
      },
    ],
  },
  { label: 'Resources', path: '/blog' },
  { label: 'FAQ', path: '/faq' },
  { label: 'About', path: '/about' },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Platform',
    links: [
      { label: 'Platform Overview', path: '/platform' },
      { label: 'How It Works', path: '/how-it-works' },
      { label: 'Product Features', path: '/features' },
      { label: 'Mobile Application', path: '/mobile-app' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'Distributor Solutions', path: '/solutions/distributors' },
      { label: 'Retailer Solutions', path: '/solutions/retailers' },
      { label: 'NBFC & Lending Partners', path: '/solutions/nbfc-lenders' },
      { label: 'Become a Partner', path: '/become-partner' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blogs & Resources', path: '/blog' },
      { label: 'Frequently Asked Questions', path: '/faq' },
      { label: 'About Us', path: '/about' },
      { label: 'Contact Us', path: '/contact' },
    ],
  },
];
