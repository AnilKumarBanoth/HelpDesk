import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const TicketSidebar = ({ ticket, slaInfo, relatedTickets, onEscalate }) => {
  const getSLAStatus = (sla) => {
    const now = new Date();
    const deadline = new Date(sla.deadline);
    const hoursRemaining = (deadline - now) / (1000 * 60 * 60);
    
    if (hoursRemaining < 0) {
      return { status: 'overdue', color: 'text-red-600', bgColor: 'bg-red-100' };
    } else if (hoursRemaining < 2) {
      return { status: 'critical', color: 'text-orange-600', bgColor: 'bg-orange-100' };
    } else if (hoursRemaining < 8) {
      return { status: 'warning', color: 'text-yellow-600', bgColor: 'bg-yellow-100' };
    } else {
      return { status: 'good', color: 'text-green-600', bgColor: 'bg-green-100' };
    }
  };

  const slaStatus = getSLAStatus(slaInfo);
  const progressPercentage = Math.max(0, Math.min(100, ((new Date() - new Date(slaInfo.startTime)) / (new Date(slaInfo.deadline) - new Date(slaInfo.startTime))) * 100));

  return (
    <div className="space-y-6">
      {/* Customer Information */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h3 className="text-lg font-semibold text-foreground mb-4">Customer Information</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            {ticket?.customer?.avatar ? (
              <Image 
                src={ticket?.customer?.avatar} 
                alt={ticket?.customer?.name}
                className="w-10 h-10 rounded-full"
              />
            ) : (
              <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                <Icon name="User" size={20} className="text-muted-foreground" />
              </div>
            )}
            <div>
              <p className="font-medium text-foreground">{ticket?.customer?.name}</p>
              <p className="text-sm text-muted-foreground">{ticket?.customer?.email}</p>
            </div>
          </div>
          
          <div className="space-y-2 text-sm">
            <div className="flex items-center space-x-2">
              <Icon name="Phone" size={16} className="text-muted-foreground" />
              <span className="text-foreground">{ticket?.customer?.phone}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Building" size={16} className="text-muted-foreground" />
              <span className="text-foreground">{ticket?.customer?.company}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="MapPin" size={16} className="text-muted-foreground" />
              <span className="text-foreground">{ticket?.customer?.location}</span>
            </div>
          </div>
        </div>
      </div>
      {/* SLA Tracking */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h3 className="text-lg font-semibold text-foreground mb-4">SLA Tracking</h3>
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">Response Time</span>
              <span className={`text-sm font-medium ${slaStatus?.color}`}>
                {slaStatus?.status?.charAt(0)?.toUpperCase() + slaStatus?.status?.slice(1)}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-300 ${
                  slaStatus?.status === 'overdue' ? 'bg-red-500' :
                  slaStatus?.status === 'critical' ? 'bg-orange-500' :
                  slaStatus?.status === 'warning' ? 'bg-yellow-500' : 'bg-green-500'
                }`}
                style={{ width: `${Math.min(100, progressPercentage)}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>Started: {new Date(slaInfo.startTime)?.toLocaleDateString()}</span>
              <span>Due: {new Date(slaInfo.deadline)?.toLocaleDateString()}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Target Response</p>
              <p className="font-medium text-foreground">{slaInfo?.targetResponse}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Target Resolution</p>
              <p className="font-medium text-foreground">{slaInfo?.targetResolution}</p>
            </div>
          </div>
        </div>
      </div>
      {/* Escalation History */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h3 className="text-lg font-semibold text-foreground mb-4">Escalation</h3>
        <div className="space-y-3">
          {ticket?.escalationHistory && ticket?.escalationHistory?.length > 0 ? (
            ticket?.escalationHistory?.map((escalation, index) => (
              <div key={index} className="flex items-start space-x-2 text-sm">
                <Icon name="ArrowUp" size={16} className="text-orange-600 mt-0.5" />
                <div>
                  <p className="text-foreground">{escalation?.reason}</p>
                  <p className="text-muted-foreground">
                    {escalation?.escalatedBy} • {new Date(escalation.timestamp)?.toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">No escalations yet</p>
          )}
          
          <Button
            variant="outline"
            size="sm"
            fullWidth
            onClick={onEscalate}
            className="mt-3"
          >
            <Icon name="ArrowUp" size={16} className="mr-2" />
            Escalate Ticket
          </Button>
        </div>
      </div>
      {/* Related Tickets */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h3 className="text-lg font-semibold text-foreground mb-4">Related Tickets</h3>
        <div className="space-y-3">
          {relatedTickets?.length > 0 ? (
            relatedTickets?.map((relatedTicket) => (
              <div key={relatedTicket?.id} className="p-3 bg-muted rounded-lg hover:bg-muted/80 transition-smooth cursor-pointer">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-foreground">#{relatedTicket?.id}</span>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                    relatedTicket?.status === 'resolved' ? 'bg-green-100 text-green-800' :
                    relatedTicket?.status === 'in-progress'? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'
                  }`}>
                    {relatedTicket?.status}
                  </span>
                </div>
                <p className="text-sm text-foreground line-clamp-2">{relatedTicket?.title}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {new Date(relatedTicket.createdAt)?.toLocaleDateString()}
                </p>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">No related tickets found</p>
          )}
        </div>
      </div>
      {/* Quick Actions */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
        <div className="space-y-2">
          <Button variant="outline" size="sm" fullWidth>
            <Icon name="Copy" size={16} className="mr-2" />
            Copy Ticket Link
          </Button>
          <Button variant="outline" size="sm" fullWidth>
            <Icon name="Download" size={16} className="mr-2" />
            Export Ticket
          </Button>
          <Button variant="outline" size="sm" fullWidth>
            <Icon name="Mail" size={16} className="mr-2" />
            Email Customer
          </Button>
          <Button variant="outline" size="sm" fullWidth>
            <Icon name="Archive" size={16} className="mr-2" />
            Archive Ticket
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TicketSidebar;