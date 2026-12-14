import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STORAGE_KEY } from '../config.js';
import { createSeedTickets } from '../data/seed.js';
import { loadTickets, resetTickets, saveTickets } from './storage.js';

function fakeStorage(initial = {}) {
  const data = { ...initial };
  return {
    getItem: (key) => (key in data ? data[key] : null),
    setItem: (key, value) => {
      data[key] = String(value);
    },
    data,
  };
}

const seed = () => [{ id: 'S-1', title: 'Seed', customer: 'Demo Co', status: 'open', priority: 'low' }];

test('loadTickets uses the seed when nothing is saved', () => {
  assert.deepEqual(loadTickets(fakeStorage(), seed), seed());
});

test('saved tickets survive a reload', () => {
  const storage = fakeStorage();
  const tickets = [{ id: 'T-1', title: 'Saved', customer: 'Acme', status: 'resolved', priority: 'high' }];
  saveTickets(storage, tickets);
  assert.deepEqual(loadTickets(storage, seed), tickets);
});

test('loadTickets falls back to the seed for broken or unexpected data', () => {
  assert.deepEqual(loadTickets(fakeStorage({ [STORAGE_KEY]: '{not json' }), seed), seed());
  assert.deepEqual(loadTickets(fakeStorage({ [STORAGE_KEY]: '{"id":1}' }), seed), seed());
  assert.deepEqual(loadTickets(fakeStorage({ [STORAGE_KEY]: '[{"id":"T-1"}]' }), seed), seed());
});

test('resetTickets saves fresh seed data', () => {
  const storage = fakeStorage({ [STORAGE_KEY]: '[]' });
  const result = resetTickets(storage, seed);
  assert.deepEqual(result, seed());
  assert.deepEqual(JSON.parse(storage.data[STORAGE_KEY]), seed());
});

test('seed tickets are dated relative to now and have unique IDs', () => {
  const now = Date.parse('2026-06-01T12:00:00Z');
  const tickets = createSeedTickets(now);
  assert.ok(tickets.length >= 10);
  assert.equal(new Set(tickets.map((t) => t.id)).size, tickets.length);
  for (const ticket of tickets) {
    assert.ok(Date.parse(ticket.createdAt) < now);
    assert.equal(ticket.updatedAt, ticket.createdAt);
    assert.equal('hoursAgo' in ticket, false);
  }
});
