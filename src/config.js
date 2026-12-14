// Shared settings for the support desk. Change values here, not in the UI code.

export const STORAGE_KEY = 'support-desk.tickets.v1';

export const STATUSES = ['open', 'in_progress', 'waiting', 'resolved'];

export const STATUS_LABELS = {
  open: 'Open',
  in_progress: 'In progress',
  waiting: 'Waiting on customer',
  resolved: 'Resolved',
};

export const PRIORITIES = ['urgent', 'high', 'normal', 'low'];

export const PRIORITY_LABELS = {
  urgent: 'Urgent',
  high: 'High',
  normal: 'Normal',
  low: 'Low',
};

export const CHANNEL_LABELS = {
  email: 'Email',
  chat: 'Chat',
  phone: 'Phone',
};
