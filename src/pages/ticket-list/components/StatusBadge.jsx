import React from 'react';
import Icon from '../../../components/AppIcon';

const StatusBadge = ({ status, size = 'default' }) => {
  const getStatusConfig = (status) => {
    switch (status?.toLowerCase()) {
      case 'open':
        return {
          label: 'Open',
          className: 'bg-blue-100 text-blue-800 border-blue-200',
          icon: 'Circle',
          iconColor: '#2563EB'
        };
      case 'in-progress':
        return {
          label: 'In Progress',
          className: 'bg-amber-100 text-amber-800 border-amber-200',
          icon: 'Clock',
          iconColor: '#D97706'
        };
      case 'resolved':
        return {
          label: 'Resolved',
          className: 'bg-green-100 text-green-800 border-green-200',
          icon: 'CheckCircle',
          iconColor: '#059669'
        };
      case 'closed':
        return {
          label: 'Closed',
          className: 'bg-gray-100 text-gray-800 border-gray-200',
          icon: 'XCircle',
          iconColor: '#6B7280'
        };
      default:
        return {
          label: 'Unknown',
          className: 'bg-gray-100 text-gray-800 border-gray-200',
          icon: 'HelpCircle',
          iconColor: '#6B7280'
        };
    }
  };

  const config = getStatusConfig(status);
  const sizeClasses = size === 'sm' ? 'px-2 py-1 text-xs' : 'px-3 py-1 text-sm';
  const iconSize = size === 'sm' ? 12 : 14;

  return (
    <span className={`inline-flex items-center space-x-1 ${sizeClasses} font-medium rounded-full border ${config?.className}`}>
      <Icon name={config?.icon} size={iconSize} color={config?.iconColor} />
      <span>{config?.label}</span>
    </span>
  );
};

export default StatusBadge;