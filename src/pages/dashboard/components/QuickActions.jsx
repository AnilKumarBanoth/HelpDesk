import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const QuickActions = ({ userRole }) => {
  const navigate = useNavigate();

  const getActionsForRole = () => {
    switch (userRole) {
      case 'customer':
        return [
          {
            label: 'Create New Ticket',
            icon: 'Plus',
            variant: 'default',
            action: () => navigate('/ticket-create'),
            description: 'Submit a new support request'
          },
          {
            label: 'My Tickets',
            icon: 'List',
            variant: 'outline',
            action: () => navigate('/ticket-list'),
            description: 'View all your tickets'
          }
        ];
      case 'agent':
        return [
          {
            label: 'View All Tickets',
            icon: 'List',
            variant: 'default',
            action: () => navigate('/ticket-list'),
            description: 'Manage assigned tickets'
          },
          {
            label: 'Urgent Tickets',
            icon: 'AlertTriangle',
            variant: 'destructive',
            action: () => navigate('/ticket-list?priority=urgent'),
            description: 'Handle urgent issues'
          },
          {
            label: 'Create Ticket',
            icon: 'Plus',
            variant: 'outline',
            action: () => navigate('/ticket-create'),
            description: 'Create ticket for customer'
          }
        ];
      case 'admin':
        return [
          {
            label: 'Manage All Tickets',
            icon: 'Settings',
            variant: 'default',
            action: () => navigate('/ticket-list'),
            description: 'System-wide ticket management'
          },
          {
            label: 'SLA Violations',
            icon: 'Clock',
            variant: 'warning',
            action: () => navigate('/ticket-list?sla=violated'),
            description: 'Review SLA breaches'
          },
          {
            label: 'Team Analytics',
            icon: 'BarChart3',
            variant: 'outline',
            action: () => navigate('/dashboard'),
            description: 'View performance metrics'
          },
          {
            label: 'Create Ticket',
            icon: 'Plus',
            variant: 'secondary',
            action: () => navigate('/ticket-create'),
            description: 'Create new ticket'
          }
        ];
      default:
        return [];
    }
  };

  const actions = getActionsForRole();

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-soft">
      <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
        {actions?.map((action, index) => (
          <div key={index} className="group">
            <Button
              variant={action?.variant}
              onClick={action?.action}
              className="w-full justify-start h-auto p-4 flex-col items-start space-y-2"
            >
              <div className="flex items-center space-x-3 w-full">
                <div className="flex-shrink-0">
                  <Icon name={action?.icon} size={20} />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-medium">{action?.label}</p>
                  <p className="text-xs opacity-80 mt-1">{action?.description}</p>
                </div>
              </div>
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;