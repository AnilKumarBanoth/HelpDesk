import React, { useEffect, useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import TicketHeader from '../../ticket-details/components/TicketHeader';
import { ticketsAPI } from '../../../services/api';

const TicketDetails = () => {
  const { id: idFromUrl } = useParams();
  const location = useLocation();
  const stateTicket = location.state?.ticket;

  const id = idFromUrl || stateTicket?.id;

  const [ticket, setTicket] = useState(stateTicket || null);
  const [loading, setLoading] = useState(!ticket);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) {
      setError('Missing ticket id');
      setLoading(false);
      return;
    }

    // if ticket was passed in state, use it and skip fetching
    if (stateTicket) {
      setTicket(stateTicket);
      setLoading(false);
      return;
    }

    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        const res = await (ticketsAPI.get?.(id) ?? fetch(`/api/tickets/${id}`).then(r => r.json()));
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
  }, [id, stateTicket]);

  if (loading) return <div className="p-6">Loading ticket...</div>;
  if (error) return <div className="p-6 text-red-500">{error}</div>;

  return (
    <div className="p-6">
      <TicketHeader ticket={ticket} />
      {/* rest of details */}
    </div>
  );
};

export default TicketDetails;