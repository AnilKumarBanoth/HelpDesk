import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Header from '../../components/ui/Header';
import TicketHeader from './components/TicketHeader';
import ConversationThread from './components/ConversationThread';
import CommentComposer from './components/CommentComposer';
import TicketSidebar from './components/TicketSidebar';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import { ticketsAPI } from '../../services/api';

const TicketDetails = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const ticketId = searchParams?.get('id');
  
  const [ticket, setTicket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const [currentUser, setCurrentUser] = useState({ id: null, name: '', email: '', role: 'user' });

  useEffect(() => {
    try {
      const stored = localStorage.getItem('user');
      if (stored) {
        const u = JSON.parse(stored);
        setCurrentUser({ id: u?.id, name: u?.username || '', email: u?.email || '', role: u?.role || 'user' });
      }
    } catch (_) {}
  }, []);

  const load = async () => {
    if (!ticketId) {
      setError('Missing ticket id');
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    setError('');
    try {
      const data = await ticketsAPI.getTicket(ticketId);
      // Backend returns ticket fields and comments array
      setTicket({
        id: data.id,
        title: data.title,
        description: data.description,
        status: data.status,
        priority: data.priority,
        category: data.category,
        assignedTo: data.assigned_to_username || null,
        createdAt: data.created_at,
        updatedAt: data.updated_at,
        customer: { name: data.created_by_username || 'User', email: data.created_by_email || '' },
      });
      const mappedComments = (data.comments || []).map((c) => ({
        id: c.id,
        type: 'comment',
        content: c.content,
        author: { name: c.author_username, role: 'User' },
        timestamp: c.created_at,
        attachments: []
      }));
      setMessages(mappedComments);
    } catch (e) {
      setError('Failed to load ticket');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ticketId]);

  const handleStatusUpdate = async (newStatus) => {
    if (!ticket) return;
    try {
      await ticketsAPI.updateTicket(ticket.id, { status: newStatus });
      setTicket((prev) => ({ ...prev, status: newStatus }));
    } catch (_) {}
  };

  const handlePriorityUpdate = async (newPriority) => {
    if (!ticket) return;
    try {
      await ticketsAPI.updateTicket(ticket.id, { priority: newPriority });
      setTicket((prev) => ({ ...prev, priority: newPriority }));
    } catch (_) {}
  };

  const handleAssigneeUpdate = async (newAssigneeId) => {
    if (!ticket) return;
    try {
      await ticketsAPI.updateTicket(ticket.id, { assigned_to: parseInt(newAssigneeId, 10) });
      setTicket((prev) => ({ ...prev, assigned_to: parseInt(newAssigneeId, 10) }));
      // Refresh to get assigned_to_username
      const data = await ticketsAPI.getTicket(ticket.id);
      setTicket((prev) => ({
        ...prev,
        assignedTo: data.assigned_to_username || null,
        assigned_to: data.assigned_to,
      }));
    } catch (_) {}
  };

  const handleCommentSubmit = async (newMessage) => {
    if (!ticket) return;
    try {
      await ticketsAPI.addComment(ticket.id, newMessage.content);
      setMessages((prev) => [...prev, newMessage]);
    } catch (_) {}
  };

  const handleDelete = async () => {
    if (!ticket) return;
    if (!window.confirm('Delete this ticket?')) return;
    try {
      await ticketsAPI.deleteTicket(ticket.id);
      navigate('/ticket-list');
    } catch (_) {}
  };

  const handleBackToList = () => {
    navigate('/ticket-list');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-16">
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <Icon name="Loader2" size={32} className="animate-spin text-primary mx-auto mb-4" />
                <p className="text-muted-foreground">Loading ticket details...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !ticket) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-16">
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="text-center py-12">
              <Icon name="AlertCircle" size={48} className="text-muted-foreground mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-foreground mb-2">{error || 'Ticket Not Found'}</h2>
              <Button onClick={handleBackToList}>
                <Icon name="ArrowLeft" size={16} className="mr-2" />
                Back to Tickets
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const isAdmin = currentUser?.role === 'admin';

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Breadcrumb */}
          <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-6">
            <button 
              onClick={handleBackToList}
              className="hover:text-foreground transition-smooth"
            >
              Tickets
            </button>
            <Icon name="ChevronRight" size={16} />
            <span className="text-foreground">#{ticket?.id}</span>
            {isAdmin && (
              <div className="ml-auto flex items-center space-x-2">
                <Button variant="destructive" onClick={handleDelete}>
                  <Icon name="Trash2" size={16} className="mr-2" /> Delete
                </Button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              <TicketHeader
                ticket={ticket}
                onStatusUpdate={handleStatusUpdate}
                onPriorityUpdate={handlePriorityUpdate}
                onAssigneeUpdate={handleAssigneeUpdate}
                currentUser={currentUser}
              />

              <ConversationThread messages={messages} />

              <CommentComposer
                onSubmit={handleCommentSubmit}
                currentUser={currentUser}
              />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <TicketSidebar
                ticket={ticket}
                slaInfo={{}}
                relatedTickets={[]}
                onEscalate={() => {}}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketDetails;