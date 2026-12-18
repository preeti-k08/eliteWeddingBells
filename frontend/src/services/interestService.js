import { request, requestList } from './api';

export const interestService = {
  sent: () => requestList('/interests/sent'),
  received: () => requestList('/interests/received'),
  send: (profileId) => request(`/interests/${profileId}`, { method: 'POST' }),
  respond: (interestId, status) => request(`/interests/${interestId}`, { method: 'PATCH', body: { status } }),
};
