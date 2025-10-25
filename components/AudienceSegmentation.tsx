'use client';

import { useState } from 'react';
import { Users, Plus, Edit, Trash2, Filter, TrendingUp, Mail, DollarSign } from 'lucide-react';

interface Segment {
  id: string;
  name: string;
  description: string;
  criteria: string[];
  size: number;
  engagement: number;
  revenue: number;
  color: string;
}

export default function AudienceSegmentation() {
  const [segments, setSegments] = useState<Segment[]>([
    {
      id: '1',
      name: 'High-Value Customers',
      description: 'Customers with lifetime value over $1000',
      criteria: ['Purchase history > $1000', 'Active in last 30 days'],
      size: 2450,
      engagement: 85,
      revenue: 245000,
      color: 'purple',
    },
    {
      id: '2',
      name: 'New Subscribers',
      description: 'Joined in the last 30 days',
      criteria: ['Signup date < 30 days', 'No purchases yet'],
      size: 1820,
      engagement: 62,
      revenue: 0,
      color: 'green',
    },
    {
      id: '3',
      name: 'Inactive Users',
      description: 'No activity in the last 90 days',
      criteria: ['Last activity > 90 days', 'Previous purchases > 0'],
      size: 3200,
      engagement: 12,
      revenue: 0,
      color: 'yellow',
    },
    {
      id: '4',
      name: 'Cart Abandoners',
      description: 'Added items but did not complete purchase',
      criteria: ['Cart value > $0', 'No purchase in last 7 days'],
      size: 890,
      engagement: 45,
      revenue: 0,
      color: 'red',
    },
  ]);

  const [showNewSegment, setShowNewSegment] = useState(false);
  const [newSegmentName, setNewSegmentName] = useState('');
  const [newSegmentDescription, setNewSegmentDescription] = useState('');
  const [selectedCriteria, setSelectedCriteria] = useState<string[]>([]);

  const availableCriteria = [
    'Purchase history > $500',
    'Purchase history > $1000',
    'Active in last 30 days',
    'Active in last 60 days',
    'Signup date < 30 days',
    'Signup date < 90 days',
    'No purchases yet',
    'Email opened in last 7 days',
    'Clicked link in last 7 days',
    'Cart value > $0',
    'Location: United States',
    'Location: Europe',
    'Age: 18-25',
    'Age: 26-35',
    'Age: 36-50',
  ];

  const toggleCriteria = (criteria: string) => {
    if (selectedCriteria.includes(criteria)) {
      setSelectedCriteria(selectedCriteria.filter((c) => c !== criteria));
    } else {
      setSelectedCriteria([...selectedCriteria, criteria]);
    }
  };

  const createSegment = () => {
    if (newSegmentName.trim() && selectedCriteria.length > 0) {
      const newSegment: Segment = {
        id: Date.now().toString(),
        name: newSegmentName,
        description: newSegmentDescription,
        criteria: selectedCriteria,
        size: Math.floor(Math.random() * 5000) + 500,
        engagement: Math.floor(Math.random() * 100),
        revenue: Math.floor(Math.random() * 100000),
        color: 'blue',
      };
      setSegments([...segments, newSegment]);
      setNewSegmentName('');
      setNewSegmentDescription('');
      setSelectedCriteria([]);
      setShowNewSegment(false);
    }
  };

  const deleteSegment = (id: string) => {
    setSegments(segments.filter((s) => s.id !== id));
  };

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'purple':
        return 'border-purple-500/40 bg-purple-500/10';
      case 'green':
        return 'border-green-500/40 bg-green-500/10';
      case 'yellow':
        return 'border-yellow-500/40 bg-yellow-500/10';
      case 'red':
        return 'border-red-500/40 bg-red-500/10';
      case 'blue':
        return 'border-blue-500/40 bg-blue-500/10';
      default:
        return 'border-gray-500/40 bg-gray-500/10';
    }
  };

  const totalAudience = segments.reduce((acc, s) => acc + s.size, 0);
  const avgEngagement = segments.reduce((acc, s) => acc + s.engagement, 0) / segments.length;
  const totalRevenue = segments.reduce((acc, s) => acc + s.revenue, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Audience Segmentation</h2>
          <p className="text-gray-400 mt-1">Create targeted segments for personalized campaigns</p>
        </div>
        <button
          onClick={() => setShowNewSegment(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>New Segment</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-700/50 rounded-lg p-4 border border-purple-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Audience</p>
              <p className="text-2xl font-bold text-white mt-1">{totalAudience.toLocaleString()}</p>
            </div>
            <Users className="h-8 w-8 text-purple-400" />
          </div>
        </div>
        <div className="bg-slate-700/50 rounded-lg p-4 border border-purple-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Avg. Engagement</p>
              <p className="text-2xl font-bold text-white mt-1">{avgEngagement.toFixed(1)}%</p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-400" />
          </div>
        </div>
        <div className="bg-slate-700/50 rounded-lg p-4 border border-purple-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Revenue</p>
              <p className="text-2xl font-bold text-white mt-1">${(totalRevenue / 1000).toFixed(0)}K</p>
            </div>
            <DollarSign className="h-8 w-8 text-yellow-400" />
          </div>
        </div>
      </div>

      {showNewSegment && (
        <div className="bg-slate-700/50 rounded-lg p-6 border border-purple-500/20">
          <h3 className="text-lg font-semibold text-white mb-4">Create New Segment</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Segment Name</label>
              <input
                type="text"
                value={newSegmentName}
                onChange={(e) => setNewSegmentName(e.target.value)}
                className="w-full px-4 py-2 bg-slate-800 border border-purple-500/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
                placeholder="Enter segment name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
              <input
                type="text"
                value={newSegmentDescription}
                onChange={(e) => setNewSegmentDescription(e.target.value)}
                className="w-full px-4 py-2 bg-slate-800 border border-purple-500/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
                placeholder="Enter segment description"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Select Criteria</label>
              <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto p-2 bg-slate-800/50 rounded-lg">
                {availableCriteria.map((criteria) => (
                  <button
                    key={criteria}
                    onClick={() => toggleCriteria(criteria)}
                    className={`text-left px-3 py-2 rounded-lg border text-sm transition-colors ${
                      selectedCriteria.includes(criteria)
                        ? 'bg-purple-600 border-purple-600 text-white'
                        : 'bg-slate-800 border-purple-500/20 text-gray-300 hover:border-purple-500/40'
                    }`}
                  >
                    {criteria}
                  </button>
                ))}
              </div>
              {selectedCriteria.length > 0 && (
                <div className="mt-2">
                  <p className="text-xs text-gray-400 mb-1">Selected criteria:</p>
                  <div className="flex flex-wrap gap-1">
                    {selectedCriteria.map((criteria) => (
                      <span
                        key={criteria}
                        className="px-2 py-1 text-xs bg-purple-500/20 text-purple-400 rounded"
                      >
                        {criteria}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="flex space-x-3">
              <button
                onClick={createSegment}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
              >
                Create Segment
              </button>
              <button
                onClick={() => {
                  setShowNewSegment(false);
                  setNewSegmentName('');
                  setNewSegmentDescription('');
                  setSelectedCriteria([]);
                }}
                className="px-4 py-2 bg-slate-600 hover:bg-slate-700 text-white rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {segments.map((segment) => (
          <div
            key={segment.id}
            className={`rounded-lg p-5 border ${getColorClasses(segment.color)}`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <Users className="h-5 w-5 text-white" />
                  <h3 className="text-lg font-semibold text-white">{segment.name}</h3>
                </div>
                <p className="text-sm text-gray-300">{segment.description}</p>
              </div>
              <div className="flex items-center space-x-2 ml-4">
                <button className="p-2 hover:bg-slate-600 rounded-lg transition-colors" title="Edit">
                  <Edit className="h-4 w-4 text-blue-400" />
                </button>
                <button
                  onClick={() => deleteSegment(segment.id)}
                  className="p-2 hover:bg-slate-600 rounded-lg transition-colors"
                  title="Delete"
                >
                  <Trash2 className="h-4 w-4 text-red-400" />
                </button>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Audience Size:</span>
                <span className="text-white font-semibold">{segment.size.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Engagement Rate:</span>
                <span className="text-white font-semibold">{segment.engagement}%</span>
              </div>
              {segment.revenue > 0 && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Revenue:</span>
                  <span className="text-white font-semibold">${segment.revenue.toLocaleString()}</span>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-white/10">
              <p className="text-xs text-gray-400 mb-2">Criteria:</p>
              <div className="flex flex-wrap gap-1">
                {segment.criteria.map((criteria, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 text-xs bg-slate-800/50 text-gray-300 rounded border border-white/10"
                  >
                    {criteria}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/10">
              <button className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-slate-800/50 hover:bg-slate-800 text-white rounded-lg transition-colors">
                <Mail className="h-4 w-4" />
                <span className="text-sm">Create Campaign for Segment</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-700/50 rounded-lg p-6 border border-purple-500/20">
        <h3 className="text-lg font-semibold text-white mb-4">Segmentation Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-slate-800/50 rounded-lg border border-purple-500/20">
            <div className="flex items-start space-x-3">
              <TrendingUp className="h-5 w-5 text-green-400 mt-0.5" />
              <div>
                <p className="text-white font-medium">High-Value Segment Growing</p>
                <p className="text-sm text-gray-400 mt-1">
                  Your high-value customer segment has grown by 18% this month. Focus on retention strategies.
                </p>
              </div>
            </div>
          </div>
          <div className="p-4 bg-slate-800/50 rounded-lg border border-purple-500/20">
            <div className="flex items-start space-x-3">
              <Filter className="h-5 w-5 text-blue-400 mt-0.5" />
              <div>
                <p className="text-white font-medium">Re-engagement Opportunity</p>
                <p className="text-sm text-gray-400 mt-1">
                  3,200 inactive users could be re-engaged with targeted win-back campaigns.
                </p>
              </div>
            </div>
          </div>
          <div className="p-4 bg-slate-800/50 rounded-lg border border-purple-500/20">
            <div className="flex items-start space-x-3">
              <DollarSign className="h-5 w-5 text-yellow-400 mt-0.5" />
              <div>
                <p className="text-white font-medium">Cart Recovery Potential</p>
                <p className="text-sm text-gray-400 mt-1">
                  890 cart abandoners represent approximately $45K in potential revenue.
                </p>
              </div>
            </div>
          </div>
          <div className="p-4 bg-slate-800/50 rounded-lg border border-purple-500/20">
            <div className="flex items-start space-x-3">
              <Users className="h-5 w-5 text-purple-400 mt-0.5" />
              <div>
                <p className="text-white font-medium">New Subscriber Conversion</p>
                <p className="text-sm text-gray-400 mt-1">
                  Focus on converting 1,820 new subscribers with welcome series and onboarding.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
