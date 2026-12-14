import { test } from 'node:test';
import assert from 'node:assert/strict';
import { countByStatus, filterTickets, updateTicket } from './tickets.js';

const tickets = [
  { id: 'T-1', title: 'Login fails', customer: 'Acme Tea', status: 'open', priority: 'high' },
  { id: 'T-2', title: 'Invoice address', customer: 'Birch Gym', status: 'waiting', priority: 'low' },
  { id: 'T-3', title: 'Login is slow', customer: 'Birch Gym', status: 'resolved', priority: 'normal' },
];

test('filterTickets returns everything with no filters', () => {
  assert.equal(filterTickets(tickets).length, 3);
});

test('filterTickets matches text in the title, customer, or ID', () => {
  assert.deepEqual(filterTickets(tickets, { query: 'Login' }).map((t) => t.id), ['T-1', 'T-3']);
  assert.deepEqual(filterTickets(tickets, { query: 'Birch' }).map((t) => t.id), ['T-2', 'T-3']);
  assert.deepEqual(filterTickets(tickets, { query: 'T-2' }).map((t) => t.id), ['T-2']);
});

test('filterTickets combines status, priority, and text', () => {
  assert.deepEqual(filterTickets(tickets, { status: 'open' }).map((t) => t.id), ['T-1']);
  assert.deepEqual(filterTickets(tickets, { priority: 'low' }).map((t) => t.id), ['T-2']);
  assert.deepEqual(filterTickets(tickets, { query: 'Login', status: 'resolved' }).map((t) => t.id), ['T-3']);
});

test('updateTicket changes one ticket and stamps updatedAt', () => {
  const now = new Date('2026-01-02T03:04:05Z');
  const result = updateTicket(tickets, 'T-2', { status: 'resolved' }, now);
  assert.equal(result[1].status, 'resolved');
  assert.equal(result[1].updatedAt, now.toISOString());
  assert.equal(tickets[1].status, 'waiting', 'original list is not mutated');
  assert.equal(result[0], tickets[0]);
});

test('updateTicket ignores unknown IDs, unknown values, and other fields', () => {
  assert.equal(updateTicket(tickets, 'T-99', { status: 'open' }), tickets);
  assert.equal(updateTicket(tickets, 'T-1', { status: 'deleted' }), tickets);
  assert.equal(updateTicket(tickets, 'T-1', { priority: 'whenever' }), tickets);
  const result = updateTicket(tickets, 'T-1', { title: 'Changed', priority: 'low' });
  assert.equal(result[0].title, 'Login fails');
  assert.equal(result[0].priority, 'low');
});

test('countByStatus includes every status', () => {
  assert.deepEqual(countByStatus(tickets), { open: 1, in_progress: 0, waiting: 1, resolved: 1 });
});
