// Synthetic demo tickets. Every name and company is invented for training.

const HOUR = 60 * 60 * 1000;

const SEED = [
  {
    id: 'T-1001',
    title: 'Cannot reset password from the login page',
    customer: 'Maple Street Bakery',
    requester: 'Avery K.',
    channel: 'email',
    status: 'open',
    priority: 'high',
    hoursAgo: 3,
    description: 'The reset link arrives, but the page says the link has expired as soon as it opens.',
  },
  {
    id: 'T-1002',
    title: 'Invoice shows the wrong billing address',
    customer: 'Blue Harbor Fitness',
    requester: 'Jordan P.',
    channel: 'chat',
    status: 'in_progress',
    priority: 'normal',
    hoursAgo: 20,
    description: 'The November invoice still lists the old office address. The account settings show the new one.',
  },
  {
    id: 'T-1003',
    title: 'Checkout page times out for all customers',
    customer: 'Lumen Books',
    requester: 'Riley S.',
    channel: 'phone',
    status: 'open',
    priority: 'urgent',
    hoursAgo: 1,
    description: 'Since this morning, every checkout attempt spins for a minute and then fails. Orders are blocked.',
  },
  {
    id: 'T-1004',
    title: 'Request to add two new team members',
    customer: 'Copperline Design',
    requester: 'Morgan T.',
    channel: 'email',
    status: 'waiting',
    priority: 'low',
    hoursAgo: 52,
    description: 'Asked for the names and roles of the new members. Waiting for the customer to reply.',
  },
  {
    id: 'T-1005',
    title: 'Export to CSV is missing the date column',
    customer: 'Orchard Lane Clinic',
    requester: 'Casey L.',
    channel: 'chat',
    status: 'open',
    priority: 'normal',
    hoursAgo: 30,
    description: 'The exported file has every column except the order date, which the report needs.',
  },
  {
    id: 'T-1006',
    title: 'Mobile app crashes when uploading a photo',
    customer: 'Trailhead Outfitters',
    requester: 'Drew M.',
    channel: 'email',
    status: 'in_progress',
    priority: 'high',
    hoursAgo: 8,
    description: 'The app closes as soon as a photo larger than a few megabytes is selected.',
  },
  {
    id: 'T-1007',
    title: 'How do I change the notification email?',
    customer: 'Silver Pine Dental',
    requester: 'Quinn R.',
    channel: 'chat',
    status: 'resolved',
    priority: 'low',
    hoursAgo: 75,
    description: 'Shared the steps to update the notification address in account settings. Customer confirmed it worked.',
  },
  {
    id: 'T-1008',
    title: 'Two-factor codes arrive late',
    customer: 'Lumen Books',
    requester: 'Harper J.',
    channel: 'phone',
    status: 'open',
    priority: 'high',
    hoursAgo: 5,
    description: 'Text message codes take several minutes to arrive, so they often expire before they can be used.',
  },
  {
    id: 'T-1009',
    title: 'Dashboard charts are blank in one browser',
    customer: 'Copperline Design',
    requester: 'Emerson D.',
    channel: 'email',
    status: 'waiting',
    priority: 'normal',
    hoursAgo: 44,
    description: 'Charts load in one browser but stay empty in another. Asked for the browser version and a screenshot.',
  },
  {
    id: 'T-1010',
    title: 'Duplicate charge on the monthly plan',
    customer: 'Blue Harbor Fitness',
    requester: 'Jordan P.',
    channel: 'phone',
    status: 'open',
    priority: 'urgent',
    hoursAgo: 2,
    description: 'The card was charged twice for this month. The customer wants one charge refunded.',
  },
  {
    id: 'T-1011',
    title: 'Search results ignore the date filter',
    customer: 'Orchard Lane Clinic',
    requester: 'Casey L.',
    channel: 'email',
    status: 'in_progress',
    priority: 'normal',
    hoursAgo: 26,
    description: 'Choosing "Last 7 days" still shows results from months ago.',
  },
  {
    id: 'T-1012',
    title: 'Welcome email has a broken link',
    customer: 'Maple Street Bakery',
    requester: 'Avery K.',
    channel: 'chat',
    status: 'resolved',
    priority: 'low',
    hoursAgo: 96,
    description: 'The "Get started" link pointed to an old page. Fixed the template and sent a new email.',
  },
];

/**
 * Returns fresh copies of the demo tickets, dated relative to `now`
 * so the queue always looks current.
 */
export function createSeedTickets(now = Date.now()) {
  return SEED.map(({ hoursAgo, ...ticket }) => {
    const createdAt = new Date(now - hoursAgo * HOUR).toISOString();
    return { ...ticket, createdAt, updatedAt: createdAt };
  });
}
