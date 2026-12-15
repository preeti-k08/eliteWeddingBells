import { request, requestList } from './api';
import { isDemo, later } from './demo';
import { DEMO_INTERESTS } from '../data/demoData';

export const interestService = {
  sent: () => (isDemo() ? later({ items: DEMO_INTERESTS.sent, total: DEMO_INTERESTS.sent.length }) : requestList('/interests/sent')),
  received: () => (isDemo() ? later({ items: DEMO_INTERESTS.received, total: DEMO_INTERESTS.received.length }) : requestList('/interests/received')),
  send: (profileId) => request(`/interests/${profileId}`, { method: 'POST' }),
  respond: (interestId, status) => request(`/interests/${interestId}`, { method: 'PATCH', body: { status } }),
};
