/**
 * Single source of truth for Desert Air HVAC (Phoenix, AZ) demo prototype.
 * All metrics, counts, and dollar totals are derived directly from these records.
 */

export const COMPANY = {
  name: 'Desert Air HVAC',
  location: 'Phoenix, AZ',
  sampleLabel: 'Sample data',
  samplePeriod: '30-Day Sample Month',
};

export const LEAKAGE_CATEGORIES = {
  UNCONTACTED: 'uncontacted_lead',
  STALE_ESTIMATE: 'stale_estimate',
  UNREBOOKED_NOSHOW: 'unrebooked_noshow',
};

export const LEAKAGE_CATEGORY_LABELS = {
  [LEAKAGE_CATEGORIES.UNCONTACTED]: 'Uncontacted leads',
  [LEAKAGE_CATEGORIES.STALE_ESTIMATE]: 'Estimates with no follow-up',
  [LEAKAGE_CATEGORIES.UNREBOOKED_NOSHOW]: 'No-shows not rebooked',
};

export const PIPELINE_STAGES = [
  { key: 'new', label: 'New' },
  { key: 'contacted', label: 'Contacted' },
  { key: 'booked', label: 'Booked' },
  { key: 'estimate_sent', label: 'Estimate Sent' },
  { key: 'won', label: 'Won' },
  { key: 'lost', label: 'Lost' },
];

/**
 * Underlying customer lead & job records for the sample month.
 * Every summary number in the app reconciles with this array and `ESTIMATES`.
 */
export const LEADS = [
  {
    id: 'LD-101',
    customerName: 'Marcus Vance',
    phone: '(602) 555-0142',
    neighborhood: 'Arcadia',
    jobCategory: 'AC Replacement',
    serviceType: '3.5-Ton AC Replacement',
    source: 'Google Search',
    createdAt: '2026-09-02',
    firstResponseMinutes: 1,
    status: 'won',
    pipelineStage: 'won',
    estimatedValue: 6400,
    daysSinceLastFollowUp: 0,
    leakageCategory: null,
    notes: 'Missed call got instant text-back; approved $6,400 estimate after 7-day follow-up.',
  },
  {
    id: 'LD-102',
    customerName: 'Patricia Morales',
    phone: '(480) 555-0198',
    neighborhood: 'Scottsdale',
    jobCategory: 'Heat Pump Install',
    serviceType: '4-Ton Heat Pump Install',
    source: 'Website Form',
    createdAt: '2026-09-04',
    firstResponseMinutes: null,
    status: 'uncontacted',
    pipelineStage: 'new',
    estimatedValue: 9600,
    daysSinceLastFollowUp: 9,
    leakageCategory: LEAKAGE_CATEGORIES.UNCONTACTED,
    notes: 'Submitted evening web form; never called back.',
  },
  {
    id: 'LD-103',
    customerName: 'David Kowalski',
    phone: '(623) 555-0117',
    neighborhood: 'Glendale',
    jobCategory: 'Ductwork',
    serviceType: 'Ductwork & Airflow Overhaul',
    source: 'Referral',
    createdAt: '2026-09-05',
    firstResponseMinutes: 38,
    status: 'estimate_open',
    pipelineStage: 'estimate_sent',
    estimatedValue: 5200,
    daysSinceLastFollowUp: 14,
    leakageCategory: LEAKAGE_CATEGORIES.STALE_ESTIMATE,
    notes: 'Quote delivered after inspection; no 7-day check-in.',
  },
  {
    id: 'LD-104',
    customerName: 'Angela Chen',
    phone: '(602) 555-0164',
    neighborhood: 'Biltmore',
    jobCategory: 'Mini-Split Install',
    serviceType: 'Dual-Zone Mini-Split',
    source: 'Google LSA',
    createdAt: '2026-09-07',
    firstResponseMinutes: 195,
    status: 'no_show_unrebooked',
    pipelineStage: 'contacted',
    estimatedValue: 6100,
    daysSinceLastFollowUp: 8,
    leakageCategory: LEAKAGE_CATEGORIES.UNREBOOKED_NOSHOW,
    notes: 'Customer missed Tuesday window; no reschedule link sent.',
  },
  {
    id: 'LD-105',
    customerName: 'Robert Delgado',
    phone: '(480) 555-0123',
    neighborhood: 'Tempe',
    jobCategory: 'Repair',
    serviceType: 'Compressor & Coil Repair',
    source: 'Missed Call',
    createdAt: '2026-09-09',
    firstResponseMinutes: null,
    status: 'uncontacted',
    pipelineStage: 'new',
    estimatedValue: 2850,
    daysSinceLastFollowUp: 6,
    leakageCategory: LEAKAGE_CATEGORIES.UNCONTACTED,
    notes: 'Voicemail left after hours; no text-back sent.',
  },
  {
    id: 'LD-106',
    customerName: 'Sandra Nguyen',
    phone: '(602) 555-0181',
    neighborhood: 'Paradise Valley',
    jobCategory: 'AC Replacement',
    serviceType: '5-Ton Variable-Speed System',
    source: 'Google Search',
    createdAt: '2026-09-10',
    firstResponseMinutes: 22,
    status: 'estimate_open',
    pipelineStage: 'estimate_sent',
    estimatedValue: 11200,
    daysSinceLastFollowUp: 10,
    leakageCategory: LEAKAGE_CATEGORIES.STALE_ESTIMATE,
    notes: 'Requested financing options; estimate sits unfollowed.',
  },
  {
    id: 'LD-107',
    customerName: 'Trevor Jenkins',
    phone: '(480) 555-0155',
    neighborhood: 'Chandler',
    jobCategory: 'Repair',
    serviceType: 'AC Tune-Up & Capacitor',
    source: 'Website Form',
    createdAt: '2026-09-11',
    firstResponseMinutes: 160,
    status: 'no_show_unrebooked',
    pipelineStage: 'contacted',
    estimatedValue: 950,
    daysSinceLastFollowUp: 7,
    leakageCategory: LEAKAGE_CATEGORIES.UNREBOOKED_NOSHOW,
    notes: 'Not home for morning dispatch; never rebooked.',
  },
  {
    id: 'LD-108',
    customerName: 'Linda Ramirez',
    phone: '(623) 555-0139',
    neighborhood: 'Peoria',
    jobCategory: 'Repair',
    serviceType: 'Evaporator Coil Replacement',
    source: 'Google LSA',
    createdAt: '2026-09-12',
    firstResponseMinutes: null,
    status: 'uncontacted',
    pipelineStage: 'new',
    estimatedValue: 3400,
    daysSinceLastFollowUp: 5,
    leakageCategory: LEAKAGE_CATEGORIES.UNCONTACTED,
    notes: 'Online booking inquiry with no outbound response.',
  },
  {
    id: 'LD-109',
    customerName: 'Kenneth Brooks',
    phone: '(602) 555-0170',
    neighborhood: 'Ahwatukee',
    jobCategory: 'AC Replacement',
    serviceType: '3-Ton Package Unit',
    source: 'Referral',
    createdAt: '2026-09-14',
    firstResponseMinutes: 45,
    status: 'no_show_unrebooked',
    pipelineStage: 'contacted',
    estimatedValue: 4800,
    daysSinceLastFollowUp: 9,
    leakageCategory: LEAKAGE_CATEGORIES.UNREBOOKED_NOSHOW,
    notes: 'Reschedule requested by text; office never confirmed.',
  },
  {
    id: 'LD-110',
    customerName: 'Diane Foster',
    phone: '(480) 555-0109',
    neighborhood: 'Mesa',
    jobCategory: 'Repair',
    serviceType: 'Blower Motor Replacement',
    source: 'Phone Call',
    createdAt: '2026-09-15',
    firstResponseMinutes: 12,
    status: 'won',
    pipelineStage: 'won',
    estimatedValue: 1650,
    daysSinceLastFollowUp: 0,
    leakageCategory: null,
    notes: 'Booked same day and completed.',
  },
  {
    id: 'LD-111',
    customerName: 'Carlos Mendez',
    phone: '(602) 555-0148',
    neighborhood: 'North Phoenix',
    jobCategory: 'AC Replacement',
    serviceType: '4-Ton AC Replacement',
    source: 'Google Search',
    createdAt: '2026-09-16',
    firstResponseMinutes: 18,
    status: 'won',
    pipelineStage: 'won',
    estimatedValue: 8900,
    daysSinceLastFollowUp: 0,
    leakageCategory: null,
    notes: 'Approved estimate within 48 hours.',
  },
  {
    id: 'LD-112',
    customerName: 'Hannah Abbott',
    phone: '(480) 555-0186',
    neighborhood: 'Gilbert',
    jobCategory: 'Controls & Zoning',
    serviceType: 'Smart Thermostat & Zoning',
    source: 'Website Form',
    createdAt: '2026-09-18',
    firstResponseMinutes: 25,
    status: 'booked',
    pipelineStage: 'booked',
    estimatedValue: 2200,
    daysSinceLastFollowUp: 1,
    leakageCategory: null,
    notes: 'Diagnostic scheduled for this week.',
  },
  {
    id: 'LD-113',
    customerName: 'Gregory Shaw',
    phone: '(623) 555-0192',
    neighborhood: 'Surprise',
    jobCategory: 'AC Replacement',
    serviceType: '2.5-Ton Condenser Swap',
    source: 'Google LSA',
    createdAt: '2026-09-19',
    firstResponseMinutes: 130,
    status: 'lost',
    pipelineStage: 'lost',
    estimatedValue: 5400,
    daysSinceLastFollowUp: 12,
    leakageCategory: null,
    notes: 'Went with another contractor who called back first.',
  },
  {
    id: 'LD-114',
    customerName: 'Evelyn Price',
    phone: '(602) 555-0114',
    neighborhood: 'Desert Ridge',
    jobCategory: 'Maintenance',
    serviceType: 'Annual Maintenance Plan',
    source: 'Referral',
    createdAt: '2026-09-21',
    firstResponseMinutes: 9,
    status: 'won',
    pipelineStage: 'won',
    estimatedValue: 480,
    daysSinceLastFollowUp: 0,
    leakageCategory: null,
    notes: 'Signed annual 2-visit agreement.',
  },
  {
    id: 'LD-115',
    customerName: 'Nathaniel Cole',
    phone: '(480) 555-0131',
    neighborhood: 'Scottsdale',
    jobCategory: 'Maintenance',
    serviceType: '3-Ton Heat Pump Tune-Up',
    source: 'Phone Call',
    createdAt: '2026-09-22',
    firstResponseMinutes: 15,
    status: 'won',
    pipelineStage: 'won',
    estimatedValue: 620,
    daysSinceLastFollowUp: 0,
    leakageCategory: null,
    notes: 'Completed; 5-star review left.',
  },
  {
    id: 'LD-116',
    customerName: 'Valerie Ortiz',
    phone: '(602) 555-0177',
    neighborhood: 'Midtown Phoenix',
    jobCategory: 'Ductwork',
    serviceType: 'Duct Sealing & Insulation',
    source: 'Website Form',
    createdAt: '2026-09-24',
    firstResponseMinutes: 20,
    status: 'estimate_open',
    pipelineStage: 'estimate_sent',
    estimatedValue: 3100,
    daysSinceLastFollowUp: 3,
    leakageCategory: null,
    notes: 'Estimate sent 3 days ago; active follow-up in progress.',
  },
];

/**
 * Estimates issued during the sample month. Every estimate references a valid leadId.
 */
export const ESTIMATES = [
  {
    id: 'EST-201',
    leadId: 'LD-101',
    customerName: 'Marcus Vance',
    serviceType: '3.5-Ton AC Replacement',
    amount: 6400,
    sentDate: '2026-09-05',
    daysSinceLastFollowUp: 0,
    status: 'won',
  },
  {
    id: 'EST-202',
    leadId: 'LD-103',
    customerName: 'David Kowalski',
    serviceType: 'Ductwork & Airflow Overhaul',
    amount: 5200,
    sentDate: '2026-09-07',
    daysSinceLastFollowUp: 14,
    status: 'open_stale',
  },
  {
    id: 'EST-203',
    leadId: 'LD-106',
    customerName: 'Sandra Nguyen',
    serviceType: '5-Ton Variable-Speed System',
    amount: 11200,
    sentDate: '2026-09-12',
    daysSinceLastFollowUp: 10,
    status: 'open_stale',
  },
  {
    id: 'EST-204',
    leadId: 'LD-110',
    customerName: 'Diane Foster',
    serviceType: 'Blower Motor Replacement',
    amount: 1650,
    sentDate: '2026-09-15',
    daysSinceLastFollowUp: 0,
    status: 'won',
  },
  {
    id: 'EST-205',
    leadId: 'LD-111',
    customerName: 'Carlos Mendez',
    serviceType: '4-Ton AC Replacement',
    amount: 8900,
    sentDate: '2026-09-17',
    daysSinceLastFollowUp: 0,
    status: 'won',
  },
  {
    id: 'EST-206',
    leadId: 'LD-113',
    customerName: 'Gregory Shaw',
    serviceType: '2.5-Ton Condenser Swap',
    amount: 5400,
    sentDate: '2026-09-20',
    daysSinceLastFollowUp: 12,
    status: 'lost',
  },
  {
    id: 'EST-207',
    leadId: 'LD-116',
    customerName: 'Valerie Ortiz',
    serviceType: 'Duct Sealing & Insulation',
    amount: 3100,
    sentDate: '2026-09-25',
    daysSinceLastFollowUp: 3,
    status: 'open_active',
  },
];

/**
 * Featured customer timeline & scripted SMS replay for Screen 3.
 */
export const FEATURED_CUSTOMER_ID = 'LD-101';

export const FEATURED_TIMELINE = [
  {
    step: 1,
    time: 'Day 1 · 6:42 PM',
    channel: 'Missed Call',
    title: 'After-hours inquiry missed',
    detail: 'Marcus Vance called about a 3.5-ton AC replacement in Arcadia.',
  },
  {
    step: 2,
    time: 'Day 1 · 6:43 PM',
    channel: 'Auto-SMS',
    title: 'Instant text-back sent',
    detail: 'Automated text acknowledged the call and offered next-day morning slots.',
  },
  {
    step: 3,
    time: 'Day 2 · 9:15 AM',
    channel: 'Booking',
    title: 'On-site estimate booked',
    detail: 'Customer confirmed 10:00 AM diagnostic visit.',
  },
  {
    step: 4,
    time: 'Day 4 · 2:00 PM',
    channel: 'Estimate',
    title: '$6,400 estimate delivered',
    detail: 'Proposal sent via email and SMS.',
  },
  {
    step: 5,
    time: 'Day 11 · 10:00 AM',
    channel: 'Follow-up',
    title: 'Automated check-in triggered',
    detail: 'Follow-up text sent after 7+ days with no response.',
  },
  {
    step: 6,
    time: 'Day 12 · 4:15 PM',
    channel: 'Won',
    title: 'Estimate approved ($6,400)',
    detail: 'Marcus approved the 3.5-ton replacement quote after the automated check-in.',
  },
];

export const PHONE_SMS_SCRIPT = [
  {
    id: 'msg-1',
    sender: 'system',
    time: '6:43 PM',
    text: 'Hi Marcus, sorry we missed your call at Desert Air HVAC. How can we help with your cooling system today?',
  },
  {
    id: 'msg-2',
    sender: 'customer',
    time: '6:45 PM',
    text: 'My 3.5-ton unit in Arcadia is blowing warm air. Looking for a replacement quote.',
  },
  {
    id: 'msg-3',
    sender: 'system',
    time: '6:46 PM',
    text: 'We can have a senior tech out tomorrow at 10:00 AM or 1:30 PM. Which works better?',
  },
  {
    id: 'msg-4',
    sender: 'customer',
    time: '6:48 PM',
    text: '10:00 AM works. Thanks for the fast reply.',
  },
];

export const CUSTOMER_SCENARIOS = [
  {
    id: 'LD-101',
    label: 'Missed call text-back',
    summary: 'After-hours missed call converted into a $6,400 won replacement.',
    steps: FEATURED_TIMELINE,
    messages: PHONE_SMS_SCRIPT,
  },
  {
    id: 'LD-102',
    label: 'After-hours web form',
    summary: 'Evening heat pump inquiry acknowledged within 1 minute.',
    steps: [
      {
        step: 1,
        time: 'Day 1 · 8:14 PM',
        channel: 'Web Form',
        title: 'Evening web inquiry received',
        detail: 'Patricia Morales submitted a 4-ton heat pump request in Scottsdale.',
      },
      {
        step: 2,
        time: 'Day 1 · 8:15 PM',
        channel: 'Auto-SMS',
        title: 'Instant confirmation text sent',
        detail: 'Automated reply confirmed receipt and shared next-day morning windows.',
      },
      {
        step: 3,
        time: 'Day 1 · 8:19 PM',
        channel: 'Booking',
        title: 'Customer picked 9:00 AM slot',
        detail: 'Booked on-site load check without waiting for office hours.',
      },
      {
        step: 4,
        time: 'Day 2 · 8:00 AM',
        channel: 'Reminder',
        title: 'Morning dispatch reminder sent',
        detail: 'Confirmed technician arrival window 1 hour ahead.',
      },
    ],
    messages: [
      {
        id: 'pm-1',
        sender: 'system',
        time: '8:15 PM',
        text: 'Hi Patricia, thanks for contacting Desert Air HVAC about a 4-ton heat pump in Scottsdale. Would 9:00 AM or 1:00 PM tomorrow work for a free estimate?',
      },
      {
        id: 'pm-2',
        sender: 'customer',
        time: '8:18 PM',
        text: '9:00 AM tomorrow works great. Do you need access to the attic?',
      },
      {
        id: 'pm-3',
        sender: 'system',
        time: '8:19 PM',
        text: 'Yes, brief attic access helps us size the air handler. You are confirmed for 9:00 AM.',
      },
      {
        id: 'pm-4',
        sender: 'system',
        time: '8:00 AM',
        text: 'Reminder: Your Desert Air HVAC tech is on track for 9:00 AM today.',
      },
    ],
  },
  {
    id: 'LD-104',
    label: 'No-show reschedule',
    summary: 'Missed Tuesday dispatch window rebooked via automated text.',
    steps: [
      {
        step: 1,
        time: 'Day 1 · 10:15 AM',
        channel: 'No-Show',
        title: 'Missed Tuesday dispatch window',
        detail: 'Angela Chen was unavailable when the tech arrived in Biltmore.',
      },
      {
        step: 2,
        time: 'Day 1 · 10:20 AM',
        channel: 'Auto-SMS',
        title: 'Same-day reschedule text sent',
        detail: 'Friendly check-in offered two open slots later in the week.',
      },
      {
        step: 3,
        time: 'Day 1 · 11:05 AM',
        channel: 'Booking',
        title: 'Thursday afternoon confirmed',
        detail: 'Customer replied to lock in Thursday 2:00 PM for the dual-zone mini-split quote.',
      },
      {
        step: 4,
        time: 'Day 3 · 1:00 PM',
        channel: 'Reminder',
        title: 'On-the-way text sent',
        detail: 'Confirmed homeowner was ready 1 hour before arrival.',
      },
    ],
    messages: [
      {
        id: 'ac-1',
        sender: 'system',
        time: '10:20 AM',
        text: 'Hi Angela, we missed you at your 10:00 AM window in Biltmore. Want us to hold Thursday at 2:00 PM or Friday at 9:30 AM instead?',
      },
      {
        id: 'ac-2',
        sender: 'customer',
        time: '11:02 AM',
        text: 'Sorry about that! Thursday at 2:00 PM works.',
      },
      {
        id: 'ac-3',
        sender: 'system',
        time: '11:05 AM',
        text: 'All set for Thursday at 2:00 PM for your dual-zone mini-split estimate.',
      },
      {
        id: 'ac-4',
        sender: 'system',
        time: '1:00 PM',
        text: 'Quick reminder: Desert Air HVAC will be at your Biltmore home around 2:00 PM today.',
      },
    ],
  },
];

/**
 * Pure selector functions — all UI numbers are computed here from LEADS & ESTIMATES.
 */
export function getLeakageRecords() {
  return LEADS.filter((lead) => lead.leakageCategory !== null);
}

export function getLeakageSummary() {
  const leaking = getLeakageRecords();

  const categories = [
    LEAKAGE_CATEGORIES.UNCONTACTED,
    LEAKAGE_CATEGORIES.STALE_ESTIMATE,
    LEAKAGE_CATEGORIES.UNREBOOKED_NOSHOW,
  ].map((key) => {
    const items = leaking.filter((item) => item.leakageCategory === key);
    const amount = items.reduce((sum, item) => sum + item.estimatedValue, 0);
    return {
      key,
      label: LEAKAGE_CATEGORY_LABELS[key],
      count: items.length,
      amount,
    };
  });

  const totalRevenueAtRisk = categories.reduce((sum, cat) => sum + cat.amount, 0);
  const totalLeakingCount = categories.reduce((sum, cat) => sum + cat.count, 0);

  return {
    totalRevenueAtRisk,
    totalLeakingCount,
    categories: categories.map((cat) => ({
      ...cat,
      sharePercent:
        totalRevenueAtRisk > 0
          ? Math.round((cat.amount / totalRevenueAtRisk) * 100)
          : 0,
    })),
  };
}

export function getTopNeglectedOpportunities(limit = 5, category = 'all') {
  const records =
    category === 'all'
      ? getLeakageRecords()
      : getLeakageRecords().filter((item) => item.leakageCategory === category);
  return [...records]
    .sort((a, b) => b.estimatedValue - a.estimatedValue)
    .slice(0, limit);
}

export function getLeadSourcesList() {
  return [...new Set(LEADS.map((lead) => lead.source))].sort();
}

export function getOverallMetrics() {
  const totalLeads = LEADS.length;
  const contactedLeads = LEADS.filter((l) => l.firstResponseMinutes !== null);
  const avgResponseMinutes =
    contactedLeads.length > 0
      ? Math.round(
          contactedLeads.reduce((sum, l) => sum + l.firstResponseMinutes, 0) /
            contactedLeads.length
        )
      : 0;

  const wonRevenue = LEADS.filter((l) => l.status === 'won').reduce(
    (sum, l) => sum + l.estimatedValue,
    0
  );

  return {
    totalLeads,
    uncontactedCount: LEADS.filter((l) => l.status === 'uncontacted').length,
    avgResponseMinutes,
    wonRevenue,
    estimatesCount: ESTIMATES.length,
  };
}

export function getPipelineColumns({ followUp = 'all', source = 'all' } = {}) {
  return PIPELINE_STAGES.map((stage) => {
    const items = LEADS.filter((lead) => {
      if (lead.pipelineStage !== stage.key) return false;
      const needsFollowUp = lead.leakageCategory !== null;
      if (followUp === 'needs_follow_up' && !needsFollowUp) return false;
      if (followUp === 'followed_up' && needsFollowUp) return false;
      if (source !== 'all' && lead.source !== source) return false;
      return true;
    }).map((lead) => ({
      ...lead,
      needsFollowUp: lead.leakageCategory !== null,
    }));
    const totalValue = items.reduce((sum, item) => sum + item.estimatedValue, 0);
    return {
      ...stage,
      count: items.length,
      totalValue,
      items,
    };
  });
}

export function getLeadsByOutcome(outcome) {
  const filtered = LEADS.filter((lead) => {
    if (outcome === 'won') return lead.status === 'won';
    if (outcome === 'lost') return lead.status === 'lost';
    return lead.status !== 'won' && lead.status !== 'lost';
  });
  return [...filtered].sort((a, b) => b.estimatedValue - a.estimatedValue);
}

export const REPORT_WEEK_BUCKETS = [
  { label: 'Sep 1–7', start: '2026-09-01', end: '2026-09-07' },
  { label: 'Sep 8–14', start: '2026-09-08', end: '2026-09-14' },
  { label: 'Sep 15–21', start: '2026-09-15', end: '2026-09-21' },
  { label: 'Sep 22–30', start: '2026-09-22', end: '2026-09-30' },
];

export function getLeadsByWeek(weekLabel) {
  const bucket = REPORT_WEEK_BUCKETS.find((b) => b.label === weekLabel);
  if (!bucket) return [];
  return LEADS.filter(
    (l) => l.createdAt >= bucket.start && l.createdAt <= bucket.end
  );
}

export function getMonthlyReportData() {
  const totalLeads = LEADS.length;
  const contacted = LEADS.filter((l) => l.firstResponseMinutes !== null);
  const avgResponseMinutes =
    contacted.length > 0
      ? Math.round(
          contacted.reduce((sum, l) => sum + l.firstResponseMinutes, 0) /
            contacted.length
        )
      : 0;

  const bookedAppointments = LEADS.filter((l) => l.status !== 'uncontacted');
  const bookingRate =
    totalLeads > 0
      ? Math.round((bookedAppointments.length / totalLeads) * 100)
      : 0;

  const noShows = LEADS.filter((l) => l.status === 'no_show_unrebooked');
  const noShowRate =
    bookedAppointments.length > 0
      ? Math.round((noShows.length / bookedAppointments.length) * 100)
      : 0;

  const totalEstimates = ESTIMATES.length;
  const followedUpEstimates = ESTIMATES.filter(
    (e) => e.status !== 'open_stale'
  );
  const estimatesFollowedUpRate =
    totalEstimates > 0
      ? Math.round((followedUpEstimates.length / totalEstimates) * 100)
      : 0;

  const wonLeads = LEADS.filter((l) => l.status === 'won');
  const lostLeads = LEADS.filter((l) => l.status === 'lost');
  const openLeads = LEADS.filter(
    (l) => l.status !== 'won' && l.status !== 'lost'
  );

  const revenueRecovered = wonLeads.reduce(
    (sum, l) => sum + l.estimatedValue,
    0
  );
  const lostValue = lostLeads.reduce((sum, l) => sum + l.estimatedValue, 0);
  const openValue = openLeads.reduce((sum, l) => sum + l.estimatedValue, 0);

  const weekBuckets = [
    { label: 'Sep 1–7', start: '2026-09-01', end: '2026-09-07' },
    { label: 'Sep 8–14', start: '2026-09-08', end: '2026-09-14' },
    { label: 'Sep 15–21', start: '2026-09-15', end: '2026-09-21' },
    { label: 'Sep 22–30', start: '2026-09-22', end: '2026-09-30' },
  ];

  const leadsByWeek = weekBuckets.map((bucket) => {
    const items = LEADS.filter(
      (l) => l.createdAt >= bucket.start && l.createdAt <= bucket.end
    );
    return {
      week: bucket.label,
      leads: items.length,
      value: items.reduce((sum, l) => sum + l.estimatedValue, 0),
    };
  });

  const sourceCounts = LEADS.reduce((acc, lead) => {
    acc[lead.source] = (acc[lead.source] || 0) + 1;
    return acc;
  }, {});

  const leadSources = Object.entries(sourceCounts)
    .map(([source, count]) => ({
      source,
      count,
      sharePercent: Math.round((count / totalLeads) * 100),
    }))
    .sort((a, b) => b.count - a.count);

  const leakage = getLeakageSummary();
  const uncontactedCat = leakage.categories.find(
    (c) => c.key === LEAKAGE_CATEGORIES.UNCONTACTED
  );
  const staleEstCat = leakage.categories.find(
    (c) => c.key === LEAKAGE_CATEGORIES.STALE_ESTIMATE
  );
  const noShowCat = leakage.categories.find(
    (c) => c.key === LEAKAGE_CATEGORIES.UNREBOOKED_NOSHOW
  );

  const recommendations = [
    {
      id: 'rec-1',
      title: 'Reply to missed calls and web forms within 5 minutes',
      detail: `${uncontactedCat.count} leads (${formatCurrency(
        uncontactedCat.amount
      )}) were never contacted, and contacted leads averaged ${avgResponseMinutes} minutes for a first reply.`,
    },
    {
      id: 'rec-2',
      title: 'Add an automatic 7-day check-in for open estimates',
      detail: `${staleEstCat.count} sent estimates (${formatCurrency(
        staleEstCat.amount
      )}) have gone 7+ days without a follow-up call or text.`,
    },
    {
      id: 'rec-3',
      title: 'Send a same-day reschedule text on missed appointments',
      detail: `${noShowCat.count} no-shows (${formatCurrency(
        noShowCat.amount
      )}) were never rebooked after missing their dispatch window.`,
    },
  ];

  return {
    kpis: {
      totalLeads,
      avgResponseMinutes,
      bookingRate,
      bookedCount: bookedAppointments.length,
      noShowRate,
      noShowCount: noShows.length,
      estimatesFollowedUpCount: followedUpEstimates.length,
      totalEstimates,
      estimatesFollowedUpRate,
      revenueRecovered,
      wonCount: wonLeads.length,
    },
    leadsByWeek,
    leadSources,
    wonLost: {
      wonCount: wonLeads.length,
      wonValue: revenueRecovered,
      lostCount: lostLeads.length,
      lostValue,
      openCount: openLeads.length,
      openValue,
    },
    recommendations,
  };
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}
