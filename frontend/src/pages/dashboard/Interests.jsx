import { useEffect, useState } from 'react';
import { Send, Inbox } from 'lucide-react';
import DashHeader from './DashHeader';
import Tabs from '../../components/ui/Tabs';
import EmptyState from '../../components/ui/EmptyState';
import InterestRow from '../../components/profile/InterestRow';
import { interestService } from '../../services/interestService';
import { ROUTES } from '../../constants/routes';

const TABS = [{ id: 'sent', label: 'Interests sent' }, { id: 'received', label: 'Interests received' }];
const EMPTY = {
  sent: { icon: Send, title: 'No interests sent', text: 'Interests you send to other members will be tracked here with their status.', action: { label: 'Find a match', to: ROUTES.browse } },
  received: { icon: Inbox, title: 'No interests received', text: 'When a member expresses interest in your profile, you can accept or decline it here.' },
};

export default function Interests() {
  const [tab, setTab] = useState('sent');
  const [items, setItems] = useState({ sent: [], received: [] });
  useEffect(() => {
    Promise.all([interestService.sent(), interestService.received()])
      .then(([s, r]) => setItems({ sent: s.items, received: r.items }))
      .catch(() => {});
  }, []);
  const respond = (interest, status) => interestService.respond(interest.id, status).then(() => setItems((it) => ({ ...it, received: it.received.map((x) => (x.id === interest.id ? { ...x, status } : x)) }))).catch(() => {});
  const e = EMPTY[tab];
  const list = items[tab];
  return (
    <>
      <DashHeader title="Interests" description="Track interests you have sent and respond to those you have received." />
      <Tabs tabs={TABS} value={tab} onChange={setTab} />
      {list.length ? list.map((i) => <InterestRow key={i.id} interest={i} direction={tab} onRespond={respond} />) : <EmptyState icon={e.icon} title={e.title} description={e.text} action={e.action} />}
    </>
  );
}
