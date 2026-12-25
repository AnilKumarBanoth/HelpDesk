import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import StatusBadge from './StatusBadge';
import PriorityBadge from './PriorityBadge';

const TicketTable = ({ 
  tickets, 
  selectedTickets, 
  onTicketSelect, 
  onSelectAll, 
  onSort, 
  sortConfig,
  onTicketAction,
  currentPage,
  itemsPerPage 
}) => {
  const [hoveredRow, setHoveredRow] = useState(null);

  const handleSort = (column) => {
    const direction = sortConfig?.column === column && sortConfig?.direction === 'asc' ? 'desc' : 'asc';
    onSort({ column, direction });
  };

  const getSortIcon = (column) => {
    if (sortConfig?.column !== column) return 'ArrowUpDown';
    return sortConfig?.direction === 'asc' ? 'ArrowUp' : 'ArrowDown';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getRowNumber = (index) => {
    return (currentPage - 1) * itemsPerPage + index + 1;
  };

  const isAllSelected = tickets?.length > 0 && selectedTickets?.length === tickets?.length;
  const isIndeterminate = selectedTickets?.length > 0 && selectedTickets?.length < tickets?.length;

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="w-12 px-4 py-3">
                <Checkbox
                  checked={isAllSelected}
                  indeterminate={isIndeterminate}
                  onChange={(e) => onSelectAll(e?.target?.checked)}
                />
              </th>
              <th className="w-16 px-4 py-3 text-left text-sm font-medium text-foreground">#</th>
              
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('id')}
                  className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary transition-smooth"
                >
                  <span>Ticket ID</span>
                  <Icon name={getSortIcon('id')} size={14} />
                </button>
              </th>

              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('title')}
                  className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary transition-smooth"
                >
                  <span>Title</span>
                  <Icon name={getSortIcon('title')} size={14} />
                </button>
              </th>

              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('status')}
                  className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary transition-smooth"
                >
                  <span>Status</span>
                  <Icon name={getSortIcon('status')} size={14} />
                </button>
              </th>

              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('priority')}
                  className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary transition-smooth"
                >
                  <span>Priority</span>
                  <Icon name={getSortIcon('priority')} size={14} />
                </button>
              </th>

              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('assignedAgent')}
                  className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary transition-smooth"
                >
                  <span>Assigned Agent</span>
                  <Icon name={getSortIcon('assignedAgent')} size={14} />
                </button>
              </th>

              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('createdAt')}
                  className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary transition-smooth"
                >
                  <span>Created</span>
                  <Icon name={getSortIcon('createdAt')} size={14} />
                </button>
              </th>

              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('updatedAt')}
                  className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary transition-smooth"
                >
                  <span>Last Updated</span>
                  <Icon name={getSortIcon('updatedAt')} size={14} />
                </button>
              </th>

              <th className="w-32 px-4 py-3 text-center text-sm font-medium text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tickets?.map((ticket, index) => (
              <tr
                key={ticket?.id}
                className={`border-b border-border hover:bg-muted/30 transition-smooth ${
                  selectedTickets?.includes(ticket?.id) ? 'bg-primary/5' : ''
                }`}
                onMouseEnter={() => setHoveredRow(ticket?.id)}
                onMouseLeave={() => setHoveredRow(null)}
              >
                <td className="px-4 py-4">
                  <Checkbox
                    checked={selectedTickets?.includes(ticket?.id)}
                    onChange={(e) => onTicketSelect(ticket?.id, e?.target?.checked)}
                  />
                </td>
                
                <td className="px-4 py-4 text-sm text-muted-foreground">
                  {getRowNumber(index)}
                </td>

                <td className="px-4 py-4">
                  <span className="text-sm font-medium text-primary">
                    {ticket?.id}
                  </span>
                </td>

                <td className="px-4 py-4">
                  <div className="max-w-xs">
                    <p className="text-sm font-medium text-foreground truncate">
                      {ticket?.title}
                    </p>
                    <p className="text-xs text-muted-foreground truncate mt-1">
                      {ticket?.category}
                    </p>
                  </div>
                </td>

                <td className="px-4 py-4">
                  <StatusBadge status={ticket?.status} />
                </td>

                <td className="px-4 py-4">
                  <PriorityBadge priority={ticket?.priority} />
                </td>

                <td className="px-4 py-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-muted rounded-full flex items-center justify-center">
                      <Icon name="User" size={12} />
                    </div>
                    <span className="text-sm text-foreground">
                      {ticket?.assignedAgent || 'Unassigned'}
                    </span>
                  </div>
                </td>

                <td className="px-4 py-4 text-sm text-muted-foreground">
                  {formatDate(ticket?.createdAt)}
                </td>

                <td className="px-4 py-4 text-sm text-muted-foreground">
                  {formatDate(ticket?.updatedAt)}
                </td>

                <td className="px-4 py-4">
                  <div className="flex items-center justify-center space-x-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onTicketAction('view', ticket?.id)}
                      className="h-8 w-8"
                    >
                      <Icon name="Eye" size={16} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onTicketAction('edit', ticket?.id)}
                      className="h-8 w-8"
                    >
                      <Icon name="Edit" size={16} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onTicketAction('assign', ticket?.id)}
                      className="h-8 w-8"
                    >
                      <Icon name="UserPlus" size={16} />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile Card Layout */}
      <div className="lg:hidden">
        {tickets?.map((ticket, index) => (
          <div
            key={ticket?.id}
            className={`p-4 border-b border-border last:border-b-0 ${
              selectedTickets?.includes(ticket?.id) ? 'bg-primary/5' : ''
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <Checkbox
                  checked={selectedTickets?.includes(ticket?.id)}
                  onChange={(e) => onTicketSelect(ticket?.id, e?.target?.checked)}
                />
                <div>
                  <p className="text-sm font-medium text-primary">{ticket?.id}</p>
                  <p className="text-xs text-muted-foreground">#{getRowNumber(index)}</p>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onTicketAction('view', ticket?.id)}
                  className="h-8 w-8"
                >
                  <Icon name="Eye" size={16} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onTicketAction('edit', ticket?.id)}
                  className="h-8 w-8"
                >
                  <Icon name="Edit" size={16} />
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-medium text-foreground line-clamp-2">
                {ticket?.title}
              </h3>
              
              <div className="flex items-center space-x-4">
                <StatusBadge status={ticket?.status} />
                <PriorityBadge priority={ticket?.priority} />
              </div>

              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{ticket?.assignedAgent || 'Unassigned'}</span>
                <span>{formatDate(ticket?.createdAt)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Empty State */}
      {tickets?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Inbox" size={48} className="mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No tickets found</h3>
          <p className="text-muted-foreground">
            Try adjusting your search criteria or filters to find tickets.
          </p>
        </div>
      )}
    </div>
  );
};

export default TicketTable;