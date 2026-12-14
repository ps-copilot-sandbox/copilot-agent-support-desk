// Pure ticket rules. No DOM or browser APIs here, so everything is testable with node --test.

import { PRIORITIES, STATUSES } from '../config.js';

/**
 * Returns the tickets that match every filter.
 * `query` matches the ticket ID, title, or customer.
 * `status` and `priority` are exact values, or 'all'.
 */
export function filterTickets(tickets, { query = '', status = 'all', priority = 'all' } = {}) {
  const text = query.trim();
  return tickets.filter((ticket) => {
    if (status !== 'all' && ticket.status !== status) return false;
    if (priority !== 'all' && ticket.priority !== priority) return false;
    if (!text) return true;
    return [ticket.id, ticket.title, ticket.customer].some((field) => field.includes(text));
  });
}

/**
 * Returns a new list with one ticket changed. Only status and priority can change,
 * and only to known values. Unknown IDs or values leave the list unchanged.
 */
export function updateTicket(tickets, id, changes, now = new Date()) {
  const allowed = {};
  if (changes.status !== undefined) {
    if (!STATUSES.includes(changes.status)) return tickets;
    allowed.status = changes.status;
  }
  if (changes.priority !== undefined) {
    if (!PRIORITIES.includes(changes.priority)) return tickets;
    allowed.priority = changes.priority;
  }
  if (!tickets.some((ticket) => ticket.id === id)) return tickets;

  return tickets.map((ticket) =>
    ticket.id === id ? { ...ticket, ...allowed, updatedAt: now.toISOString() } : ticket,
  );
}

/** Counts tickets in each status, including statuses with no tickets. */
export function countByStatus(tickets) {
  const counts = Object.fromEntries(STATUSES.map((status) => [status, 0]));
  for (const ticket of tickets) {
    if (ticket.status in counts) counts[ticket.status] += 1;
  }
  return counts;
}
