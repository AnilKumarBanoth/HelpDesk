import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import MetricCard from './components/MetricCard';
import PriorityTicketTable from './components/PriorityTicketTable';
import QuickActions from './components/QuickActions';
import ActivityFeed from './components/ActivityFeed';
import Hero from '../../components/ui/Hero';
import NotificationDemo from '../../components/NotificationDemo';
import { useMemo } from 'react';
import { ticketsAPI } from '../../services/api';

const Dashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [userRole, setUserRole] = useState('agent');
  const [authUser, setAuthUser] = useState(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('user');
      if (stored) {
        const u = JSON.parse(stored);
        setAuthUser(u);
        if (u?.role) setUserRole(u.role);
      }
    } catch (_) {}
  }, []);

  // Mock user data from authenticated user
  const mockUser = {
    id: authUser?.id || 1,
    name: authUser?.username || 'User',
    email: authUser?.email || 'user@example.com',
    role: userRole,
    avatar: "/assets/images/no_image.png"
  };

  // Mock metrics data based on user role
  const getMetricsForRole = (role) => {
    switch (role) {
      case 'customer':
        return [
          { title: 'My Tickets', value: '12', change: '+2 this week', changeType: 'increase', icon: 'Ticket', color: 'primary' },
          { title: 'Open Tickets', value: '3', change: '-1 from last week', changeType: 'decrease', icon: 'AlertCircle', color: 'warning' },
          { title: 'Resolved Tickets', value: '9', change: '+3 this month', changeType: 'increase', icon: 'CheckCircle', color: 'success' },
          { title: 'Avg Response Time', value: '2.4h', change: 'Within SLA', changeType: 'neutral', icon: 'Clock', color: 'primary' }
        ];
      case 'agent':
        return [
          { title: 'Assigned Tickets', value: '24', change: '+5 today', changeType: 'increase', icon: 'UserCheck', color: 'primary' },
          { title: 'Open Tickets', value: '18', change: '-2 from yesterday', changeType: 'decrease', icon: 'AlertCircle', color: 'warning' },
          { title: 'Resolved Today', value: '6', change: '+2 from yesterday', changeType: 'increase', icon: 'CheckCircle', color: 'success' },
          { title: 'Avg Response Time', value: '1.8h', change: '15% faster', changeType: 'increase', icon: 'Clock', color: 'success' }
        ];
      case 'admin':
        return [
          { title: 'Total Tickets', value: '1,247', change: '+89 this week', changeType: 'increase', icon: 'BarChart3', color: 'primary' },
          { title: 'Open Tickets', value: '156', change: '-12 from last week', changeType: 'decrease', icon: 'AlertCircle', color: 'warning' },
          { title: 'SLA Compliance', value: '94.2%', change: '+2.1% this month', changeType: 'increase', icon: 'Target', color: 'success' },
          { title: 'Avg Resolution Time', value: '4.2h', change: '8% improvement', changeType: 'increase', icon: 'Clock', color: 'success' }
        ];
      default:
        return [];
    }
  };

  const [recentTickets, setRecentTickets] = useState([]);
  const [loadingRecent, setLoadingRecent] = useState(true);
  const [recentError, setRecentError] = useState('');

  useEffect(() => {
    const loadRecent = async () => {
      setLoadingRecent(true);
      setRecentError('');
      try {
        const data = await ticketsAPI.getTickets({ page: 1, limit: 5 });
        const mapped = (data.tickets || []).map(t => ({
          id: t.id,
          subject: t.title,
          description: t.description,
          priority: t.priority?.charAt(0)?.toUpperCase() + t.priority?.slice(1),
          status: t.status?.charAt(0)?.toUpperCase() + t.status?.slice(1)?.replace('-', ' '),
          assignedTo: t.assigned_to_username || 'Unassigned',
          lastUpdated: t.updated_at,
          customer: t.created_by_username || 'User'
        }));
        setRecentTickets(mapped);
      } catch (e) {
        setRecentError('Failed to load recent tickets');
      } finally {
        setLoadingRecent(false);
      }
    };
    loadRecent();
  }, []);

  // Mock activity feed data
  const mockActivities = [
    {
      id: 1,
      type: 'ticket_created',
      title: 'New urgent ticket created',
      description: 'Critical system outage reported by Acme Corp',
      ticketId: 'HD-2024-001',
      priority: 'Urgent',
      user: 'System',
      timestamp: new Date(Date.now() - 300000)
    },
    {
      id: 2,
      type: 'ticket_assigned',
      title: 'Ticket assigned to agent',
      description: 'Payment processing issue assigned to Sarah Johnson',
      ticketId: 'HD-2024-002',
      priority: 'High',
      user: 'Admin',
      timestamp: new Date(Date.now() - 600000)
    },
    {
      id: 3,
      type: 'comment_added',
      title: 'New comment added',
      description: 'Customer provided additional details about the mobile app crash',
      ticketId: 'HD-2024-004',
      priority: 'Medium',
      user: 'Lisa Chen',
      timestamp: new Date(Date.now() - 900000)
    },
    {
      id: 4,
      type: 'status_changed',
      title: 'Ticket status updated',
      description: 'Email notification issue moved to In-Progress',
      ticketId: 'HD-2024-003',
      priority: 'High',
      user: 'Mike Wilson',
      timestamp: new Date(Date.now() - 1200000)
    },
    {
      id: 5,
      type: 'ticket_resolved',
      title: 'Ticket resolved',
      description: 'Login authentication issue successfully resolved',
      ticketId: 'HD-2024-006',
      priority: 'Medium',
      user: 'John Smith',
      timestamp: new Date(Date.now() - 1800000)
    },
    {
      id: 6,
      type: 'priority_changed',
      title: 'Priority escalated',
      description: 'Database performance issue escalated to High priority',
      ticketId: 'HD-2024-005',
      priority: 'High',
      user: 'System',
      timestamp: new Date(Date.now() - 2400000)
    },
    {
      id: 7,
      type: 'ticket_assigned',
      title: 'Bulk assignment completed',
      description: '5 tickets assigned to available agents',
      user: 'Admin',
      timestamp: new Date(Date.now() - 3600000)
    },
    {
      id: 8,
      type: 'ticket_closed',
      title: 'Ticket closed',
      description: 'User account access issue resolved and closed',
      ticketId: 'HD-2024-007',
      user: 'Sarah Johnson',
      timestamp: new Date(Date.now() - 4800000)
    }
  ];

  // Update current time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  // Filter tickets based on user role
  const filteredTickets = useMemo(() => {
    const src = recentTickets;
    if (userRole === 'customer') {
      return src?.slice(0, 3);
    }
    return src;
  }, [recentTickets, userRole]);

  // Filter activities based on user role
  const getFilteredActivities = () => {
    if (userRole === 'customer') {
      return mockActivities?.filter(activity => 
        activity?.ticketId && ['HD-2024-001', 'HD-2024-004', 'HD-2024-006']?.includes(activity?.ticketId)
      )?.slice(0, 5);
    }
    return mockActivities;
  };

  const metrics = getMetricsForRole(userRole);
  const filteredActivities = getFilteredActivities();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Welcome Header */}
          <Hero user={mockUser} />

          {/* Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {metrics?.map((metric, index) => (
              <MetricCard
                key={index}
                title={metric?.title}
                value={metric?.value}
                change={metric?.change}
                changeType={metric?.changeType}
                icon={metric?.icon}
                color={metric?.color}
              />
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Priority Tickets */}
            <div className="lg:col-span-2">
              {loadingRecent ? (
                <div className="bg-card border border-border rounded-lg p-6 text-muted-foreground">Loading recent tickets...</div>
              ) : recentError ? (
                <div className="bg-card border border-border rounded-lg p-6 text-error">{recentError}</div>
              ) : (
                <PriorityTicketTable 
                  tickets={filteredTickets} 
                  userRole={userRole}
                />
              )}
            </div>

            {/* Right Column - Quick Actions & Activity Feed */}
            <div className="space-y-8">
              <NotificationDemo />
              <QuickActions userRole={userRole} />
              <ActivityFeed activities={filteredActivities} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;