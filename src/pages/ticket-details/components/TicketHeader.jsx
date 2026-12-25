import React, { useEffect, useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { usersAPI } from '../../../services/api';

const logoUrl = '/logo513.jpg';

const TicketHeader = ({ ticket = {}, onStatusUpdate = () => {}, onPriorityUpdate = () => {}, onAssigneeUpdate = () => {}, currentUser = {} }) => {
  // early guard: if no ticket id, show helpful UI
  if (!ticket || !ticket.id) {
    return (
      <div className="p-6 bg-card border border-border rounded-lg text-center">
        <h2 className="text-lg font-semibold mb-2">Missing ticket id</h2>
        <p className="text-sm text-muted-foreground">This ticket could not be loaded. Please check the URL or select a ticket from the list.</p>
        <div className="mt-4">
          <Button onClick={() => window.history.back()}>Go back</Button>
        </div>
      </div>
    );
  }

  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(ticket?.title || '');

  useEffect(() => {
    setEditedTitle(ticket?.title || '');
  }, [ticket?.title]);

  const statusOptions = [
    { value: 'open', label: 'Open' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'resolved', label: 'Resolved' },
    { value: 'closed', label: 'Closed' }
  ];

  const priorityOptions = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
    { value: 'urgent', label: 'Urgent' }
  ];

  const [agentOptions, setAgentOptions] = useState([]);
  useEffect(() => {
    const loadAgents = async () => {
      try {
        const data = await usersAPI.list({ role: 'agent' });
        setAgentOptions((data.users || []).map(u => ({ value: String(u.id), label: u.username || u.name || `Agent ${u.id}` })));
      } catch (e) {
        // ignore
      }
    };
    // allow admins and agents to load agents (so agent can reassign)
    if (currentUser?.role === 'admin' || currentUser?.role === 'agent') {
      loadAgents();
    }
  }, [currentUser?.role]);

  // helper to match option objects (Selects often expect option objects)
  const findOption = (options, val) => {
    if (val === undefined || val === null || val === '') return null;
    return options.find(o => String(o.value) === String(val)) || null;
  };

  // normalize assigned id
  const assignedId = ticket?.assigned_to
    ? String(ticket.assigned_to)
    : ticket?.assignedTo?.id
      ? String(ticket.assignedTo.id)
      : ticket?.assignedTo && (typeof ticket.assignedTo === 'string' ? ticket.assignedTo : null) || '';

  const assignedLabel =
    agentOptions.find(a => a.value === assignedId)?.label ||
    (ticket?.assignedTo?.username || ticket?.assignedTo?.name || ticket?.assigned_to_name) ||
    'Unassigned';

  // ensure status/priority have sensible defaults
  const currentStatus = ticket?.status ?? 'open';
  const currentPriority = ticket?.priority ?? 'medium';

  const statusValueObj = findOption(statusOptions, currentStatus);
  const priorityValueObj = findOption(priorityOptions, currentPriority);
  const agentValueObj = findOption(agentOptions, assignedId);

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return 'bg-blue-100 text-blue-800';
      case 'in-progress': return 'bg-yellow-100 text-yellow-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      case 'closed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'low': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'urgent': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleTitleSave = () => {
    // In real app, call API to save title then update parent/state
    setIsEditing(false);
  };

  const canEdit = currentUser?.role === 'admin' || currentUser?.role === 'agent';

  return (
    <div className="relative bg-card border border-border rounded-lg p-6 mb-6 overflow-hidden">
      {/* Background image (place logo513.jpg in public/) */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url(${logoUrl})`, opacity: 0.5 }}
        />
      </div>
      {/* subtle overlay (reduced to keep image visible) */}
      <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent pointer-events-none" />
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-sm font-medium text-muted-foreground">#{ticket?.id}</span>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(currentStatus)}`}>
              {currentStatus?.charAt(0)?.toUpperCase() + currentStatus?.slice(1)?.replace('-', ' ')}
            </span>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(currentPriority)}`}>
              {currentPriority?.charAt(0)?.toUpperCase() + currentPriority?.slice(1)}
            </span>
          </div>

          {isEditing ? (
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={editedTitle}
                onChange={(e) => setEditedTitle(e?.target?.value)}
                className="flex-1 text-xl font-semibold text-foreground bg-transparent border-b border-border focus:outline-none focus:border-primary"
                autoFocus
              />
              <Button size="sm" onClick={handleTitleSave}>
                <Icon name="Check" size={16} />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setIsEditing(false)}>
                <Icon name="X" size={16} />
              </Button>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-semibold text-foreground">{ticket?.title}</h1>
              {canEdit && (
                <Button variant="ghost" size="sm" onClick={() => setIsEditing(true)}>
                  <Icon name="Edit2" size={16} />
                </Button>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="text-sm font-medium text-muted-foreground">Status</label>
          {canEdit ? (
            <Select
              options={statusOptions}
              value={statusValueObj}
              onChange={(opt) => {
                const newVal = opt && typeof opt === 'object' ? opt.value : opt;
                onStatusUpdate(newVal);
              }}
              className="mt-1"
            />
          ) : (
            <p className="mt-1 text-sm text-foreground">{currentStatus?.charAt(0)?.toUpperCase() + currentStatus?.slice(1)?.replace('-', ' ')}</p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium text-muted-foreground">Priority</label>
          {canEdit ? (
            <Select
              options={priorityOptions}
              value={priorityValueObj}
              onChange={(opt) => {
                const newVal = opt && typeof opt === 'object' ? opt.value : opt;
                onPriorityUpdate(newVal);
              }}
              className="mt-1"
            />
          ) : (
            <p className="mt-1 text-sm text-foreground">{currentPriority?.charAt(0)?.toUpperCase() + currentPriority?.slice(1)}</p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium text-muted-foreground">Assigned Agent</label>
          {canEdit ? (
            <Select
              options={agentOptions}
              value={agentValueObj}
              onChange={(opt) => {
                const newId = opt && typeof opt === 'object' ? opt.value : opt;
                onAssigneeUpdate(newId || null);
              }}
              placeholder="Unassigned"
              className="mt-1"
            />
          ) : (
            <p className="mt-1 text-sm text-foreground">{assignedLabel}</p>
          )}
        </div>
      </div>

      <div className="border-t border-border pt-4">
        <h3 className="text-sm font-medium text-muted-foreground mb-2">Description</h3>
        <p className="text-sm text-foreground whitespace-pre-wrap">{ticket?.description}</p>
      </div>

      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border text-sm text-muted-foreground">
        <div className="flex items-center space-x-4">
          <span>Created by {ticket?.customer?.name}</span>
          <span>•</span>
          <span>{new Date(ticket.createdAt)?.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Clock" size={16} />
          <span>Last updated {new Date(ticket.updatedAt)?.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}</span>
        </div>
      </div>
    </div>
  );
};

export default TicketHeader;