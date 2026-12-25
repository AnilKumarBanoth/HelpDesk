import React from 'react';
import TicketCard from './TicketCard';

const TicketGrid = ({ tickets, onSelectTicket, selectedTickets }) => {
  if (!tickets || tickets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-400 dark:text-gray-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">No tickets found</h3>
        <p className="text-gray-500 dark:text-gray-400 text-center max-w-md">
          There are no tickets matching your current filters. Try adjusting your search criteria or create a new ticket.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {tickets.map(ticket => (
        <TicketCard 
          key={ticket.id} 
          ticket={ticket} 
          isSelected={selectedTickets.includes(ticket.id)}
          onSelect={() => onSelectTicket(ticket.id)}
        />
      ))}
    </div>
  );
};

export default TicketGrid;