import { BRAND_NAME } from '../config/brand';

export const ABOUT_US_DATA = {
  eyebrow: 'About Us',
  title: 'Building Technology for a Better Financing Experience',
  intro: `${BRAND_NAME} was designed to solve a practical coordination problem in smartphone retail financing: how mobile retailers, regional distributors, and lending institutions can manage installment-backed device sales clearly, fairly, and without operational chaos.`,
  mission: {
    title: 'Our Mission',
    text: 'Equip smartphone financing networks with dependable EMI management software and responsible mobile device management tools that simplify daily operations for merchants while keeping communication transparent for buyers.',
  },
  vision: {
    title: 'Our Vision',
    text: 'Create an industry standard where digital financing workflows enable wider smartphone access—supported by clarity, verifiable controls, and mutual trust between sellers, lenders, and customers.',
  },
  values: [
    {
      title: 'Operational Clarity',
      description: 'Every screen, report, and ledger entry is structured to remove guesswork from multi-tier retail financing.',
      icon: 'Compass',
    },
    {
      title: 'Responsible Governance',
      description: 'Device policies must operate within explicit customer disclosures, role permissions, and verifiable audit trails.',
      icon: 'Scale',
    },
    {
      title: 'Practical Reliability',
      description: 'Store teams work in fast-paced retail environments; our workflows stay lightweight, responsive, and dependable.',
      icon: 'Cpu',
    },
    {
      title: 'Honest Communication',
      description: 'We avoid inflated promises and focus on measurable workflow improvements partners can verify directly.',
      icon: 'Handshake',
    },
  ],
  philosophy: [
    {
      heading: 'Product Philosophy',
      body: `We treat smartphone financing as a connected ecosystem rather than an isolated lock switch. From digital key allocation to automated payment reminders and clean payoff release, every feature inside ${BRAND_NAME} supports the complete installment lifecycle.`,
    },
    {
      heading: 'Customer Commitment',
      body: 'Financed smartphone buyers deserve clear payment dates, advance reminders, and immediate restoration of device access once payments are verified. Transparent workflows build stronger repeat relationships for retail stores.',
    },
    {
      heading: 'Technology Approach',
      body: 'Built on modular cloud services, role-scoped APIs, and lightweight Android device management policies, the platform is engineered for clean scaling across single storefronts and multi-state distribution networks.',
    },
    {
      heading: 'Future Growth Strategy',
      body: 'Our roadmap focuses on deeper lender LMS integrations, automated settlement reconciliation webhooks, and expanded analytics that help partners evaluate portfolio health responsibly.',
    },
  ],
  authenticityNotice:
    'Team leadership profiles, founding history, and verified corporate milestones will be published here once official company records and team photography are provided.',
};

export const FULL_FAQ_CATEGORIES = [
  {
    category: 'Device Registration & Enrollment',
    items: [
      {
        question: 'Which smartphones are eligible for enrollment?',
        answer:
          'Eligible Android smartphones sold under an agreed financing plan can be enrolled at the point of sale with customer acknowledgment and an available digital activation key.',
      },
      {
        question: 'How long does it take to register a device at the counter?',
        answer:
          'Guided mobile onboarding typically takes only a few minutes, allowing store staff to bind the IMEI, save the EMI schedule, and confirm enrollment without slowing checkout.',
      },
      {
        question: 'Can a device be unenrolled after the final EMI is paid?',
        answer:
          'Yes. Once the final installment is recorded and verified, authorized operators complete the plan and release device management controls cleanly.',
      },
    ],
  },
  {
    category: 'Digital Activation Keys',
    items: [
      {
        question: 'How do digital activation keys work?',
        answer:
          'Each digital activation key authorizes one smartphone enrollment. Distributors allocate key batches to retailers, and consumption is tracked automatically in the key ledger.',
      },
      {
        question: 'Can distributors monitor or reclaim unused keys?',
        answer:
          'Yes. Distributors have real-time visibility into key balances across every retail counter and can manage allocations within their territory permissions.',
      },
    ],
  },
  {
    category: 'Payment Schedules & Reminders',
    items: [
      {
        question: 'How does the EMI payment reminder software notify buyers?',
        answer:
          'Scheduled notifications appear on the financed device ahead of upcoming due dates, reminding customers of the installment timeline and accepted payment methods.',
      },
      {
        question: 'Can grace periods be configured per financing partner?',
        answer:
          'Yes. Administrators and lending partners can define agreed grace windows before any overdue restriction policy triggers.',
      },
    ],
  },
  {
    category: 'Authorized Device Restrictions & Support',
    items: [
      {
        question: 'What happens if a customer misses a payment past the grace window?',
        answer:
          'Authorized device restrictions activate according to the financing agreement, displaying clear overdue status, payment steps, and merchant support contact information.',
      },
      {
        question: 'How does a customer regain full access after paying?',
        answer:
          'Once the retailer or finance desk verifies the installment payment in the system, the unlock signal updates the handset promptly.',
      },
      {
        question: 'What technical support is available for partner stores?',
        answer: `Partners receive onboarding walkthroughs, documentation, and structured ticket escalation through the ${BRAND_NAME} support workflow.`,
      },
    ],
  },
];
