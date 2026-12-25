import React, { useState, useEffect } from 'react';

const Reports = () => {
  const [timeRange, setTimeRange] = useState('week');
  const [reportData, setReportData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Mock data for different time ranges
  const mockData = {
    week: {
      ticketStats: {
        total: 47,
        open: 18,
        inProgress: 12,
        resolved: 17,
        closed: 0
      },
      responseTime: {
        average: '2.4h',
        fastest: '10m',
        slowest: '8h'
      },
      priorityDistribution: [
        { name: 'Low', value: 12 },
        { name: 'Medium', value: 23 },
        { name: 'High', value: 9 },
        { name: 'Critical', value: 3 }
      ],
      dailyTickets: [
        { day: 'Mon', created: 8, resolved: 6 },
        { day: 'Tue', created: 10, resolved: 7 },
        { day: 'Wed', created: 12, resolved: 9 },
        { day: 'Thu', created: 7, resolved: 8 },
        { day: 'Fri', created: 6, resolved: 10 },
        { day: 'Sat', created: 2, resolved: 3 },
        { day: 'Sun', created: 2, resolved: 4 }
      ],
      topCategories: [
        { name: 'Software Issues', count: 15 },
        { name: 'Hardware Problems', count: 12 },
        { name: 'Network Issues', count: 8 },
        { name: 'Account Access', count: 7 },
        { name: 'Other', count: 5 }
      ]
    },
    month: {
      ticketStats: {
        total: 187,
        open: 42,
        inProgress: 35,
        resolved: 110,
        closed: 0
      },
      responseTime: {
        average: '3.1h',
        fastest: '8m',
        slowest: '12h'
      },
      priorityDistribution: [
        { name: 'Low', value: 48 },
        { name: 'Medium', value: 92 },
        { name: 'High', value: 36 },
        { name: 'Critical', value: 11 }
      ],
      dailyTickets: [
        { day: 'Week 1', created: 42, resolved: 38 },
        { day: 'Week 2', created: 51, resolved: 45 },
        { day: 'Week 3', created: 48, resolved: 52 },
        { day: 'Week 4', created: 46, resolved: 50 }
      ],
      topCategories: [
        { name: 'Software Issues', count: 62 },
        { name: 'Hardware Problems', count: 48 },
        { name: 'Network Issues', count: 32 },
        { name: 'Account Access', count: 28 },
        { name: 'Other', count: 17 }
      ]
    },
    year: {
      ticketStats: {
        total: 2156,
        open: 124,
        inProgress: 98,
        resolved: 1934,
        closed: 0
      },
      responseTime: {
        average: '4.2h',
        fastest: '5m',
        slowest: '24h'
      },
      priorityDistribution: [
        { name: 'Low', value: 645 },
        { name: 'Medium', value: 1076 },
        { name: 'High', value: 324 },
        { name: 'Critical', value: 111 }
      ],
      dailyTickets: [
        { day: 'Jan', created: 175, resolved: 168 },
        { day: 'Feb', created: 162, resolved: 159 },
        { day: 'Mar', created: 185, resolved: 178 },
        { day: 'Apr', created: 172, resolved: 170 },
        { day: 'May', created: 188, resolved: 182 },
        { day: 'Jun', created: 195, resolved: 190 },
        { day: 'Jul', created: 201, resolved: 195 },
        { day: 'Aug', created: 178, resolved: 174 },
        { day: 'Sep', created: 182, resolved: 178 },
        { day: 'Oct', created: 192, resolved: 186 },
        { day: 'Nov', created: 168, resolved: 164 },
        { day: 'Dec', created: 158, resolved: 154 }
      ],
      topCategories: [
        { name: 'Software Issues', count: 724 },
        { name: 'Hardware Problems', count: 586 },
        { name: 'Network Issues', count: 412 },
        { name: 'Account Access', count: 324 },
        { name: 'Other', count: 110 }
      ]
    }
  };

  useEffect(() => {
    // Simulate API call
    setIsLoading(true);
    setTimeout(() => {
      setReportData(mockData[timeRange]);
      setIsLoading(false);
    }, 800);
  }, [timeRange]);

  // Helper function to render the bar chart
  const renderBarChart = (data, keyCreated = 'created', keyResolved = 'resolved', labelKey = 'day') => {
    const maxValue = Math.max(...data.map(item => Math.max(item[keyCreated], item[keyResolved])));
    
    return (
      <div className="mt-4">
        <div className="flex text-xs text-gray-500 mb-1">
          <div className="w-1/6"></div>
          <div className="w-5/6 flex justify-between px-2">
            <span>0</span>
            <span>{Math.round(maxValue / 2)}</span>
            <span>{maxValue}</span>
          </div>
        </div>
        {data.map((item, index) => (
          <div key={index} className="flex items-center mb-3">
            <div className="w-1/6 text-sm font-medium text-gray-700 dark:text-gray-300">{item[labelKey]}</div>
            <div className="w-5/6 flex flex-col gap-1">
              <div className="flex items-center">
                <div 
                  className="bg-blue-500 h-5 rounded-sm" 
                  style={{ width: `${(item[keyCreated] / maxValue) * 100}%` }}
                ></div>
                <span className="ml-2 text-xs text-gray-600 dark:text-gray-400">{item[keyCreated]}</span>
              </div>
              <div className="flex items-center">
                <div 
                  className="bg-green-500 h-5 rounded-sm" 
                  style={{ width: `${(item[keyResolved] / maxValue) * 100}%` }}
                ></div>
                <span className="ml-2 text-xs text-gray-600 dark:text-gray-400">{item[keyResolved]}</span>
              </div>
            </div>
          </div>
        ))}
        <div className="flex justify-end mt-2 gap-4">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-blue-500 rounded-sm mr-1"></div>
            <span className="text-xs text-gray-600 dark:text-gray-400">Created</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded-sm mr-1"></div>
            <span className="text-xs text-gray-600 dark:text-gray-400">Resolved</span>
          </div>
        </div>
      </div>
    );
  };

  // Helper function to render the pie chart
  const renderPieChart = (data) => {
    const total = data.reduce((sum, item) => sum + item.value, 0);
    let cumulativePercent = 0;
    
    return (
      <div className="relative w-48 h-48 mx-auto mt-4">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {data.map((item, index) => {
            const percent = (item.value / total) * 100;
            const startPercent = cumulativePercent;
            cumulativePercent += percent;
            
            const startX = 50 + 40 * Math.cos(2 * Math.PI * startPercent / 100);
            const startY = 50 + 40 * Math.sin(2 * Math.PI * startPercent / 100);
            const endX = 50 + 40 * Math.cos(2 * Math.PI * cumulativePercent / 100);
            const endY = 50 + 40 * Math.sin(2 * Math.PI * cumulativePercent / 100);
            
            const largeArcFlag = percent > 50 ? 1 : 0;
            
            const colors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];
            
            return (
              <path
                key={index}
                d={`M 50 50 L ${startX} ${startY} A 40 40 0 ${largeArcFlag} 1 ${endX} ${endY} Z`}
                fill={colors[index % colors.length]}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-bold">{total}</div>
            <div className="text-xs text-gray-500">Total</div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Reports & Analytics</h1>
        <div className="flex space-x-2">
          <button
            onClick={() => setTimeRange('week')}
            className={`px-4 py-2 text-sm rounded-md ${
              timeRange === 'week'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
            }`}
          >
            Week
          </button>
          <button
            onClick={() => setTimeRange('month')}
            className={`px-4 py-2 text-sm rounded-md ${
              timeRange === 'month'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
            }`}
          >
            Month
          </button>
          <button
            onClick={() => setTimeRange('year')}
            className={`px-4 py-2 text-sm rounded-md ${
              timeRange === 'year'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
            }`}
          >
            Year
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Ticket Status Card */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">Ticket Status</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{reportData.ticketStats.total}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total Tickets</div>
              </div>
              <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{reportData.ticketStats.open}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Open</div>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{reportData.ticketStats.inProgress}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">In Progress</div>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">{reportData.ticketStats.resolved}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Resolved</div>
              </div>
            </div>
          </div>

          {/* Response Time Card */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">Response Time</h2>
            <div className="flex justify-between items-center mb-4">
              <div className="text-center">
                <div className="text-sm text-gray-500 dark:text-gray-400">Average</div>
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{reportData.responseTime.average}</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-500 dark:text-gray-400">Fastest</div>
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">{reportData.responseTime.fastest}</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-500 dark:text-gray-400">Slowest</div>
                <div className="text-2xl font-bold text-red-600 dark:text-red-400">{reportData.responseTime.slowest}</div>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Response Time Target: 4 hours</div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                <div 
                  className="bg-blue-600 h-2.5 rounded-full" 
                  style={{ width: '75%' }}
                ></div>
              </div>
              <div className="text-xs text-right mt-1 text-gray-500 dark:text-gray-400">75% of tickets meet target</div>
            </div>
          </div>

          {/* Priority Distribution Card */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">Priority Distribution</h2>
            {renderPieChart(reportData.priorityDistribution)}
            <div className="mt-4 grid grid-cols-2 gap-2">
              {reportData.priorityDistribution.map((item, index) => (
                <div key={index} className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-sm mr-2" 
                    style={{ backgroundColor: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'][index % 5] }}
                  ></div>
                  <span className="text-xs text-gray-600 dark:text-gray-400">
                    {item.name}: {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Ticket Volume Trend Card */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 md:col-span-2">
            <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">
              Ticket Volume Trend ({timeRange === 'week' ? 'Daily' : timeRange === 'month' ? 'Weekly' : 'Monthly'})
            </h2>
            {renderBarChart(reportData.dailyTickets)}
          </div>

          {/* Top Categories Card */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">Top Categories</h2>
            <div className="space-y-4">
              {reportData.topCategories.map((category, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-gray-700 dark:text-gray-300">{category.name}</span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">{category.count}</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full" 
                      style={{ width: `${(category.count / reportData.topCategories[0].count) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports;