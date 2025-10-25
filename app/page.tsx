'use client';

import { useState } from 'react';
import { Play, BarChart3, Mail, Calendar, Users, Workflow } from 'lucide-react';
import WorkflowBuilder from '@/components/WorkflowBuilder';
import CampaignDashboard from '@/components/CampaignDashboard';
import Analytics from '@/components/Analytics';
import EmailAutomation from '@/components/EmailAutomation';
import SocialScheduler from '@/components/SocialScheduler';
import AudienceSegmentation from '@/components/AudienceSegmentation';

type Tab = 'dashboard' | 'workflow' | 'analytics' | 'email' | 'social' | 'audience';

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  const tabs = [
    { id: 'dashboard' as Tab, label: 'Dashboard', icon: Play },
    { id: 'workflow' as Tab, label: 'Workflow Builder', icon: Workflow },
    { id: 'analytics' as Tab, label: 'Analytics', icon: BarChart3 },
    { id: 'email' as Tab, label: 'Email Automation', icon: Mail },
    { id: 'social' as Tab, label: 'Social Media', icon: Calendar },
    { id: 'audience' as Tab, label: 'Audience', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <nav className="bg-slate-900/50 backdrop-blur-sm border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Workflow className="h-8 w-8 text-purple-400" />
              <span className="ml-2 text-xl font-bold text-white">Marketing Automation</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex space-x-1 bg-slate-800/50 p-1 rounded-lg mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-all ${
                  activeTab === tab.id
                    ? 'bg-purple-600 text-white'
                    : 'text-gray-300 hover:bg-slate-700/50'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="text-sm font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl border border-purple-500/20 p-6">
          {activeTab === 'dashboard' && <CampaignDashboard />}
          {activeTab === 'workflow' && <WorkflowBuilder />}
          {activeTab === 'analytics' && <Analytics />}
          {activeTab === 'email' && <EmailAutomation />}
          {activeTab === 'social' && <SocialScheduler />}
          {activeTab === 'audience' && <AudienceSegmentation />}
        </div>
      </div>
    </div>
  );
}
