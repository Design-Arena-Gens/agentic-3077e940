'use client';

import { useState } from 'react';
import { Mail, Plus, Edit, Trash2, Copy, Eye, Send } from 'lucide-react';

interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  preview: string;
  category: 'welcome' | 'promotional' | 'transactional' | 'newsletter';
  lastModified: string;
}

export default function EmailAutomation() {
  const [templates, setTemplates] = useState<EmailTemplate[]>([
    {
      id: '1',
      name: 'Welcome Email',
      subject: 'Welcome to Our Community!',
      preview: 'Thank you for joining us. Here\'s what you can expect...',
      category: 'welcome',
      lastModified: '2024-10-20',
    },
    {
      id: '2',
      name: 'Product Launch',
      subject: 'Introducing Our Latest Innovation',
      preview: 'We\'re excited to announce our newest product...',
      category: 'promotional',
      lastModified: '2024-10-22',
    },
    {
      id: '3',
      name: 'Order Confirmation',
      subject: 'Your Order #{{order_id}} is Confirmed',
      preview: 'Thank you for your purchase. Your order details...',
      category: 'transactional',
      lastModified: '2024-10-18',
    },
    {
      id: '4',
      name: 'Monthly Newsletter',
      subject: 'This Month in Review',
      preview: 'Here are the highlights from this month...',
      category: 'newsletter',
      lastModified: '2024-10-25',
    },
  ]);

  const [showEditor, setShowEditor] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<EmailTemplate | null>(null);
  const [editorSubject, setEditorSubject] = useState('');
  const [editorContent, setEditorContent] = useState('');

  const deleteTemplate = (id: string) => {
    setTemplates(templates.filter((t) => t.id !== id));
  };

  const duplicateTemplate = (template: EmailTemplate) => {
    const newTemplate: EmailTemplate = {
      ...template,
      id: Date.now().toString(),
      name: `${template.name} (Copy)`,
      lastModified: new Date().toISOString().split('T')[0],
    };
    setTemplates([...templates, newTemplate]);
  };

  const openEditor = (template?: EmailTemplate) => {
    if (template) {
      setEditingTemplate(template);
      setEditorSubject(template.subject);
      setEditorContent(template.preview);
    } else {
      setEditingTemplate(null);
      setEditorSubject('');
      setEditorContent('');
    }
    setShowEditor(true);
  };

  const saveTemplate = () => {
    if (editingTemplate) {
      setTemplates(
        templates.map((t) =>
          t.id === editingTemplate.id
            ? { ...t, subject: editorSubject, preview: editorContent, lastModified: new Date().toISOString().split('T')[0] }
            : t
        )
      );
    } else {
      const newTemplate: EmailTemplate = {
        id: Date.now().toString(),
        name: 'New Template',
        subject: editorSubject,
        preview: editorContent,
        category: 'promotional',
        lastModified: new Date().toISOString().split('T')[0],
      };
      setTemplates([...templates, newTemplate]);
    }
    setShowEditor(false);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'welcome':
        return 'bg-green-500/20 text-green-400';
      case 'promotional':
        return 'bg-purple-500/20 text-purple-400';
      case 'transactional':
        return 'bg-blue-500/20 text-blue-400';
      case 'newsletter':
        return 'bg-yellow-500/20 text-yellow-400';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Email Automation</h2>
          <p className="text-gray-400 mt-1">Create and manage email templates for your campaigns</p>
        </div>
        <button
          onClick={() => openEditor()}
          className="flex items-center space-x-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>New Template</span>
        </button>
      </div>

      {showEditor && (
        <div className="bg-slate-700/50 rounded-lg p-6 border border-purple-500/20">
          <h3 className="text-lg font-semibold text-white mb-4">
            {editingTemplate ? 'Edit Template' : 'Create New Template'}
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Subject Line</label>
              <input
                type="text"
                value={editorSubject}
                onChange={(e) => setEditorSubject(e.target.value)}
                className="w-full px-4 py-2 bg-slate-800 border border-purple-500/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
                placeholder="Enter email subject"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email Content</label>
              <textarea
                value={editorContent}
                onChange={(e) => setEditorContent(e.target.value)}
                rows={8}
                className="w-full px-4 py-2 bg-slate-800 border border-purple-500/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
                placeholder="Enter email content..."
              />
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4 border border-purple-500/20">
              <p className="text-sm font-medium text-gray-300 mb-2">Available Variables:</p>
              <div className="flex flex-wrap gap-2">
                {['{{first_name}}', '{{last_name}}', '{{email}}', '{{company}}', '{{order_id}}'].map((variable) => (
                  <span
                    key={variable}
                    className="px-2 py-1 text-xs bg-purple-500/20 text-purple-400 rounded font-mono cursor-pointer hover:bg-purple-500/30"
                    onClick={() => setEditorContent(editorContent + ' ' + variable)}
                  >
                    {variable}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={saveTemplate}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
              >
                Save Template
              </button>
              <button
                onClick={() => setShowEditor(false)}
                className="px-4 py-2 bg-slate-600 hover:bg-slate-700 text-white rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {templates.map((template) => (
          <div
            key={template.id}
            className="bg-slate-700/50 rounded-lg p-5 border border-purple-500/20 hover:border-purple-500/40 transition-colors"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <Mail className="h-5 w-5 text-purple-400" />
                  <h3 className="text-lg font-semibold text-white">{template.name}</h3>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${getCategoryColor(template.category)}`}>
                  {template.category}
                </span>
              </div>
            </div>
            <div className="space-y-2 mb-4">
              <div>
                <p className="text-xs text-gray-400">Subject:</p>
                <p className="text-sm text-white font-medium">{template.subject}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Preview:</p>
                <p className="text-sm text-gray-300 line-clamp-2">{template.preview}</p>
              </div>
              <p className="text-xs text-gray-500">Last modified: {template.lastModified}</p>
            </div>
            <div className="flex items-center space-x-2 pt-3 border-t border-purple-500/20">
              <button
                onClick={() => openEditor(template)}
                className="flex items-center space-x-1 px-3 py-1.5 bg-slate-600 hover:bg-slate-700 text-white text-sm rounded-lg transition-colors"
              >
                <Edit className="h-3 w-3" />
                <span>Edit</span>
              </button>
              <button
                onClick={() => duplicateTemplate(template)}
                className="flex items-center space-x-1 px-3 py-1.5 bg-slate-600 hover:bg-slate-700 text-white text-sm rounded-lg transition-colors"
              >
                <Copy className="h-3 w-3" />
                <span>Duplicate</span>
              </button>
              <button
                className="flex items-center space-x-1 px-3 py-1.5 bg-slate-600 hover:bg-slate-700 text-white text-sm rounded-lg transition-colors"
              >
                <Eye className="h-3 w-3" />
                <span>Preview</span>
              </button>
              <button
                onClick={() => deleteTemplate(template.id)}
                className="flex items-center space-x-1 px-3 py-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-400 text-sm rounded-lg transition-colors ml-auto"
              >
                <Trash2 className="h-3 w-3" />
                <span>Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-700/50 rounded-lg p-6 border border-purple-500/20">
        <h3 className="text-lg font-semibold text-white mb-4">Email Best Practices</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-purple-400 rounded-full mt-2"></div>
              <div>
                <p className="text-white font-medium text-sm">Personalize Your Content</p>
                <p className="text-gray-400 text-xs">Use variables like {'{'}{'{'} first_name {'}'}{'}'}  to make emails feel personal</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-purple-400 rounded-full mt-2"></div>
              <div>
                <p className="text-white font-medium text-sm">Craft Compelling Subject Lines</p>
                <p className="text-gray-400 text-xs">Keep them under 50 characters and create urgency</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-purple-400 rounded-full mt-2"></div>
              <div>
                <p className="text-white font-medium text-sm">Mobile-First Design</p>
                <p className="text-gray-400 text-xs">Over 60% of emails are opened on mobile devices</p>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-purple-400 rounded-full mt-2"></div>
              <div>
                <p className="text-white font-medium text-sm">Clear Call-to-Action</p>
                <p className="text-gray-400 text-xs">Make it obvious what you want recipients to do</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-purple-400 rounded-full mt-2"></div>
              <div>
                <p className="text-white font-medium text-sm">A/B Test Everything</p>
                <p className="text-gray-400 text-xs">Test subject lines, content, and send times</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-purple-400 rounded-full mt-2"></div>
              <div>
                <p className="text-white font-medium text-sm">Segment Your Audience</p>
                <p className="text-gray-400 text-xs">Send targeted messages to specific groups</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
