// Entry point: owns the app state and connects the UI to the pure ticket logic.

import { PRIORITIES, PRIORITY_LABELS, STATUSES, STATUS_LABELS } from './config.js';
import { createSeedTickets } from './data/seed.js';
import { loadTickets, resetTickets, saveTickets } from './logic/storage.js';
import { countByStatus, filterTickets, updateTicket } from './logic/tickets.js';
import { renderDetail, renderFilterOptions, renderSummary, renderTicketList } from './ui/render.js';

const elements = {
  summary: document.getElementById('summary'),
  filters: document.getElementById('filters'),
  search: document.getElementById('search'),
  statusFilter: document.getElementById('status-filter'),
  priorityFilter: document.getElementById('priority-filter'),
  resultCount: document.getElementById('result-count'),
  list: document.getElementById('ticket-list'),
  detail: document.getElementById('detail'),
  reset: document.getElementById('reset'),
};

const state = {
  tickets: loadTickets(window.localStorage, createSeedTickets),
  selectedId: null,
  filters: { query: '', status: 'all', priority: 'all' },
};
state.selectedId = state.tickets[0]?.id ?? null;

function render() {
  const visible = filterTickets(state.tickets, state.filters);
  const selected = state.tickets.find((ticket) => ticket.id === state.selectedId);

  renderSummary(elements.summary, countByStatus(state.tickets));
  elements.resultCount.textContent = `Showing ${visible.length} of ${state.tickets.length} tickets`;
  renderTicketList(elements.list, visible, state.selectedId, selectTicket);
  renderDetail(elements.detail, selected, changeTicket);
}

function selectTicket(id) {
  state.selectedId = id;
  render();
  if (window.matchMedia('(max-width: 800px)').matches) {
    elements.detail.scrollIntoView({ behavior: 'smooth', block: 'start' });
    elements.detail.focus({ preventScroll: true });
  } else {
    elements.list.querySelector(`[data-id="${id}"]`)?.focus();
  }
}

function changeTicket(id, changes) {
  state.tickets = updateTicket(state.tickets, id, changes);
  saveTickets(window.localStorage, state.tickets);
  render();
}

renderFilterOptions(elements.statusFilter, STATUSES, STATUS_LABELS, 'All statuses');
renderFilterOptions(elements.priorityFilter, PRIORITIES, PRIORITY_LABELS, 'All priorities');

elements.filters.addEventListener('input', () => {
  state.filters = {
    query: elements.search.value,
    status: elements.statusFilter.value,
    priority: elements.priorityFilter.value,
  };
  render();
});
elements.filters.addEventListener('submit', (event) => event.preventDefault());

elements.reset.addEventListener('click', () => {
  if (!window.confirm('Replace all tickets with fresh demo data?')) return;
  state.tickets = resetTickets(window.localStorage, createSeedTickets);
  state.selectedId = state.tickets[0]?.id ?? null;
  render();
});

render();
