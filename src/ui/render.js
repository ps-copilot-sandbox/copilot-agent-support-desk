// DOM rendering helpers. All ticket text is set with textContent, never as HTML.

import { CHANNEL_LABELS, PRIORITIES, PRIORITY_LABELS, STATUSES, STATUS_LABELS } from '../config.js';

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' });

function h(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key === 'className') node.className = value;
    else if (key === 'text') node.textContent = value;
    else if (key.startsWith('on')) node.addEventListener(key.slice(2).toLowerCase(), value);
    else node.setAttribute(key, value);
  }
  node.append(...children);
  return node;
}

export function formatDate(iso) {
  return dateFormat.format(new Date(iso));
}

function badge(kind, value, label) {
  return h('span', { className: `badge badge-${kind}-${value}`, text: label });
}

export function renderFilterOptions(select, values, labels, allLabel) {
  select.replaceChildren(
    h('option', { value: 'all', text: allLabel }),
    ...values.map((value) => h('option', { value, text: labels[value] })),
  );
}

export function renderSummary(list, counts) {
  list.replaceChildren(
    ...STATUSES.map((status) =>
      h('li', { className: `summary-item summary-${status}` }, [
        h('span', { className: 'summary-count', text: String(counts[status]) }),
        h('span', { className: 'summary-label', text: STATUS_LABELS[status] }),
      ]),
    ),
  );
}

export function renderTicketList(list, tickets, selectedId, onSelect) {
  if (tickets.length === 0) {
    list.replaceChildren(h('li', { className: 'empty', text: 'No tickets match these filters.' }));
    return;
  }
  list.replaceChildren(
    ...tickets.map((ticket) => {
      const selected = ticket.id === selectedId;
      const button = h(
        'button',
        {
          type: 'button',
          className: 'ticket-row',
          'aria-current': selected ? 'true' : 'false',
          'data-id': ticket.id,
          onClick: () => onSelect(ticket.id),
        },
        [
          h('span', { className: 'ticket-row-top' }, [
            h('span', { className: 'ticket-id', text: ticket.id }),
            badge('priority', ticket.priority, PRIORITY_LABELS[ticket.priority]),
          ]),
          h('span', { className: 'ticket-title', text: ticket.title }),
          h('span', { className: 'ticket-row-bottom' }, [
            h('span', { className: 'ticket-customer', text: ticket.customer }),
            badge('status', ticket.status, STATUS_LABELS[ticket.status]),
          ]),
        ],
      );
      return h('li', {}, [button]);
    }),
  );
}

function selectField(id, label, values, labels, current, onChange) {
  const select = h('select', { id, onChange: (event) => onChange(event.target.value) });
  select.append(...values.map((value) => h('option', { value, text: labels[value] })));
  select.value = current;
  return h('label', { className: 'field' }, [h('span', { text: label }), select]);
}

export function renderDetail(section, ticket, onChange) {
  if (!ticket) {
    section.replaceChildren(
      h('h2', { id: 'detail-heading', text: 'Select a ticket' }),
      h('p', { className: 'muted', text: 'Choose a ticket from the queue to see its details.' }),
    );
    return;
  }

  const facts = [
    ['Customer', ticket.customer],
    ['Requester', ticket.requester],
    ['Channel', CHANNEL_LABELS[ticket.channel] ?? ticket.channel],
    ['Created', formatDate(ticket.createdAt)],
    ['Last updated', formatDate(ticket.updatedAt)],
  ];

  section.replaceChildren(
    h('p', { className: 'detail-id', text: ticket.id }),
    h('h2', { id: 'detail-heading', text: ticket.title }),
    h('div', { className: 'detail-badges' }, [
      badge('status', ticket.status, STATUS_LABELS[ticket.status]),
      badge('priority', ticket.priority, PRIORITY_LABELS[ticket.priority]),
    ]),
    h('div', { className: 'detail-controls' }, [
      selectField('detail-status', 'Status', STATUSES, STATUS_LABELS, ticket.status, (status) =>
        onChange(ticket.id, { status }),
      ),
      selectField('detail-priority', 'Priority', PRIORITIES, PRIORITY_LABELS, ticket.priority, (priority) =>
        onChange(ticket.id, { priority }),
      ),
    ]),
    h(
      'dl',
      { className: 'facts' },
      facts.flatMap(([term, value]) => [h('dt', { text: term }), h('dd', { text: value ?? 'Unknown' })]),
    ),
    h('h3', { text: 'Description' }),
    h('p', { className: 'description', text: ticket.description }),
  );
}
