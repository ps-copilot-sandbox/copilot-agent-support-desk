// Saves and loads tickets. The storage object is passed in, so tests can use a fake.

import { STORAGE_KEY } from '../config.js';

/**
 * Loads saved tickets, or returns `createSeed()` when nothing valid is saved.
 * `storage` is anything with getItem and setItem, such as window.localStorage.
 */
export function loadTickets(storage, createSeed) {
  try {
    const saved = JSON.parse(storage.getItem(STORAGE_KEY));
    if (Array.isArray(saved) && saved.every(isTicketLike)) return saved;
  } catch {
    // Unreadable data falls through to fresh demo data.
  }
  return createSeed();
}

export function saveTickets(storage, tickets) {
  storage.setItem(STORAGE_KEY, JSON.stringify(tickets));
}

/** Replaces saved data with fresh demo tickets and returns them. */
export function resetTickets(storage, createSeed) {
  const tickets = createSeed();
  saveTickets(storage, tickets);
  return tickets;
}

function isTicketLike(value) {
  return (
    value !== null &&
    typeof value === 'object' &&
    typeof value.id === 'string' &&
    typeof value.title === 'string' &&
    typeof value.customer === 'string' &&
    typeof value.status === 'string' &&
    typeof value.priority === 'string'
  );
}
