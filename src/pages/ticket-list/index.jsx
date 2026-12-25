import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import FilterToolbar from './components/FilterToolbar';
import TicketTable from './components/TicketTable';
import TicketGrid from './components/TicketGrid';
import Pagination from './components/Pagination';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import { ticketsAPI } from '../../services/api';

const TicketList = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  
  // State management
  const [searchQuery, setSearchQuery] = useState(searchParams?.get('search') || '');
  const [selectedTickets, setSelectedTickets] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'grid'
  const [sortConfig, setSortConfig] = useState({ column: 'createdAt', direction: 'desc' });
  const [filters, setFilters] = useState({
    status: 'all',
    priority: 'all',
    category: 'all',
    dateFrom: '',
    dateTo: '',
    assignedAgent: 'all'
  });

  const [tickets, setTickets] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const params = {
          page: currentPage,
          limit: itemsPerPage,
        };
        if (filters.status !== 'all') params.status = filters.status;
        if (filters.priority !== 'all') params.priority = filters.priority;
        const data = await ticketsAPI.getTickets(params);
        const mapped = (data?.tickets || []).map((t) => ({
          id: t.id,
          title: t.title,
          description: t.description,
          status: t.status,
          priority: t.priority,
          category: t.category,
          assignedAgent: t.assigned_to_username || 'Unassigned',
          createdAt: t.created_at,
          updatedAt: t.updated_at,
        }));
        setTickets(mapped);
        setTotalItems(data?.pagination?.total || mapped.length);
      } catch (e) {
        setError('Failed to load tickets');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [currentPage, itemsPerPage, filters]);

  // Filter and search logic (client-side for search)
  const filteredTickets = useMemo(() => {
    let filtered = [...tickets];

    if (searchQuery?.trim()) {
      const query = searchQuery?.toLowerCase();
      filtered = filtered?.filter(ticket =>
        String(ticket?.id)?.toLowerCase()?.includes(query) ||
        ticket?.title?.toLowerCase()?.includes(query) ||
        ticket?.description?.toLowerCase()?.includes(query)
      );
    }

    return filtered;
  }, [tickets, searchQuery]);

  // Sort logic
  const sortedTickets = useMemo(() => {
    if (!sortConfig?.column) return filteredTickets;

    return [...filteredTickets]?.sort((a, b) => {
      let aValue = a?.[sortConfig?.column];
      let bValue = b?.[sortConfig?.column];

      if (!aValue && !bValue) return 0;
      if (!aValue) return 1;
      if (!bValue) return -1;

      if (sortConfig?.column?.includes('At')) {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      }

      if (typeof aValue === 'string') {
        aValue = aValue?.toLowerCase();
        bValue = bValue?.toLowerCase();
      }

      if (aValue < bValue) return sortConfig?.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig?.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredTickets, sortConfig]);

  // Pagination logic (client-side for search/sort)
  const totalPages = Math.max(1, Math.ceil((searchQuery ? filteredTickets?.length : totalItems) / itemsPerPage));
  const paginatedTickets = useMemo(() => {
    if (searchQuery) {
      const startIndex = (currentPage - 1) * itemsPerPage;
      return sortedTickets?.slice(startIndex, startIndex + itemsPerPage);
    }
    return sortedTickets;
  }, [sortedTickets, currentPage, itemsPerPage, searchQuery]);

  // Event handlers
  const handleSearchChange = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
    const newParams = new URLSearchParams(searchParams);
    if (query) newParams?.set('search', query); else newParams?.delete('search');
    setSearchParams(newParams);
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const handleSort = (newSortConfig) => {
    setSortConfig(newSortConfig);
  };

  const handleTicketSelect = (ticketId, isSelected) => {
    if (isSelected) setSelectedTickets([...selectedTickets, ticketId]);
    else setSelectedTickets(selectedTickets?.filter(id => id !== ticketId));
  };

  const handleSelectAll = (isSelected) => {
    if (isSelected) setSelectedTickets(paginatedTickets?.map(ticket => ticket?.id));
    else setSelectedTickets([]);
  };

  const handleBulkAction = (action) => {
    console.log('Bulk action:', action, 'for tickets:', selectedTickets);
    setSelectedTickets([]);
  };

  const handleExport = () => {
    console.log('Exporting tickets...');
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    setSelectedTickets([]);
  };

  const handleItemsPerPageChange = (newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
    setSelectedTickets([]);
  };

  useEffect(() => {
    setSelectedTickets([]);
  }, [filters, searchQuery]);

  return (
    <>
      <Helmet>
        <title>Ticket List - HelpDesk Mini</title>
        <meta name="description" content="Manage and track all support tickets with advanced filtering and search capabilities" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          <div className="max-w-7xl mx-auto px-6 py-8">
            {/* Page Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Support Tickets</h1>
                <p className="text-muted-foreground">
                  Manage and track all customer support requests
                </p>
              </div>
              
              <div className="mt-4 lg:mt-0">
                <Button
                  onClick={() => navigate('/ticket-create')}
                  iconName="Plus"
                  iconPosition="left"
                >
                  Create New Ticket
                </Button>
              </div>
            </div>

            {/* Filter Toolbar */}
            <FilterToolbar
              filters={filters}
              onFiltersChange={handleFiltersChange}
              searchQuery={searchQuery}
              onSearchChange={handleSearchChange}
              totalResults={searchQuery ? filteredTickets?.length : totalItems}
              onExport={handleExport}
              onBulkAction={handleBulkAction}
              selectedCount={selectedTickets?.length}
            />

            {error && (
              <div className="p-3 rounded border border-red-200 bg-red-50 text-red-700 mb-4">{error}</div>
            )}

            {/* View Mode Toggle */}
            <div className="flex justify-end mb-4">
              <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-1 flex">
                <button
                  onClick={() => setViewMode('table')}
                  className={`px-3 py-1.5 rounded-md flex items-center ${
                    viewMode === 'table' 
                      ? 'bg-white dark:bg-gray-700 shadow-sm text-blue-600 dark:text-blue-400' 
                      : 'text-gray-600 dark:text-gray-300'
                  }`}
                >
                  <Icon name="Table" className="h-4 w-4 mr-1" />
                  Table
                </button>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`px-3 py-1.5 rounded-md flex items-center ${
                    viewMode === 'grid' 
                      ? 'bg-white dark:bg-gray-700 shadow-sm text-blue-600 dark:text-blue-400' 
                      : 'text-gray-600 dark:text-gray-300'
                  }`}
                >
                  <Icon name="Grid" className="h-4 w-4 mr-1" />
                  Grid
                </button>
              </div>
            </div>
            
            {/* Tickets View (Table or Grid) */}
            {viewMode === 'table' ? (
              <TicketTable
                tickets={paginatedTickets}
                selectedTickets={selectedTickets}
                onTicketSelect={handleTicketSelect}
                onSelectAll={handleSelectAll}
                onSort={handleSort}
                sortConfig={sortConfig}
                onTicketAction={(action, id) => navigate(`/ticket-details?id=${id}`)}
                currentPage={currentPage}
                itemsPerPage={itemsPerPage}
              />
            ) : (
              <TicketGrid 
                tickets={paginatedTickets}
                selectedTickets={selectedTickets}
                onTicketSelect={handleTicketSelect}
                onTicketAction={(action, id) => navigate(`/ticket-details?id=${id}`)}
              />
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-6">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  totalItems={searchQuery ? filteredTickets?.length : totalItems}
                  itemsPerPage={itemsPerPage}
                  onPageChange={handlePageChange}
                  onItemsPerPageChange={handleItemsPerPageChange}
                />
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
};

export default TicketList;