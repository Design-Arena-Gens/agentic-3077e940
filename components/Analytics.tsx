'use client';

import { useState } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Calendar } from 'lucide-react';

export default function Analytics() {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d');

  const emailPerformanceData = [
    { date: 'Week 1', sent: 4000, opened: 2400, clicked: 800, conversions: 160 },
    { date: 'Week 2', sent: 4200, opened: 2600, clicked: 900, conversions: 180 },
    { date: 'Week 3', sent: 3800, opened: 2200, clicked: 750, conversions: 150 },
    { date: 'Week 4', sent: 4500, opened: 2800, clicked: 950, conversions: 190 },
  ];

  const channelData = [
    { name: 'Email', value: 45, color: '#8b5cf6' },
    { name: 'Social Media', value: 30, color: '#3b82f6' },
    { name: 'SMS', value: 15, color: '#10b981' },
    { name: 'Push', value: 10, color: '#f59e0b' },
  ];

  const conversionFunnelData = [
    { stage: 'Sent', count: 16500, percentage: 100 },
    { stage: 'Delivered', count: 16000, percentage: 97 },
    { stage: 'Opened', count: 10000, percentage: 62.5 },
    { stage: 'Clicked', count: 3400, percentage: 21.3 },
    { stage: 'Converted', count: 680, percentage: 4.2 },
  ];

  const topCampaigns = [
    { name: 'Summer Sale', conversions: 432, revenue: 21600, roi: 340 },
    { name: 'Product Launch', conversions: 850, revenue: 42500, roi: 425 },
    { name: 'Newsletter Q4', conversions: 180, revenue: 9000, roi: 180 },
    { name: 'Black Friday', conversions: 1200, revenue: 60000, roi: 600 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Analytics & Reporting</h2>
          <p className="text-gray-400 mt-1">Track performance across all your campaigns</p>
        </div>
        <div className="flex space-x-2">
          {(['7d', '30d', '90d'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                timeRange === range
                  ? 'bg-purple-600 text-white'
                  : 'bg-slate-700/50 text-gray-300 hover:bg-slate-700'
              }`}
            >
              {range === '7d' ? '7 Days' : range === '30d' ? '30 Days' : '90 Days'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-700/50 rounded-lg p-4 border border-purple-500/20">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-400 text-sm">Total Revenue</p>
            <TrendingUp className="h-4 w-4 text-green-400" />
          </div>
          <p className="text-3xl font-bold text-white">$133,100</p>
          <p className="text-sm text-green-400 mt-1">+12.5% from last period</p>
        </div>
        <div className="bg-slate-700/50 rounded-lg p-4 border border-purple-500/20">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-400 text-sm">Avg. Open Rate</p>
            <TrendingUp className="h-4 w-4 text-green-400" />
          </div>
          <p className="text-3xl font-bold text-white">62.5%</p>
          <p className="text-sm text-green-400 mt-1">+3.2% from last period</p>
        </div>
        <div className="bg-slate-700/50 rounded-lg p-4 border border-purple-500/20">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-400 text-sm">Conversion Rate</p>
            <TrendingDown className="h-4 w-4 text-red-400" />
          </div>
          <p className="text-3xl font-bold text-white">4.2%</p>
          <p className="text-sm text-red-400 mt-1">-0.8% from last period</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-700/50 rounded-lg p-6 border border-purple-500/20">
          <h3 className="text-lg font-semibold text-white mb-4">Email Performance Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={emailPerformanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="date" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #8b5cf6',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="sent" stroke="#8b5cf6" strokeWidth={2} />
              <Line type="monotone" dataKey="opened" stroke="#3b82f6" strokeWidth={2} />
              <Line type="monotone" dataKey="clicked" stroke="#10b981" strokeWidth={2} />
              <Line type="monotone" dataKey="conversions" stroke="#f59e0b" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-slate-700/50 rounded-lg p-6 border border-purple-500/20">
          <h3 className="text-lg font-semibold text-white mb-4">Channel Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={channelData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {channelData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #8b5cf6',
                  borderRadius: '8px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-700/50 rounded-lg p-6 border border-purple-500/20">
          <h3 className="text-lg font-semibold text-white mb-4">Conversion Funnel</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={conversionFunnelData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis type="number" stroke="#9ca3af" />
              <YAxis dataKey="stage" type="category" stroke="#9ca3af" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #8b5cf6',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="count" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-slate-700/50 rounded-lg p-6 border border-purple-500/20">
          <h3 className="text-lg font-semibold text-white mb-4">Top Performing Campaigns</h3>
          <div className="space-y-3">
            {topCampaigns.map((campaign, index) => (
              <div
                key={index}
                className="p-4 bg-slate-800/50 rounded-lg border border-purple-500/20"
              >
                <div className="flex items-center justify-between mb-2">
                  <p className="text-white font-medium">{campaign.name}</p>
                  <span className="px-2 py-1 text-xs rounded-full bg-green-500/20 text-green-400">
                    {campaign.roi}% ROI
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-400">Conversions</p>
                    <p className="text-white font-semibold">{campaign.conversions}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Revenue</p>
                    <p className="text-white font-semibold">${campaign.revenue.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-slate-700/50 rounded-lg p-6 border border-purple-500/20">
        <h3 className="text-lg font-semibold text-white mb-4">Key Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-green-500/10 rounded-lg border border-green-500/20">
            <div className="flex items-start space-x-3">
              <TrendingUp className="h-5 w-5 text-green-400 mt-0.5" />
              <div>
                <p className="text-white font-medium">Strong Email Performance</p>
                <p className="text-sm text-gray-400 mt-1">
                  Your email open rates are 15% above industry average. Keep up the great subject lines!
                </p>
              </div>
            </div>
          </div>
          <div className="p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
            <div className="flex items-start space-x-3">
              <Calendar className="h-5 w-5 text-blue-400 mt-0.5" />
              <div>
                <p className="text-white font-medium">Best Send Time</p>
                <p className="text-sm text-gray-400 mt-1">
                  Tuesday at 10 AM shows the highest engagement rates for your audience.
                </p>
              </div>
            </div>
          </div>
          <div className="p-4 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
            <div className="flex items-start space-x-3">
              <TrendingDown className="h-5 w-5 text-yellow-400 mt-0.5" />
              <div>
                <p className="text-white font-medium">Attention Needed</p>
                <p className="text-sm text-gray-400 mt-1">
                  Social media engagement has dropped 8% this week. Consider refreshing your content strategy.
                </p>
              </div>
            </div>
          </div>
          <div className="p-4 bg-purple-500/10 rounded-lg border border-purple-500/20">
            <div className="flex items-start space-x-3">
              <TrendingUp className="h-5 w-5 text-purple-400 mt-0.5" />
              <div>
                <p className="text-white font-medium">Growing Audience</p>
                <p className="text-sm text-gray-400 mt-1">
                  Your subscriber list has grown by 23% this month. Great job on lead generation!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
