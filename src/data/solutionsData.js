import { BRAND_NAME } from '../config/brand';

export const PLATFORM_OVERVIEW_DATA = {
  eyebrow: 'Platform Overview',
  title: 'A Unified Infrastructure for Smartphone Financing Operations',
  subtitle: `${BRAND_NAME} brings together EMI management software, digital activation key distribution, and mobile device management in one cohesive system built for transparency and scale.`,
  pillars: [
    {
      title: 'Operational Coordination',
      description:
        'Align distributors, point-of-sale retail teams, and lending partners around a single live ledger instead of disconnected spreadsheets.',
      icon: 'Layers',
    },
    {
      title: 'Consented Device Governance',
      description:
        'Enroll financed smartphones with transparent customer disclosures and policy-driven controls from activation to final payoff.',
      icon: 'ShieldCheck',
    },
    {
      title: 'Structured Payment Communication',
      description:
        'Replace manual follow-up calls with scheduled EMI payment reminder software that keeps buyers informed before every due date.',
      icon: 'MessageSquareDot',
    },
    {
      title: 'Actionable Portfolio Visibility',
      description:
        'Inspect key inventory, installment aging, and store activation velocity across territories through clean operational reports.',
      icon: 'LineChart',
    },
  ],
  architectureLayers: [
    {
      layer: '01 • Distribution & Key Layer',
      heading: 'Controlled Digital Key Supply',
      summary:
        'Issue activation credentials across regional distributors and approved retail counters with traceable transfers and threshold alerts.',
    },
    {
      layer: '02 • Point-of-Sale Enrollment Layer',
      heading: 'Guided Handset Onboarding',
      summary:
        'Capture IMEI details, agreed installment schedules, and customer acknowledgments cleanly within minutes at checkout.',
    },
    {
      layer: '03 • Lifecycle Automation Layer',
      heading: 'Reminders, Policies & Settlement Sync',
      summary:
        'Deliver pre-due alerts, enforce agreed overdue policies consistently, and restore full access promptly upon verified settlement.',
    },
  ],
};

export const HOW_IT_WORKS_DATA = {
  eyebrow: 'Step-by-Step Lifecycle',
  title: 'How Smartphone Financing Stays Organized from Day One to Payoff',
  subtitle: `Every workflow inside ${BRAND_NAME} follows a clear, auditable path designed to protect merchants while keeping buyers informed.`,
  detailedSteps: [
    {
      step: 'Stage 01',
      title: 'Partner Network & Policy Configuration',
      summary:
        'Onboard distributor branches, retail counters, and authorized staff accounts with role-specific permissions.',
      outcomes: [
        'Separate administrative, distributor, and store-operator privileges',
        'Pre-configured reminder cadences and grace window rules',
        'Clean territory mapping across cities and outlets',
      ],
    },
    {
      step: 'Stage 02',
      title: 'Digital Activation Key Allocation',
      summary:
        'Distributors receive bulk digital activation keys and assign them to verified retail counters as needed.',
      outcomes: [
        'Zero physical dongle logistics or manual key spreadsheets',
        'Instant transfer history and live remaining-key balances',
        'Reclaim or redistribute unused keys across approved stores',
      ],
    },
    {
      step: 'Stage 03',
      title: 'Consented Financed Device Enrollment',
      summary:
        'At sale, the retailer enrolls the eligible Android smartphone using one activation key and logs the installment schedule.',
      outcomes: [
        'Device IMEI bound securely to the customer financing profile',
        'Clear explanation of installment dates and policy terms',
        'Immediate confirmation in the central management console',
      ],
    },
    {
      step: 'Stage 04',
      title: 'Automated Reminders & Policy Monitoring',
      summary:
        'As due dates approach, customers receive polite reminders. If an account remains overdue past the grace period, authorized device policies activate.',
      outcomes: [
        'Consistent pre-due notices minimize accidental missed payments',
        'Overdue screens clearly display balance info and support contacts',
        'Every policy action is timestamped for accountability',
      ],
    },
    {
      step: 'Stage 05',
      title: 'Payment Verification & Lifecycle Completion',
      summary:
        'Upon settlement confirmation, access is restored right away. After the final EMI clears, device controls are released.',
      outcomes: [
        'Fast unlock propagation once payment reference is verified',
        'Clean release procedure at financing completion',
        'Archived repayment history for future business audits',
      ],
    },
  ],
};

export const DISTRIBUTOR_DATA = {
  eyebrow: 'Distributor Solutions',
  title: 'Expand Your Distribution Network with Greater Operational Clarity',
  subtitle: `Give your regional teams complete visibility over bulk digital key allocation, retail partner onboarding, and activation velocity—all inside ${BRAND_NAME}.`,
  metricsOverview: [
    { label: 'Key Distribution', value: 'Bulk & Instant', note: 'Assign or rebalance keys across stores in seconds' },
    { label: 'Territory Structure', value: 'Multi-Tier Ready', note: 'Manage sub-distributors and retail outlets cleanly' },
    { label: 'Audit Visibility', value: '100% Traceable', note: 'Every key transfer and enrollment is logged' },
  ],
  capabilities: [
    {
      title: 'Bulk Digital Key Allocation',
      description:
        'Purchase and distribute digital activation keys across dozens or hundreds of retail counters without manual ledger reconciliation.',
      icon: 'Boxes',
    },
    {
      title: 'Guided Retailer Onboarding',
      description:
        'Approve new retail shops, assign store credentials, and set operational permissions from a unified partner onboarding queue.',
      icon: 'Store',
    },
    {
      title: 'Territory & Sub-Partner Control',
      description:
        'Group counters by city, state, or regional manager so field supervisors only view and support their assigned territories.',
      icon: 'MapPinned',
    },
    {
      title: 'Real-Time Key Balance Monitoring',
      description:
        'Identify fast-moving stores running low on activation keys before weekend sales spikes disrupt enrollments.',
      icon: 'Gauge',
    },
    {
      title: 'Network-Wide Activation Reports',
      description:
        'Inspect store-by-store activation trends, active portfolios, and overdue ratios without chasing regional spreadsheets.',
      icon: 'FileSpreadsheet',
    },
    {
      title: 'Responsive Partner Support Tools',
      description:
        'Help retail counters resolve enrollment questions quickly with shared status visibility and clear activity histories.',
      icon: 'Headphones',
    },
  ],
  onboardingTimeline: [
    { phase: 'Day 1', title: 'Distributor Account Setup', detail: 'Configure company profile, territory hierarchy, and admin roles.' },
    { phase: 'Day 2', title: 'Initial Key Pool Provisioned', detail: 'Load your starting digital activation key inventory with audit rules.' },
    { phase: 'Day 3–5', title: 'Retail Counter Rollout', detail: 'Invite retail partners, allocate store keys, and start live enrollments.' },
  ],
};

export const RETAILER_DATA = {
  eyebrow: 'Retailer Solutions',
  title: 'Make Every Financed Smartphone Sale Easier to Manage',
  subtitle: `${BRAND_NAME} equips mobile storefronts with a streamlined mobile EMI locker and installment desk—reducing manual follow-ups while keeping buyers informed.`,
  expandableFeatures: [
    {
      title: 'Fast Point-of-Sale Device Registration',
      summary: 'Enroll an eligible smartphone at checkout in a guided mobile flow.',
      details:
        'Scan or verify device identifiers, attach the customer installment calendar, confirm buyer consent, and activate protection without slowing down counter queues.',
    },
    {
      title: 'Automated Installment Reminders',
      summary: 'Let scheduled payment notifications handle routine due-date outreach.',
      details:
        'Reduce awkward phone calls by sending structured pre-due reminders directly to the financed device, helping customers plan ahead for each EMI.',
    },
    {
      title: 'Authorized Lock & Unlock Workflows',
      summary: 'Apply consistent policy controls when installments pass due dates.',
      details:
        'If a payment remains overdue beyond the agreed grace period, apply an authorized restriction displaying clear repayment instructions—and unlock promptly upon verification.',
    },
    {
      title: 'Clean Customer Payment Records',
      summary: 'Maintain organized installment histories for every buyer and IMEI.',
      details:
        'Record cash, UPI, or bank transfer references with operator timestamps so store managers always have an accurate ledger at hand.',
    },
    {
      title: 'Seamless Distributor Coordination',
      summary: 'Request additional digital keys and escalate support tickets in one place.',
      details:
        'Never lose a weekend financing sale waiting on manual key spreadsheets—monitor your key balance and coordinate replenishment directly with your distributor.',
    },
  ],
  onboardingSteps: [
    { step: '1', title: 'Connect with a Distributor or Direct Onboarding', desc: 'Receive verified store credentials and initial digital activation keys.' },
    { step: '2', title: 'Install the Retailer Management App', desc: 'Sign in on your store Android tablet or smartphone in under two minutes.' },
    { step: '3', title: 'Enroll Your First Financed Sale', desc: 'Follow the on-screen checklist to register the device and schedule EMIs.' },
  ],
  faqs: [
    {
      question: 'How fast can our counter staff enroll a financed smartphone?',
      answer:
        'A trained counter executive can complete IMEI binding, EMI schedule entry, and buyer consent confirmation in just a few minutes without slowing down checkout queues.',
    },
    {
      question: 'What happens if our retail store runs low on digital activation keys?',
      answer:
        'You can monitor your live store key balance directly inside the mobile app and send an instant replenishment request to your assigned distributor anytime.',
    },
    {
      question: 'How quickly does a customer phone unlock after paying an overdue EMI?',
      answer:
        'Once your store verifies the cash, UPI, or bank transfer reference inside the console, the unlock policy updates the handset promptly and restores normal device access.',
    },
    {
      question: 'Can customers still make emergency calls if a device is restricted?',
      answer:
        'Yes. Even when an agreed overdue policy is active, emergency calling and your store payment/support contact screen remain accessible to the buyer.',
    },
    {
      question: 'How do we remove device management once the final EMI clears?',
      answer:
        'After verifying the final installment in the customer ledger, authorized store staff mark the plan complete and release management controls cleanly.',
    },
  ],
};

export const NBFC_DATA = {
  eyebrow: 'NBFC & Lending Partner Solutions',
  title: 'Connected Device Intelligence for Modern Lending Operations',
  subtitle: `Support disciplined smartphone financing across dealer networks with ${BRAND_NAME}'s policy-governed EMI recovery software, repayment visibility, and transparent borrower communication.`,
  pillars: [
    {
      title: 'Portfolio Repayment Visibility',
      description:
        'Monitor current, upcoming, and overdue installments across partner retail locations through structured aging views.',
      icon: 'Eye',
    },
    {
      title: 'Configurable Device Policies',
      description:
        'Standardize grace windows, reminder frequencies, and restriction behaviors across all enrolled dealer counters.',
      icon: 'SlidersHorizontal',
    },
    {
      title: 'Transparent Borrower Communication',
      description:
        'Ensure financed customers receive polite advance notices, clear balance breakdowns, and accessible support channels.',
      icon: 'MessageCircle',
    },
    {
      title: 'Dealer & Distributor Accountability',
      description:
        'Track which retail counter enrolled each IMEI and which operator verified every payment or policy change.',
      icon: 'Building2',
    },
    {
      title: 'Operational Governance & Audit Trails',
      description:
        'Export timestamped logs of enrollments, key usage, notifications, and unlock actions for internal compliance reviews.',
      icon: 'FileLock2',
    },
    {
      title: 'API & Webhook Readiness',
      description:
        'Scope custom integrations between your loan management system (LMS) and our device management workflows.',
      icon: 'Webhook',
    },
  ],
  governanceNote:
    'Note on Responsible Claims: Device management supports repayment discipline alongside sound underwriting and borrower disclosures. We do not publish unverified recovery percentages or blanket regulatory certifications.',
};

export const FEATURES_DATA = {
  eyebrow: 'Product Features',
  title: 'Complete Capabilities Built for Real-World Smartphone Financing',
  subtitle: `Explore every module inside ${BRAND_NAME}—from digital activation keys to mobile device management and business analytics.`,
  categories: [
    {
      category: 'Device & Policy Management',
      items: [
        {
          title: 'EMI Locker App Controls',
          desc: 'Policy-driven device access restrictions for overdue accounts with instant restoration upon verified payment.',
          icon: 'Lock',
        },
        {
          title: 'IMEI-Bound Device Registry',
          desc: 'Link every enrolled smartphone cleanly to its retail counter, customer record, and installment timeline.',
          icon: 'Smartphone',
        },
        {
          title: 'Clean Payoff Release',
          desc: 'Automatically or manually release all management policies once the final installment is settled.',
          icon: 'Unlock',
        },
      ],
    },
    {
      category: 'Installments & Customer Outreach',
      items: [
        {
          title: 'Flexible EMI Calendars',
          desc: 'Support monthly or custom installment intervals with clear down-payment and tenure tracking.',
          icon: 'CalendarDays',
        },
        {
          title: 'Automated Payment Reminders',
          desc: 'Scheduled on-device prompts ahead of due dates to minimize missed installments.',
          icon: 'Bell',
        },
        {
          title: 'Support Info on Restricted Screens',
          desc: 'Display verified merchant contact options and payment instructions even when device access is restricted.',
          icon: 'PhoneCall',
        },
      ],
    },
    {
      category: 'Network & Analytics',
      items: [
        {
          title: 'Digital Key Ledger',
          desc: 'Issue, transfer, and audit activation credentials across distributors and retail stores.',
          icon: 'KeyRound',
        },
        {
          title: 'Role-Based Access Hierarchy',
          desc: 'Separate permissions for lenders, regional distributors, store managers, and counter staff.',
          icon: 'Users',
        },
        {
          title: 'Operational Exports',
          desc: 'Generate structured reports on active devices, overdue aging, and partner key balances.',
          icon: 'Download',
        },
      ],
    },
  ],
};

export const MOBILE_APP_DATA = {
  eyebrow: 'Mobile Application',
  title: 'Manage Financed Devices Right from the Retail Floor',
  subtitle: `The ${BRAND_NAME} Mobile Application puts customer onboarding, digital key balance checks, installment verification, and policy updates into a fast Android interface built for busy store teams.`,
  highlights: [
    {
      title: 'Two-Minute Counter Onboarding',
      description: 'Guided checklist walks store staff through device verification, schedule entry, and buyer consent.',
      icon: 'Zap',
    },
    {
      title: 'Instant Unlock After Payment',
      description: 'Verify a customer receipt on the go and trigger policy restoration in seconds.',
      icon: 'CheckCircle2',
    },
    {
      title: 'Live Key Balance & Transfers',
      description: 'Check remaining digital activation keys and request replenishment from your distributor anytime.',
      icon: 'Wallet',
    },
    {
      title: 'Overdue Watchlist',
      description: 'Filter upcoming due dates and overdue accounts by priority so counter teams stay proactive.',
      icon: 'ListFilter',
    },
  ],
};
