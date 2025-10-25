'use client';

import { useState } from 'react';
import { DndContext, DragEndEvent, closestCenter, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Mail, Clock, Filter, Send, Plus, GripVertical, Trash2, CheckCircle } from 'lucide-react';

interface WorkflowNode {
  id: string;
  type: 'trigger' | 'action' | 'condition' | 'delay';
  label: string;
  config: Record<string, string | number>;
}

function SortableNode({ node, onDelete }: { node: WorkflowNode; onDelete: (id: string) => void }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: node.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const getIcon = () => {
    switch (node.type) {
      case 'trigger':
        return <CheckCircle className="h-5 w-5 text-green-400" />;
      case 'action':
        return <Send className="h-5 w-5 text-blue-400" />;
      case 'condition':
        return <Filter className="h-5 w-5 text-yellow-400" />;
      case 'delay':
        return <Clock className="h-5 w-5 text-purple-400" />;
    }
  };

  const getColor = () => {
    switch (node.type) {
      case 'trigger':
        return 'border-green-500/40 bg-green-500/10';
      case 'action':
        return 'border-blue-500/40 bg-blue-500/10';
      case 'condition':
        return 'border-yellow-500/40 bg-yellow-500/10';
      case 'delay':
        return 'border-purple-500/40 bg-purple-500/10';
    }
  };

  return (
    <div ref={setNodeRef} style={style} className={`flex items-center space-x-3 p-4 rounded-lg border ${getColor()}`}>
      <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing">
        <GripVertical className="h-5 w-5 text-gray-400" />
      </div>
      {getIcon()}
      <div className="flex-1">
        <p className="text-white font-medium">{node.label}</p>
        <p className="text-xs text-gray-400 capitalize">{node.type}</p>
      </div>
      <button
        onClick={() => onDelete(node.id)}
        className="p-2 hover:bg-slate-600 rounded-lg transition-colors"
      >
        <Trash2 className="h-4 w-4 text-red-400" />
      </button>
    </div>
  );
}

export default function WorkflowBuilder() {
  const [nodes, setNodes] = useState<WorkflowNode[]>([
    { id: '1', type: 'trigger', label: 'User signs up', config: {} },
    { id: '2', type: 'delay', label: 'Wait 1 hour', config: { duration: 1, unit: 'hours' } },
    { id: '3', type: 'action', label: 'Send welcome email', config: { template: 'welcome' } },
    { id: '4', type: 'delay', label: 'Wait 24 hours', config: { duration: 24, unit: 'hours' } },
    { id: '5', type: 'condition', label: 'Check if email opened', config: {} },
    { id: '6', type: 'action', label: 'Send follow-up email', config: { template: 'followup' } },
  ]);

  const [showAddNode, setShowAddNode] = useState(false);
  const [newNodeType, setNewNodeType] = useState<'trigger' | 'action' | 'condition' | 'delay'>('action');
  const [newNodeLabel, setNewNodeLabel] = useState('');

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setNodes((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);

        const newItems = [...items];
        const [removed] = newItems.splice(oldIndex, 1);
        newItems.splice(newIndex, 0, removed);

        return newItems;
      });
    }
  };

  const deleteNode = (id: string) => {
    setNodes(nodes.filter((n) => n.id !== id));
  };

  const addNode = () => {
    if (newNodeLabel.trim()) {
      const newNode: WorkflowNode = {
        id: Date.now().toString(),
        type: newNodeType,
        label: newNodeLabel,
        config: {},
      };
      setNodes([...nodes, newNode]);
      setNewNodeLabel('');
      setShowAddNode(false);
    }
  };

  const templates = [
    { name: 'Welcome Series', description: 'Onboard new subscribers' },
    { name: 'Abandoned Cart', description: 'Recover lost sales' },
    { name: 'Re-engagement', description: 'Win back inactive users' },
    { name: 'Product Launch', description: 'Announce new products' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Workflow Builder</h2>
          <p className="text-gray-400 mt-1">Create automated marketing workflows with drag-and-drop</p>
        </div>
        <button
          onClick={() => setShowAddNode(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>Add Node</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-slate-700/50 rounded-lg p-6 border border-purple-500/20">
            <h3 className="text-lg font-semibold text-white mb-4">Workflow Steps</h3>
            
            {showAddNode && (
              <div className="mb-4 p-4 bg-slate-800/50 rounded-lg border border-purple-500/20">
                <h4 className="text-sm font-semibold text-white mb-3">Add New Node</h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-300 mb-1">Node Type</label>
                    <select
                      value={newNodeType}
                      onChange={(e) => setNewNodeType(e.target.value as 'trigger' | 'action' | 'condition' | 'delay')}
                      className="w-full px-3 py-2 bg-slate-800 border border-purple-500/20 rounded-lg text-white text-sm focus:outline-none focus:border-purple-500"
                    >
                      <option value="trigger">Trigger</option>
                      <option value="action">Action</option>
                      <option value="condition">Condition</option>
                      <option value="delay">Delay</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-300 mb-1">Label</label>
                    <input
                      type="text"
                      value={newNodeLabel}
                      onChange={(e) => setNewNodeLabel(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-800 border border-purple-500/20 rounded-lg text-white text-sm focus:outline-none focus:border-purple-500"
                      placeholder="Enter node label"
                    />
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={addNode}
                      className="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white text-sm rounded-lg transition-colors"
                    >
                      Add
                    </button>
                    <button
                      onClick={() => {
                        setShowAddNode(false);
                        setNewNodeLabel('');
                      }}
                      className="px-3 py-1.5 bg-slate-600 hover:bg-slate-700 text-white text-sm rounded-lg transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}

            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <SortableContext items={nodes.map((n) => n.id)} strategy={verticalListSortingStrategy}>
                <div className="space-y-3">
                  {nodes.map((node) => (
                    <SortableNode key={node.id} node={node} onDelete={deleteNode} />
                  ))}
                </div>
              </SortableContext>
            </DndContext>

            {nodes.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-400">No workflow nodes yet. Add your first node to get started.</p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-slate-700/50 rounded-lg p-6 border border-purple-500/20">
            <h3 className="text-lg font-semibold text-white mb-4">Workflow Templates</h3>
            <div className="space-y-3">
              {templates.map((template, index) => (
                <button
                  key={index}
                  className="w-full text-left p-3 bg-slate-800/50 hover:bg-slate-800 rounded-lg border border-purple-500/20 hover:border-purple-500/40 transition-colors"
                >
                  <p className="text-white font-medium text-sm">{template.name}</p>
                  <p className="text-gray-400 text-xs mt-1">{template.description}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-700/50 rounded-lg p-6 border border-purple-500/20">
            <h3 className="text-lg font-semibold text-white mb-4">Node Types</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-400 mt-0.5" />
                <div>
                  <p className="text-white font-medium text-sm">Trigger</p>
                  <p className="text-gray-400 text-xs">Start the workflow</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Send className="h-5 w-5 text-blue-400 mt-0.5" />
                <div>
                  <p className="text-white font-medium text-sm">Action</p>
                  <p className="text-gray-400 text-xs">Send emails or messages</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Filter className="h-5 w-5 text-yellow-400 mt-0.5" />
                <div>
                  <p className="text-white font-medium text-sm">Condition</p>
                  <p className="text-gray-400 text-xs">Branch based on criteria</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-purple-400 mt-0.5" />
                <div>
                  <p className="text-white font-medium text-sm">Delay</p>
                  <p className="text-gray-400 text-xs">Wait before next step</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
