import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const FilterToolbar = ({ 
  filters, 
  onFiltersChange, 
  searchQuery, 
  onSearchChange, 
  totalResults,
  onExport,
  onBulkAction,
  selectedCount 
}) => {
  const [isFiltersExpanded, setIsFiltersExpanded] = useState(false);

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'open', label: 'Open' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'resolved', label: 'Resolved' },
    { value: 'closed', label: 'Closed' }
  ];

  const priorityOptions = [
    { value: 'all', label: 'All Priorities' },
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
    { value: 'urgent', label: 'Urgent' }
  ];

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'technical', label: 'Technical Support' },
    { value: 'billing', label: 'Billing & Payment' },
    { value: 'account', label: 'Account Management' },
    { value: 'feature', label: 'Feature Request' },
    { value: 'bug', label: 'Bug Report' },
    { value: 'general', label: 'General Inquiry' }
  ];

  const bulkActionOptions = [
    { value: 'status-open', label: 'Mark as Open' },
    { value: 'status-in-progress', label: 'Mark as In Progress' },
    { value: 'status-resolved', label: 'Mark as Resolved' },
    { value: 'status-closed', label: 'Mark as Closed' },
    { value: 'assign', label: 'Assign to Agent' },
    { value: 'export', label: 'Export Selected' }
  ];

  const handleFilterChange = (key, value) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const handleBulkActionSelect = (action) => {
    onBulkAction(action);
  };

  const clearAllFilters = () => {
    onFiltersChange({
      status: 'all',
      priority: 'all',
      category: 'all',
      dateFrom: '',
      dateTo: '',
      assignedAgent: 'all'
    });
    onSearchChange('');
  };

  const hasActiveFilters = filters?.status !== 'all' || 
                          filters?.priority !== 'all' || 
                          filters?.category !== 'all' || 
                          filters?.dateFrom || 
                          filters?.dateTo || 
                          searchQuery;

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      {/* Search and Quick Actions Row */}
      <div className="flex flex-col lg:flex-row gap-4 mb-4">
        {/* Search Bar */}
        <div className="flex-1">
          <div className="relative">
            <Input
              type="search"
              placeholder="Search tickets by ID, title, or description..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e?.target?.value)}
              className="pl-10"
            />
            <Icon 
              name="Search" 
              size={20} 
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
            />
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => setIsFiltersExpanded(!isFiltersExpanded)}
            iconName={isFiltersExpanded ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
          >
            Filters
          </Button>
          
          <Button
            variant="outline"
            onClick={onExport}
            iconName="Download"
            iconPosition="left"
          >
            Export
          </Button>

          {selectedCount > 0 && (
            <Select
              placeholder={`Bulk Actions (${selectedCount})`}
              options={bulkActionOptions}
              value=""
              onChange={handleBulkActionSelect}
              className="min-w-48"
            />
          )}
        </div>
      </div>
      {/* Expandable Filters */}
      {isFiltersExpanded && (
        <div className="border-t border-border pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Select
              label="Status"
              options={statusOptions}
              value={filters?.status}
              onChange={(value) => handleFilterChange('status', value)}
            />

            <Select
              label="Priority"
              options={priorityOptions}
              value={filters?.priority}
              onChange={(value) => handleFilterChange('priority', value)}
            />

            <Select
              label="Category"
              options={categoryOptions}
              value={filters?.category}
              onChange={(value) => handleFilterChange('category', value)}
            />

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Date Range</label>
              <div className="flex gap-2">
                <Input
                  type="date"
                  value={filters?.dateFrom}
                  onChange={(e) => handleFilterChange('dateFrom', e?.target?.value)}
                  className="flex-1"
                />
                <Input
                  type="date"
                  value={filters?.dateTo}
                  onChange={(e) => handleFilterChange('dateTo', e?.target?.value)}
                  className="flex-1"
                />
              </div>
            </div>
          </div>

          {/* Filter Actions */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
            <div className="text-sm text-muted-foreground">
              {totalResults} tickets found
              {hasActiveFilters && (
                <span className="ml-2">
                  • Filters applied
                </span>
              )}
            </div>
            
            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAllFilters}
                iconName="X"
                iconPosition="left"
              >
                Clear All Filters
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterToolbar;