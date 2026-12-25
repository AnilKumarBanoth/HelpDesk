import React from 'react';
import Icon from '../../../components/AppIcon';

const WelcomeHeader = () => {
  return (
    <div className="text-center mb-8">
      {/* Logo */}
      <div className="flex items-center justify-center mb-6">
        <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-soft">
          <Icon name="Headphones" size={28} color="white" />
        </div>
      </div>

      {/* Welcome Text */}
      <h1 className="text-3xl font-semibold text-foreground mb-2">
        Welcome Back
      </h1>
      <p className="text-muted-foreground text-base">
        Sign in to your HelpDesk Mini account
      </p>

      {/* Demo Credentials Info */}
      <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
        <div className="flex items-start space-x-2">
          <Icon name="Info" size={16} className="text-primary mt-0.5" />
          <div className="text-left">
            <p className="text-sm font-medium text-primary mb-2">Demo Credentials</p>
            <div className="space-y-1 text-xs text-muted-foreground">
              <p><strong>Admin:</strong> admin@helpdesk.com / admin123</p>
              <p><strong>Agent:</strong> agent@helpdesk.com / agent123</p>
              <p><strong>Customer:</strong> customer@helpdesk.com / customer123</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeHeader;