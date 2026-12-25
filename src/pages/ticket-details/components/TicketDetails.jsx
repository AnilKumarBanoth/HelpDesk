import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import TicketHeader from './TicketHeader';
import { ticketsAPI } from '../../../services/api'; // adjust to your API helper

const TicketDetails = () => {
  const { id } = useParams(); // expects route like /tickets/:id
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) {
      setError('Missing ticket id in URL');
      setLoading(false);
      return;
    }
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        const res = await ticketsAPI.get?.(id) ?? await fetch(`/api/tickets/${id}`).then(r => r.json());
        const t = res?.ticket || res;
        if (mounted) setTicket(t);
      } catch (e) {
        console.error(e);
        if (mounted) setError('Failed to load ticket');
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [id]);

  if (loading) return <div className="p-6">Loading ticket...</div>;
  if (error) return <div className="p-6 text-red-500">{error}</div>;

  return (
    <div className="p-6">
      <TicketHeader ticket={ticket} />
      {/* rest of ticket details */}
    </div>
  );
};

export default TicketDetails;