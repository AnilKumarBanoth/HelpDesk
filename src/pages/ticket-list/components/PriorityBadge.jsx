import React from 'react';
import Icon from '../../../components/AppIcon';

const PriorityBadge = ({ priority, size = 'default' }) => {
  const getPriorityConfig = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'urgent':
        return {
          label: 'Urgent',
          className: 'bg-red-100 text-red-800 border-red-200',
          icon: 'AlertTriangle',
          iconColor: '#DC2626'
        };
      case 'high':
        return {
          label: 'High',
          className: 'bg-orange-100 text-orange-800 border-orange-200',
          icon: 'ArrowUp',
          iconColor: '#EA580C'
        };
      case 'medium':
        return {
          label: 'Medium',
          className: 'bg-yellow-100 text-yellow-800 border-yellow-200',
          icon: 'Minus',
          iconColor: '#CA8A04'
        };
      case 'low':
        return {
          label: 'Low',
          className: 'bg-green-100 text-green-800 border-green-200',
          icon: 'ArrowDown',
          iconColor: '#059669'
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

  const config = getPriorityConfig(priority);
  const sizeClasses = size === 'sm' ? 'px-2 py-1 text-xs' : 'px-3 py-1 text-sm';
  const iconSize = size === 'sm' ? 12 : 14;

  return (
    <span className={`inline-flex items-center space-x-1 ${sizeClasses} font-medium rounded-full border ${config?.className}`}>
      <Icon name={config?.icon} size={iconSize} color={config?.iconColor} />
      <span>{config?.label}</span>
    </span>
  );
};

export default PriorityBadge;