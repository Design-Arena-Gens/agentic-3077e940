'use client';

import { useState } from 'react';
import { Plus, Play, Pause, Trash2, Edit, TrendingUp, Users, Mail, MousePointerClick } from 'lucide-react';

interface Campaign {
  id: string;
  name: string;
  status: 'active' | 'paused' | 'draft';
  type: 'email' | 'social' | 'multi-channel';
  sent: number;
  opened: number;
  clicked: number;
  conversions: number;
}

export default function CampaignDashboard() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([
    {
      id: '1',
      name: 'Summer Sale Campaign',
      status: 'active',
      type: 'email',
      sent: 15420,
      opened: 8234,
      clicked: 2156,
      conversions: 432,
    },
    {
      id: '2',
      name: 'Product Launch Social',
      status: 'active',
      type: 'social',
      sent: 25000,
      opened: 18500,
      clicked: 4200,
      conversions: 850,
    },
    {
      id: '3',
      name: 'Newsletter Q4',
      status: 'paused',
      type: 'email',
      sent: 12000,
      opened: 6800,
      clicked: 1200,
      conversions: 180,
    },
  ]);

  const [showNewCampaign, setShowNewCampaign] = useState(false);
  const [newCampaignName, setNewCampaignName] = useState('');
  const [newCampaignType, setNewCampaignType] = useState<'email' | 'social' | 'multi-channel'>('email');

  const toggleStatus = (id: string) => {
    setCampaigns(campaigns.map(c => 
      c.id === id 
        ? { ...c, status: c.status === 'active' ? 'paused' : 'active' as 'active' | 'paused' }
        : c
    ));
  };

  const deleteCampaign = (id: string) => {
    setCampaigns(campaigns.filter(c => c.id !== id));
  };

  const createCampaign = () => {
    if (newCampaignName.trim()) {
      const newCampaign: Campaign = {
        id: Date.now().toString(),
        name: newCampaignName,
        status: 'draft',
        type: newCampaignType,
        sent: 0,
        opened: 0,
        clicked: 0,
        conversions: 0,
      };
      setCampaigns([...campaigns, newCampaign]);
      setNewCampaignName('');
      setShowNewCampaign(false);
    }
  };

  const totalStats = campaigns.reduce(
    (acc, c) => ({
      sent: acc.sent + c.sent,
      opened: acc.opened + c.opened,
      clicked: acc.clicked + c.clicked,
      conversions: acc.conversions + c.conversions,
    }),
    { sent: 0, opened: 0, clicked: 0, conversions: 0 }
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Campaign Dashboard</h2>
        <button
          onClick={() => setShowNewCampaign(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>New Campaign</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-700/50 rounded-lg p-4 border border-purple-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Sent</p>
              <p className="text-2xl font-bold text-white mt-1">{totalStats.sent.toLocaleString()}</p>
            </div>
            <Mail className="h-8 w-8 text-purple-400" />
          </div>
        </div>
        <div className="bg-slate-700/50 rounded-lg p-4 border border-purple-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Opened</p>
              <p className="text-2xl font-bold text-white mt-1">{totalStats.opened.toLocaleString()}</p>
              <p className="text-xs text-green-400 mt-1">
                {((totalStats.opened / totalStats.sent) * 100).toFixed(1)}% rate
              </p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-400" />
          </div>
        </div>
        <div className="bg-slate-700/50 rounded-lg p-4 border border-purple-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Clicked</p>
              <p className="text-2xl font-bold text-white mt-1">{totalStats.clicked.toLocaleString()}</p>
              <p className="text-xs text-blue-400 mt-1">
                {((totalStats.clicked / totalStats.opened) * 100).toFixed(1)}% CTR
              </p>
            </div>
            <MousePointerClick className="h-8 w-8 text-blue-400" />
          </div>
        </div>
        <div className="bg-slate-700/50 rounded-lg p-4 border border-purple-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Conversions</p>
              <p className="text-2xl font-bold text-white mt-1">{totalStats.conversions.toLocaleString()}</p>
              <p className="text-xs text-yellow-400 mt-1">
                {((totalStats.conversions / totalStats.clicked) * 100).toFixed(1)}% rate
              </p>
            </div>
            <Users className="h-8 w-8 text-yellow-400" />
          </div>
        </div>
      </div>

      {showNewCampaign && (
        <div className="bg-slate-700/50 rounded-lg p-6 border border-purple-500/20">
          <h3 className="text-lg font-semibold text-white mb-4">Create New Campaign</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Campaign Name</label>
              <input
                type="text"
                value={newCampaignName}
                onChange={(e) => setNewCampaignName(e.target.value)}
                className="w-full px-4 py-2 bg-slate-800 border border-purple-500/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
                placeholder="Enter campaign name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Campaign Type</label>
              <select
                value={newCampaignType}
                onChange={(e) => setNewCampaignType(e.target.value as 'email' | 'social' | 'multi-channel')}
                className="w-full px-4 py-2 bg-slate-800 border border-purple-500/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
              >
                <option value="email">Email Campaign</option>
                <option value="social">Social Media Campaign</option>
                <option value="multi-channel">Multi-Channel Campaign</option>
              </select>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={createCampaign}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
              >
                Create Campaign
              </button>
              <button
                onClick={() => {
                  setShowNewCampaign(false);
                  setNewCampaignName('');
                }}
                className="px-4 py-2 bg-slate-600 hover:bg-slate-700 text-white rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {campaigns.map((campaign) => (
          <div
            key={campaign.id}
            className="bg-slate-700/50 rounded-lg p-4 border border-purple-500/20 hover:border-purple-500/40 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3">
                  <h3 className="text-lg font-semibold text-white">{campaign.name}</h3>
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      campaign.status === 'active'
                        ? 'bg-green-500/20 text-green-400'
                        : campaign.status === 'paused'
                        ? 'bg-yellow-500/20 text-yellow-400'
                        : 'bg-gray-500/20 text-gray-400'
                    }`}
                  >
                    {campaign.status}
                  </span>
                  <span className="px-2 py-1 text-xs rounded-full bg-purple-500/20 text-purple-400">
                    {campaign.type}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-4 mt-3">
                  <div>
                    <p className="text-xs text-gray-400">Sent</p>
                    <p className="text-sm font-semibold text-white">{campaign.sent.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Opened</p>
                    <p className="text-sm font-semibold text-white">{campaign.opened.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Clicked</p>
                    <p className="text-sm font-semibold text-white">{campaign.clicked.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Conversions</p>
                    <p className="text-sm font-semibold text-white">{campaign.conversions.toLocaleString()}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2 ml-4">
                <button
                  onClick={() => toggleStatus(campaign.id)}
                  className="p-2 hover:bg-slate-600 rounded-lg transition-colors"
                  title={campaign.status === 'active' ? 'Pause' : 'Resume'}
                >
                  {campaign.status === 'active' ? (
                    <Pause className="h-5 w-5 text-yellow-400" />
                  ) : (
                    <Play className="h-5 w-5 text-green-400" />
                  )}
                </button>
                <button className="p-2 hover:bg-slate-600 rounded-lg transition-colors" title="Edit">
                  <Edit className="h-5 w-5 text-blue-400" />
                </button>
                <button
                  onClick={() => deleteCampaign(campaign.id)}
                  className="p-2 hover:bg-slate-600 rounded-lg transition-colors"
                  title="Delete"
                >
                  <Trash2 className="h-5 w-5 text-red-400" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
