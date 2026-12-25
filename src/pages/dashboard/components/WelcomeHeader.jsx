import React from 'react';
import Icon from '../../../components/AppIcon';

const WelcomeHeader = ({ user, currentTime }) => {
  const getGreeting = () => {
    const hour = new Date()?.getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const getRoleDisplayName = (role) => {
    switch (role) {
      case 'admin':
        return 'Administrator';
      case 'agent':
        return 'Support Agent';
      case 'customer':
        return 'Customer';
      default:
        return 'User';
    }
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'admin':
        return 'Shield';
      case 'agent':
        return 'Headphones';
      case 'customer':
        return 'User';
      default:
        return 'User';
    }
  };

  const formatDate = (date) => {
    return date?.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border border-border rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center border-2 border-primary/20">
            <Icon name={getRoleIcon(user?.role)} size={24} className="text-primary" />
          </div>
          
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              {getGreeting()}, {user?.name}!
            </h1>
            <div className="flex items-center space-x-2 mt-1">
              <span className="text-sm text-muted-foreground">
                {getRoleDisplayName(user?.role)}
              </span>
              <span className="text-muted-foreground">•</span>
              <span className="text-sm text-muted-foreground">
                {formatDate(currentTime)}
              </span>
            </div>
          </div>
        </div>
        
        <div className="hidden md:flex items-center space-x-4">
          <div className="text-right">
            <p className="text-sm font-medium text-foreground">
              {currentTime?.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
              })}
            </p>
            <p className="text-xs text-muted-foreground">
              Local Time
            </p>
          </div>
          
          <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center border border-success/20">
            <Icon name="Clock" size={20} className="text-success" />
          </div>
        </div>
      </div>
      <div className="mt-4 flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span className="text-sm text-muted-foreground">System Online</span>
        </div>
        
        <div className="flex items-center space-x-2">
          <Icon name="Wifi" size={16} className="text-success" />
          <span className="text-sm text-muted-foreground">Connected</span>
        </div>
        
        <div className="flex items-center space-x-2">
          <Icon name="Database" size={16} className="text-primary" />
          <span className="text-sm text-muted-foreground">Data Synced</span>
        </div>
      </div>
    </div>
  );
};

export default WelcomeHeader;