import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PriorityTicketTable = ({ tickets, userRole }) => {
  const navigate = useNavigate();

  const getPriorityColor = (priority) => {
    switch ((priority || '').toLowerCase()) {
      case 'urgent':
        return 'bg-red-100 text-red-800';
      case 'high':
        return 'bg-orange-100 text-orange-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status) => {
    switch ((status || '').toLowerCase()) {
      case 'open':
        return 'bg-blue-100 text-blue-800';
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'resolved':
        return 'bg-green-100 text-green-800';
      case 'closed':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleTicketClick = (ticketId) => {
    navigate('/ticket-details', { state: { ticketId } });
  };

  const formatTimeAgo = (date) => {
    const now = new Date();
    const ticketDate = new Date(date);
    const diffInMinutes = Math.floor((now - ticketDate) / (1000 * 60));
    
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-soft">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Priority Tickets</h3>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => navigate('/ticket-list')}
          >
            View All
          </Button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">Ticket ID</th>
              <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">Subject</th>
              <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">Priority</th>
              <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">Status</th>
              {userRole !== 'customer' && (
                <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">Assigned To</th>
              )}
              <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">Last Updated</th>
              <th className="text-right py-3 px-6 text-sm font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tickets?.map((ticket, index) => (
              <tr 
                key={ticket?.id} 
                className={`border-b border-border hover:bg-muted/30 transition-smooth cursor-pointer ${
                  index === tickets?.length - 1 ? 'border-b-0' : ''
                }`}
                onClick={() => handleTicketClick(ticket?.id)}
              >
                <td className="py-4 px-6">
                  <span className="text-sm font-medium text-foreground">{ticket?.id}</span>
                </td>
                <td className="py-4 px-6">
                  <div className="max-w-xs">
                    <p className="text-sm font-medium text-foreground line-clamp-1">{ticket?.subject}</p>
                    <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{ticket?.description}</p>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(ticket?.priority)}`}>
                    {ticket?.priority}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(ticket?.status)}`}>
                    {ticket?.status}
                  </span>
                </td>
                {userRole !== 'customer' && (
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 bg-muted rounded-full flex items-center justify-center">
                        <Icon name="User" size={12} />
                      </div>
                      <span className="text-sm text-foreground">{ticket?.assignedTo || 'Unassigned'}</span>
                    </div>
                  </td>
                )}
                <td className="py-4 px-6">
                  <span className="text-sm text-muted-foreground">{formatTimeAgo(ticket?.lastUpdated)}</span>
                </td>
                <td className="py-4 px-6 text-right">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={(e) => {
                      e?.stopPropagation();
                      handleTicketClick(ticket?.id);
                    }}
                  >
                    <Icon name="Eye" size={16} />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PriorityTicketTable;