import { BRAND_NAME } from '../config/brand';

export const HERO_CONTENT = {
  badge: 'Smartphone Financing & Mobile Device Management',
  headline: 'Turn Smartphone Financing into Smarter Business Growth',
  description: `Bring installment management, connected retail operations and intelligent device protection together with ${BRAND_NAME}. Simplify everyday financing workflows, stay informed about repayments and build a more dependable mobile retail business.`,
  primaryCta: { label: 'Request a Business Demo', path: '/contact' },
  secondaryCta: { label: 'Discover the Platform', path: '/platform' },
  demoStages: [
    {
      id: 'upcoming',
      label: 'Upcoming Installment',
      statusBadge: 'Active & Scheduled',
      tone: 'sky',
      deviceName: 'Financed Smartphone • Demo Profile',
      installmentLabel: 'Installment #04 of 09',
      dueDate: 'Due in 3 Days',
      amountDisplay: 'Scheduled EMI Reminder',
      screenTitle: 'Upcoming Payment Notice',
      screenSubtitle: 'Polite pre-due reminder delivered automatically to the customer device.',
      actionHint: 'Full device usability active; customer receives clear due-date & payment options.',
      lockState: 'Unlocked — Normal Access',
    },
    {
      id: 'overdue',
      label: 'Payment Overdue',
      statusBadge: 'Policy Triggered',
      tone: 'amber',
      deviceName: 'Financed Smartphone • Demo Profile',
      installmentLabel: 'Installment #04 Past Due',
      dueDate: 'Grace Window Elapsed',
      amountDisplay: 'Authorized Policy Notice',
      screenTitle: 'Installment Overdue Lock',
      screenSubtitle: 'Authorized device access restriction applied per financing agreement.',
      actionHint: 'Customer sees clear installment balance, support contact, and immediate repayment steps.',
      lockState: 'Restricted — Authorized Policy Active',
    },
    {
      id: 'verification',
      label: 'Payment Verification',
      statusBadge: 'Verifying Settlement',
      tone: 'navy',
      deviceName: 'Financed Smartphone • Demo Profile',
      installmentLabel: 'Installment #04 Submitted',
      dueDate: 'Ledger Sync In Progress',
      amountDisplay: 'Payment Reference Recorded',
      screenTitle: 'Settlement Check',
      screenSubtitle: 'Retailer or finance team confirms installment receipt in the central ledger.',
      actionHint: 'Audit trail captures verification timestamp and operator ID before restoring access.',
      lockState: 'Syncing Policy Update',
    },
    {
      id: 'restored',
      label: 'Restored Access',
      statusBadge: 'Access Restored',
      tone: 'lime',
      deviceName: 'Financed Smartphone • Demo Profile',
      installmentLabel: 'Installment #04 Cleared',
      dueDate: 'Next Cycle Scheduled',
      amountDisplay: 'Account Current',
      screenTitle: 'Device Access Restored',
      screenSubtitle: 'Real-time unlock signal updates the handset and resets the next reminder cycle.',
      actionHint: 'Customer regains full device access immediately upon payment confirmation.',
      lockState: 'Unlocked — Verified Current',
    },
  ],
};

export const CAPABILITIES_BENTO = {
  eyebrow: 'Platform Capabilities',
  heading: 'One Intelligent Platform for Every Financing Operation',
  subheading:
    'Built as a cohesive EMI management software and mobile device management suite for retail networks and lending teams.',
  cards: [
    {
      id: 'partner-hierarchy',
      title: 'Multi-Tier Partner Hierarchy',
      tag: 'Network Governance',
      description:
        'Organize regional distributors, multi-store retailers, and field executives inside a structured hierarchy with clean territory permissions.',
      icon: 'Network',
      variant: 'wide-navy-accent',
      span: 'lg:col-span-2',
      highlight: 'Role-scoped workspaces for distribution & store teams',
      miniWidget: {
        label: 'Hierarchy Sync',
        items: ['NBFC / Admin Policy', 'Distributor Territory', 'Retail Counter Desk'],
      },
    },
    {
      id: 'digital-key-vault',
      title: 'Instant Digital Key Vault',
      tag: 'Key Inventory',
      description:
        'Allocate, transfer, and audit digital activation keys across partner tiers in real time with full balance visibility.',
      icon: 'KeyRound',
      variant: 'dark-navy',
      span: 'lg:col-span-1',
      highlight: 'Traceable ledger for every issued key',
    },
    {
      id: 'emi-schedule-tracker',
      title: 'Live EMI Schedule Tracker',
      tag: 'Installment Ledger',
      description:
        'Follow active financing timelines, upcoming due dates, and overdue accounts from one organized IMEI view.',
      icon: 'CalendarClock',
      variant: 'sky-glass',
      span: 'lg:col-span-1',
      highlight: 'Clear schedule per financed handset',
    },
    {
      id: 'proactive-payment-alerts',
      title: 'Proactive Payment Alerts',
      tag: 'Reminder Engine',
      description:
        'Deliver structured EMI payment reminder software alerts ahead of due dates so customers never miss an installment by surprise.',
      icon: 'BellRing',
      variant: 'wide-sky-accent',
      span: 'lg:col-span-2',
      highlight: 'Scheduled on-device prompts and customer-friendly notices',
      miniWidget: {
        label: 'Reminder Cadence',
        items: ['T-3 Days Notice', 'Due-Date Prompt', 'Grace Window Alert'],
      },
    },
    {
      id: 'policy-device-guard',
      title: 'Policy-Driven Device Guard',
      tag: 'Authorized Control',
      description:
        'Apply consented finance locker app policies remotely when an account turns overdue and restore access once verified.',
      icon: 'ShieldCheck',
      variant: 'lime-glass',
      span: 'lg:col-span-1',
      highlight: 'Transparent lock/unlock audit trail',
    },
    {
      id: 'unified-portfolio-insights',
      title: 'Unified Portfolio Insights',
      tag: 'Analytics & Exports',
      description:
        'Review activation trends, key consumption, overdue aging, and partner activity through structured operational exports.',
      icon: 'BarChart3',
      variant: 'wide-lime-accent',
      span: 'lg:col-span-2',
      highlight: 'Actionable summaries for finance and distribution leads',
      miniWidget: {
        label: 'Operational Views',
        items: ['Active Enrollments', 'Collection Aging', 'Key Utilization'],
      },
    },
  ],
};

export const ECOSYSTEM_DATA = {
  eyebrow: 'Business Ecosystem',
  heading: 'Bring Your Entire Financing Network Together',
  subheading: `Every participant in smartphone financing stays synchronized through ${BRAND_NAME}'s central management hub. Select a role to inspect its responsibilities.`,
  roles: [
    {
      id: 'distributor',
      label: 'Distributors',
      shortRole: 'Regional Distribution',
      color: 'navy',
      summary:
        'Manage territory-wide digital key inventory, onboard retail stores, and monitor activation velocity across regions.',
      responsibilities: [
        'Procure and distribute bulk digital activation keys to approved retail counters',
        'Set up sub-distributor and store accounts with structured permission boundaries',
        'Track key balances, store onboarding status, and territory activation summaries',
      ],
      route: '/solutions/distributors',
    },
    {
      id: 'retailer',
      label: 'Retailers',
      shortRole: 'Point of Sale',
      color: 'lime',
      summary:
        'Enroll financed smartphones at checkout, configure EMI schedules, and maintain transparent customer repayment records.',
      responsibilities: [
        'Register eligible financed devices quickly using the retailer mobile application',
        'Document customer consent, installment dates, and payment terms cleanly at sale',
        'Trigger authorized payment reminders and verify settlements to restore access',
      ],
      route: '/solutions/retailers',
    },
    {
      id: 'lender',
      label: 'Finance Partners',
      shortRole: 'NBFCs & Lenders',
      color: 'sky',
      summary:
        'Maintain clear portfolio oversight, standardize device policy governance, and coordinate recovery workflows responsibly.',
      responsibilities: [
        'Configure uniform repayment grace windows and reminder cadence across partner stores',
        'Monitor portfolio installment status and overdue aging without spreadsheet delays',
        'Review logged policy actions for internal governance and audit readiness',
      ],
      route: '/solutions/nbfc-lenders',
    },
    {
      id: 'customer',
      label: 'Customers',
      shortRole: 'Financed Buyers',
      color: 'navy',
      summary:
        'Receive timely installment reminders, clear payment instructions, and immediate restoration of access once verified.',
      responsibilities: [
        'View upcoming due dates and authorized financing disclosures on the device',
        'Receive proactive reminders before installments fall past due',
        'Regain full device usability promptly after payment verification',
      ],
      route: '/how-it-works',
    },
  ],
};

export const TIMELINE_STAGES = {
  eyebrow: 'Workflow Architecture',
  heading: 'From the First Sale to the Final Installment',
  subheading:
    'A disciplined five-stage lifecycle that keeps distributors, retailers, lenders, and borrowers aligned at every step.',
  stages: [
    {
      step: '01',
      title: 'Configure your partner network',
      description:
        'Establish distributor territories, retail store profiles, and authorized operator roles inside one structured workspace.',
      detail: 'Role permissions define who can issue keys, enroll devices, and authorize policy updates.',
    },
    {
      step: '02',
      title: 'Assign device activation credentials',
      description:
        'Distribute digital activation keys across partner accounts with full visibility into remaining key balances and transfers.',
      detail: 'Every key allocation is logged with sender, recipient, and timestamp.',
    },
    {
      step: '03',
      title: 'Register an eligible financed smartphone',
      description:
        'At the point of sale, enroll the consented device, bind its IMEI record, and save the agreed installment calendar.',
      detail: 'Clear customer disclosure ensures buyers understand payment dates and device terms.',
    },
    {
      step: '04',
      title: 'Monitor installments and communicate payment status',
      description:
        'Automated EMI payment reminder software notifies buyers ahead of due dates while giving teams live overdue tracking.',
      detail: 'Authorized device restrictions apply only according to pre-agreed policy rules.',
    },
    {
      step: '05',
      title: 'Verify payment and update device access according to the agreed policy',
      description:
        'Once an installment settles and is verified, restore device access immediately and advance the schedule—or release controls after the final EMI.',
      detail: 'Complete lifecycle closure cleanly removes financing management when the plan completes.',
    },
  ],
};

export const SOLUTIONS_PREVIEW = {
  eyebrow: 'Role-Specific Solutions',
  heading: 'Purpose-Built for the Way Your Business Operates',
  subheading:
    'Distinct operational workflows designed for distribution networks, retail storefronts, and lending institutions.',
  items: [
    {
      id: 'distributors',
      role: 'For Distributors',
      title: 'Distributor Operations Hub',
      challenge:
        'Manual spreadsheets, unverified key requests, and fragmented visibility across dozens of retail counters slow down regional growth.',
      capabilities: [
        'Bulk digital activation key allocation and recall',
        'Instant retailer onboarding and territory mapping',
        'Live key balance and store activation summaries',
      ],
      benefit: 'Keep every retail partner supplied and accountable from one central console.',
      ctaLabel: 'Explore Distributor Solutions',
      path: '/solutions/distributors',
      accent: 'navy',
    },
    {
      id: 'retailers',
      role: 'For Retailers',
      title: 'Retailer Checkout & EMI Desk',
      challenge:
        'Chasing overdue installments manually consumes store hours and creates awkward, inconsistent customer follow-ups.',
      capabilities: [
        'Guided smartphone registration at the sales counter',
        'Automated EMI reminders and clear payment schedules',
        'Authorized lock and unlock actions with full audit logs',
      ],
      benefit: 'Reduce manual follow-up effort and spend more time serving customers on the shop floor.',
      ctaLabel: 'Explore Retailer Solutions',
      path: '/solutions/retailers',
      accent: 'lime',
    },
    {
      id: 'lenders',
      role: 'For NBFCs & Lenders',
      title: 'Lending & Portfolio Oversight',
      challenge:
        'Disconnected retail channels make it difficult to enforce uniform repayment policies or inspect portfolio health quickly.',
      capabilities: [
        'Standardized policy rules across dealer networks',
        'Real-time portfolio repayment and overdue aging views',
        'Transparent borrower notifications and documented workflows',
      ],
      benefit: 'Strengthen operational discipline across financed smartphone portfolios.',
      ctaLabel: 'Explore Lending Solutions',
      path: '/solutions/nbfc-lenders',
      accent: 'sky',
    },
  ],
};

export const WORKSPACE_SCREENS = {
  eyebrow: 'Product Experience',
  heading: 'Your Financing Operations, Organized in One Workspace',
  subheading:
    'Preview how web console modules and mobile workflows work together. Screens below represent illustrative product interfaces.',
  tabs: [
    {
      id: 'device-overview',
      label: 'Device Overview',
      title: 'Active Device Registry & Policy Status',
      description:
        'Inspect enrolled smartphone IMEIs, activation dates, assigned retail stores, and current policy status in real time.',
      metrics: [
        { label: 'View Scope', value: 'IMEI & Store Level' },
        { label: 'Policy Sync', value: 'Live Status Check' },
        { label: 'Access State', value: 'Active / Restricted / Released' },
      ],
      rows: [
        { col1: 'Device Profile A • Store North', col2: 'EMI 04 / 09', col3: 'Active', tone: 'lime' },
        { col1: 'Device Profile B • Store Central', col2: 'EMI 02 / 06', col3: 'Reminder Sent', tone: 'sky' },
        { col1: 'Device Profile C • Store East', col2: 'EMI 05 / 12', col3: 'Policy Restricted', tone: 'amber' },
      ],
    },
    {
      id: 'installment-records',
      label: 'Customer Installments',
      title: 'Structured Customer Installment Ledger',
      description:
        'Track agreed repayment calendars, upcoming due dates, and grace period windows per financed customer profile.',
      metrics: [
        { label: 'Schedule Format', value: 'Monthly / Bi-Weekly' },
        { label: 'Reminders', value: 'Automated Pre-Due' },
        { label: 'Ledger History', value: 'Immutable Timestamps' },
      ],
      rows: [
        { col1: 'Schedule #SS-2041 • 09-Month Plan', col2: 'Next Due: Cycle 05', col3: 'Current', tone: 'lime' },
        { col1: 'Schedule #SS-2042 • 06-Month Plan', col2: 'Due Window Open', col3: 'Pending Sync', tone: 'sky' },
        { col1: 'Schedule #SS-2043 • 12-Month Plan', col2: 'Grace Elapsed', col3: 'Follow-Up', tone: 'amber' },
      ],
    },
    {
      id: 'key-balance',
      label: 'Digital Key Balance',
      title: 'Key Inventory & Partner Transfers',
      description:
        'Monitor available activation keys, allocate stock to retailers, and audit every transfer across your hierarchy.',
      metrics: [
        { label: 'Allocation Speed', value: 'Instant Partner Credit' },
        { label: 'Audit Log', value: 'Transfer & Consumption' },
        { label: 'Low-Balance Alert', value: 'Configurable Threshold' },
      ],
      rows: [
        { col1: 'Regional Distributor Pool', col2: 'Key Allocation Ready', col3: 'Balanced', tone: 'navy' },
        { col1: 'Retail Partner Transfer • Batch #18', col2: 'Assigned to Store', col3: 'Confirmed', tone: 'lime' },
        { col1: 'Activation Consumption Log', col2: 'Bound to IMEI', col3: 'Recorded', tone: 'sky' },
      ],
    },
    {
      id: 'payment-history',
      label: 'Payment History',
      title: 'Verified Settlement & Receipt Trail',
      description:
        'Record installment settlements with reference IDs and operator verification so access updates stay accurate.',
      metrics: [
        { label: 'Verification', value: 'Reference + Operator ID' },
        { label: 'Receipt Sync', value: 'Auto-Unlocks Policy' },
        { label: 'Export Ready', value: 'CSV / Operational Summary' },
      ],
      rows: [
        { col1: 'Ref #TXN-8841 • Installment #03', col2: 'Verified by Desk', col3: 'Cleared', tone: 'lime' },
        { col1: 'Ref #TXN-8842 • Installment #04', col2: 'Awaiting Confirmation', col3: 'In Review', tone: 'sky' },
        { col1: 'Ref #TXN-8843 • Final EMI', col2: 'Plan Completed', col3: 'Released', tone: 'navy' },
      ],
    },
    {
      id: 'partner-management',
      label: 'Partner Management',
      title: 'Distributor & Retailer Hierarchy',
      description:
        'Approve retail counters, manage staff permissions, and monitor territory coverage without losing oversight.',
      metrics: [
        { label: 'Hierarchy Tiers', value: 'Lender → Distributor → Store' },
        { label: 'Access Control', value: 'Scoped Permissions' },
        { label: 'Onboarding', value: 'Guided Verification' },
      ],
      rows: [
        { col1: 'Metro Mobile Hub • Tier-2 Retailer', col2: 'Active Storefront', col3: 'Verified', tone: 'lime' },
        { col1: 'Apex Distribution • Regional Partner', col2: 'Multi-Store Network', col3: 'Enabled', tone: 'navy' },
        { col1: 'City Telecom Point • New Request', col2: 'Onboarding Review', col3: 'Pending', tone: 'sky' },
      ],
    },
    {
      id: 'recovery-workflow',
      label: 'Recovery Workflow',
      title: 'Policy-Governed EMI Recovery Software',
      description:
        'Coordinate escalated overdue steps transparently—from polite notifications to authorized device restrictions and settlement release.',
      metrics: [
        { label: 'Escalation Rules', value: 'Policy-Driven Stages' },
        { label: 'Customer Notice', value: 'Clear Support Info' },
        { label: 'Unlock Trigger', value: 'Verified Payment' },
      ],
      rows: [
        { col1: 'Stage 1 • Pre-Due Notification', col2: 'Automated Prompt', col3: 'Delivered', tone: 'sky' },
        { col2: 'Authorized Restriction', col1: 'Stage 2 • Grace Window Closed', col3: 'Active Policy', tone: 'amber' },
        { col1: 'Stage 3 • Payment Confirmed', col2: 'Instant Access Restore', col3: 'Unlocked', tone: 'lime' },
      ],
    },
    {
      id: 'business-insights',
      label: 'Business Insights',
      title: 'Operational Analytics & Reporting',
      description:
        'Spot collection bottlenecks, compare store activation patterns, and keep leadership informed with clean dashboards.',
      metrics: [
        { label: 'Portfolio Health', value: 'Current vs. Overdue Aging' },
        { label: 'Store Activity', value: 'Daily Enrollments' },
        { label: 'Reporting Cadence', value: 'On-Demand & Scheduled' },
      ],
      rows: [
        { col1: 'Collection Aging Summary', col2: '0–7 / 8–30 Days View', col3: 'Updated', tone: 'navy' },
        { col1: 'Key Utilization Trend', col2: 'Regional Breakdown', col3: 'Synced', tone: 'sky' },
        { col1: 'Completed Plans Archive', col2: 'Full Lifecycle Audit', col3: 'Exportable', tone: 'lime' },
      ],
    },
  ],
};

export const SECURITY_CONTROLS = {
  eyebrow: 'Governance & Trust',
  heading: 'Responsible Device Management Starts with the Right Controls',
  subheading:
    'Financing technology works best when merchants, lenders, and smartphone buyers all operate with clear rules and accountability.',
  items: [
    {
      title: 'Role-Based Access Control',
      status: 'Supported Core Capability',
      description:
        'Every team member—distributor admin, store executive, or lender analyst—only sees and triggers actions permitted for their assigned role.',
      icon: 'UserCheck',
    },
    {
      title: 'Customer Disclosure & Transparency',
      status: 'Supported Core Capability',
      description:
        'Customers are informed during onboarding about installment terms, due-date reminders, and how authorized device policies operate.',
      icon: 'FileCheck2',
    },
    {
      title: 'Authorized Lock & Unlock Actions',
      status: 'Supported Core Capability',
      description:
        'Device restrictions are strictly governed by the agreed financing schedule and lifted automatically once payment verification completes.',
      icon: 'LockKeyhole',
    },
    {
      title: 'Activity & Verification Audit Logs',
      status: 'Supported Core Capability',
      description:
        'Every key transfer, policy state change, and payment confirmation generates a timestamped operational log entry.',
      icon: 'ClipboardList',
    },
    {
      title: 'Responsible Data Handling',
      status: 'Supported Core Capability',
      description:
        'Collects only operational device and installment identifiers required to administer the financing agreement—never unnecessary personal content.',
      icon: 'DatabaseZap',
    },
    {
      title: 'Automated Payment Gateway Webhooks',
      status: 'Configurable / Proposed Integration',
      description:
        'Direct settlement webhook integrations with lending partner payment gateways are scoped and configured per partner deployment.',
      icon: 'PlugZap',
    },
  ],
};

export const HOME_FAQS = [
  {
    question: `How does ${BRAND_NAME} register a financed smartphone?`,
    answer: `During point-of-sale onboarding, an authorized retailer uses a digital activation key to enroll the consented device, record its IMEI identifier, and link the customer's agreed installment schedule inside the ${BRAND_NAME} console.`,
  },
  {
    question: 'What are digital activation keys and how are they managed?',
    answer:
      'Digital activation keys are software credentials allocated to distributors and retailers to enroll eligible financed devices. Distributors can assign, monitor, and audit key balances across their retail network in real time.',
  },
  {
    question: 'Are customers notified before any device restriction occurs?',
    answer:
      'Yes. Automated payment reminders notify buyers ahead of scheduled due dates and during any configured grace period, helping prevent missed payments caused by simple oversight.',
  },
  {
    question: 'How quickly is device access restored after a customer pays?',
    answer:
      'Once the installment settlement is verified in the platform by an authorized team member or connected payment workflow, the unlock policy updates the device promptly and restores normal usability.',
  },
  {
    question: 'What happens when the customer completes the final installment?',
    answer:
      'After the final installment is confirmed, the retailer or finance partner marks the financing plan complete and releases device management controls cleanly.',
  },
  {
    question: 'How can distributors, retailers, or NBFCs onboard with the platform?',
    answer:
      'Use our Become a Partner or Contact Us form to share your business profile and estimated monthly device volume. Our onboarding team will arrange a live product demonstration and workspace setup.',
  },
];
