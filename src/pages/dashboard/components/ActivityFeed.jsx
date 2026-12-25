import React from 'react';
import Icon from '../../../components/AppIcon';

const ActivityFeed = ({ activities }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'ticket_created':
        return { icon: 'Plus', color: 'text-success' };
      case 'ticket_updated':
        return { icon: 'Edit', color: 'text-primary' };
      case 'ticket_assigned':
        return { icon: 'UserCheck', color: 'text-warning' };
      case 'ticket_resolved':
        return { icon: 'CheckCircle', color: 'text-success' };
      case 'ticket_closed':
        return { icon: 'XCircle', color: 'text-muted-foreground' };
      case 'comment_added':
        return { icon: 'MessageCircle', color: 'text-primary' };
      case 'priority_changed':
        return { icon: 'AlertTriangle', color: 'text-warning' };
      case 'status_changed':
        return { icon: 'RefreshCw', color: 'text-primary' };
      default:
        return { icon: 'Activity', color: 'text-muted-foreground' };
    }
  };

  const formatTimeAgo = (date) => {
    const now = new Date();
    const activityDate = new Date(date);
    const diffInMinutes = Math.floor((now - activityDate) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const getPriorityColor = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'urgent':
        return 'text-error';
      case 'high':
        return 'text-warning';
      case 'medium':
        return 'text-primary';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-soft">
      <div className="p-6 border-b border-border">
        <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
      </div>
      <div className="max-h-96 overflow-y-auto">
        {activities?.length === 0 ? (
          <div className="p-6 text-center">
            <Icon name="Activity" size={48} className="text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">No recent activity</p>
          </div>
        ) : (
          <div className="p-6 space-y-4">
            {activities?.map((activity, index) => {
              const { icon, color } = getActivityIcon(activity?.type);
              
              return (
                <div key={activity?.id} className="flex items-start space-x-3">
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full bg-muted flex items-center justify-center ${color}`}>
                    <Icon name={icon} size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-foreground">
                        {activity?.title}
                      </p>
                      <span className="text-xs text-muted-foreground flex-shrink-0">
                        {formatTimeAgo(activity?.timestamp)}
                      </span>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mt-1">
                      {activity?.description}
                    </p>
                    
                    {activity?.ticketId && (
                      <div className="flex items-center space-x-2 mt-2">
                        <span className="text-xs bg-muted px-2 py-1 rounded text-muted-foreground">
                          {activity?.ticketId}
                        </span>
                        {activity?.priority && (
                          <span className={`text-xs font-medium ${getPriorityColor(activity?.priority)}`}>
                            {activity?.priority} Priority
                          </span>
                        )}
                      </div>
                    )}
                    
                    {activity?.user && (
                      <div className="flex items-center space-x-2 mt-2">
                        <div className="w-4 h-4 bg-muted rounded-full flex items-center justify-center">
                          <Icon name="User" size={10} />
                        </div>
                        <span className="text-xs text-muted-foreground">
                          by {activity?.user}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      <div className="p-4 border-t border-border">
        <button className="text-sm text-primary hover:text-primary/80 transition-smooth w-full text-center">
          View All Activity
        </button>
      </div>
    </div>
  );
};

export default ActivityFeed;