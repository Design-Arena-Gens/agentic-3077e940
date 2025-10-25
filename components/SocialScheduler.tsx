'use client';

import { useState } from 'react';
import { Calendar as CalendarIcon, Plus, Edit, Trash2, Facebook, Twitter, Instagram, Linkedin, Clock } from 'lucide-react';
import { format, addDays, startOfWeek } from 'date-fns';

interface ScheduledPost {
  id: string;
  content: string;
  platforms: ('facebook' | 'twitter' | 'instagram' | 'linkedin')[];
  scheduledDate: Date;
  status: 'scheduled' | 'published' | 'failed';
  imageUrl?: string;
}

export default function SocialScheduler() {
  const [posts, setPosts] = useState<ScheduledPost[]>([
    {
      id: '1',
      content: 'Excited to announce our new product launch! 🚀 Check it out at our website.',
      platforms: ['facebook', 'twitter', 'linkedin'],
      scheduledDate: addDays(new Date(), 1),
      status: 'scheduled',
    },
    {
      id: '2',
      content: 'Behind the scenes at our office today. Great team collaboration! 💼',
      platforms: ['instagram', 'facebook'],
      scheduledDate: addDays(new Date(), 2),
      status: 'scheduled',
    },
    {
      id: '3',
      content: 'Join us for our webinar next week. Limited spots available!',
      platforms: ['linkedin', 'twitter'],
      scheduledDate: addDays(new Date(), 5),
      status: 'scheduled',
    },
  ]);

  const [showNewPost, setShowNewPost] = useState(false);
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostPlatforms, setNewPostPlatforms] = useState<('facebook' | 'twitter' | 'instagram' | 'linkedin')[]>([]);
  const [newPostDate, setNewPostDate] = useState('');
  const [newPostTime, setNewPostTime] = useState('');

  const togglePlatform = (platform: 'facebook' | 'twitter' | 'instagram' | 'linkedin') => {
    if (newPostPlatforms.includes(platform)) {
      setNewPostPlatforms(newPostPlatforms.filter((p) => p !== platform));
    } else {
      setNewPostPlatforms([...newPostPlatforms, platform]);
    }
  };

  const createPost = () => {
    if (newPostContent.trim() && newPostPlatforms.length > 0 && newPostDate && newPostTime) {
      const scheduledDateTime = new Date(`${newPostDate}T${newPostTime}`);
      const newPost: ScheduledPost = {
        id: Date.now().toString(),
        content: newPostContent,
        platforms: newPostPlatforms,
        scheduledDate: scheduledDateTime,
        status: 'scheduled',
      };
      setPosts([...posts, newPost]);
      setNewPostContent('');
      setNewPostPlatforms([]);
      setNewPostDate('');
      setNewPostTime('');
      setShowNewPost(false);
    }
  };

  const deletePost = (id: string) => {
    setPosts(posts.filter((p) => p.id !== id));
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'facebook':
        return <Facebook className="h-4 w-4" />;
      case 'twitter':
        return <Twitter className="h-4 w-4" />;
      case 'instagram':
        return <Instagram className="h-4 w-4" />;
      case 'linkedin':
        return <Linkedin className="h-4 w-4" />;
    }
  };

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'facebook':
        return 'bg-blue-500/20 text-blue-400';
      case 'twitter':
        return 'bg-sky-500/20 text-sky-400';
      case 'instagram':
        return 'bg-pink-500/20 text-pink-400';
      case 'linkedin':
        return 'bg-blue-600/20 text-blue-400';
    }
  };

  const upcomingPosts = posts
    .filter((p) => p.status === 'scheduled')
    .sort((a, b) => a.scheduledDate.getTime() - b.scheduledDate.getTime());

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Social Media Scheduler</h2>
          <p className="text-gray-400 mt-1">Schedule and manage posts across all platforms</p>
        </div>
        <button
          onClick={() => setShowNewPost(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>Schedule Post</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-700/50 rounded-lg p-4 border border-purple-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Scheduled Posts</p>
              <p className="text-2xl font-bold text-white mt-1">{posts.filter((p) => p.status === 'scheduled').length}</p>
            </div>
            <Clock className="h-8 w-8 text-purple-400" />
          </div>
        </div>
        <div className="bg-slate-700/50 rounded-lg p-4 border border-purple-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Published Today</p>
              <p className="text-2xl font-bold text-white mt-1">12</p>
            </div>
            <CalendarIcon className="h-8 w-8 text-green-400" />
          </div>
        </div>
        <div className="bg-slate-700/50 rounded-lg p-4 border border-purple-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Engagement</p>
              <p className="text-2xl font-bold text-white mt-1">8.5K</p>
            </div>
            <Facebook className="h-8 w-8 text-blue-400" />
          </div>
        </div>
        <div className="bg-slate-700/50 rounded-lg p-4 border border-purple-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Reach</p>
              <p className="text-2xl font-bold text-white mt-1">45.2K</p>
            </div>
            <Instagram className="h-8 w-8 text-pink-400" />
          </div>
        </div>
      </div>

      {showNewPost && (
        <div className="bg-slate-700/50 rounded-lg p-6 border border-purple-500/20">
          <h3 className="text-lg font-semibold text-white mb-4">Schedule New Post</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Post Content</label>
              <textarea
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                rows={4}
                className="w-full px-4 py-2 bg-slate-800 border border-purple-500/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
                placeholder="What do you want to share?"
              />
              <p className="text-xs text-gray-400 mt-1">{newPostContent.length} / 280 characters</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Select Platforms</label>
              <div className="flex flex-wrap gap-2">
                {(['facebook', 'twitter', 'instagram', 'linkedin'] as const).map((platform) => (
                  <button
                    key={platform}
                    onClick={() => togglePlatform(platform)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-colors ${
                      newPostPlatforms.includes(platform)
                        ? 'bg-purple-600 border-purple-600 text-white'
                        : 'bg-slate-800 border-purple-500/20 text-gray-300 hover:border-purple-500/40'
                    }`}
                  >
                    {getPlatformIcon(platform)}
                    <span className="capitalize">{platform}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Date</label>
                <input
                  type="date"
                  value={newPostDate}
                  onChange={(e) => setNewPostDate(e.target.value)}
                  className="w-full px-4 py-2 bg-slate-800 border border-purple-500/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Time</label>
                <input
                  type="time"
                  value={newPostTime}
                  onChange={(e) => setNewPostTime(e.target.value)}
                  className="w-full px-4 py-2 bg-slate-800 border border-purple-500/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={createPost}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
              >
                Schedule Post
              </button>
              <button
                onClick={() => {
                  setShowNewPost(false);
                  setNewPostContent('');
                  setNewPostPlatforms([]);
                }}
                className="px-4 py-2 bg-slate-600 hover:bg-slate-700 text-white rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-slate-700/50 rounded-lg p-6 border border-purple-500/20">
        <h3 className="text-lg font-semibold text-white mb-4">Upcoming Posts</h3>
        <div className="space-y-3">
          {upcomingPosts.length === 0 ? (
            <div className="text-center py-8">
              <CalendarIcon className="h-12 w-12 text-gray-500 mx-auto mb-3" />
              <p className="text-gray-400">No scheduled posts yet. Create your first post!</p>
            </div>
          ) : (
            upcomingPosts.map((post) => (
              <div
                key={post.id}
                className="bg-slate-800/50 rounded-lg p-4 border border-purple-500/20 hover:border-purple-500/40 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-white mb-2">{post.content}</p>
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-1">
                        <CalendarIcon className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-400">
                          {format(post.scheduledDate, 'MMM dd, yyyy')}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-400">
                          {format(post.scheduledDate, 'hh:mm a')}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 mt-3">
                      {post.platforms.map((platform) => (
                        <span
                          key={platform}
                          className={`flex items-center space-x-1 px-2 py-1 text-xs rounded-full ${getPlatformColor(platform)}`}
                        >
                          {getPlatformIcon(platform)}
                          <span className="capitalize">{platform}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    <button className="p-2 hover:bg-slate-600 rounded-lg transition-colors" title="Edit">
                      <Edit className="h-4 w-4 text-blue-400" />
                    </button>
                    <button
                      onClick={() => deletePost(post.id)}
                      className="p-2 hover:bg-slate-600 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4 text-red-400" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="bg-slate-700/50 rounded-lg p-6 border border-purple-500/20">
        <h3 className="text-lg font-semibold text-white mb-4">Best Times to Post</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-slate-800/50 rounded-lg border border-purple-500/20">
            <div className="flex items-center space-x-3 mb-3">
              <Facebook className="h-5 w-5 text-blue-400" />
              <p className="text-white font-medium">Facebook</p>
            </div>
            <p className="text-sm text-gray-400">Best times: Tuesday-Thursday, 1-3 PM</p>
            <p className="text-xs text-gray-500 mt-1">Peak engagement: Wednesday 1 PM</p>
          </div>
          <div className="p-4 bg-slate-800/50 rounded-lg border border-purple-500/20">
            <div className="flex items-center space-x-3 mb-3">
              <Twitter className="h-5 w-5 text-sky-400" />
              <p className="text-white font-medium">Twitter</p>
            </div>
            <p className="text-sm text-gray-400">Best times: Monday-Friday, 9 AM-12 PM</p>
            <p className="text-xs text-gray-500 mt-1">Peak engagement: Wednesday 9 AM</p>
          </div>
          <div className="p-4 bg-slate-800/50 rounded-lg border border-purple-500/20">
            <div className="flex items-center space-x-3 mb-3">
              <Instagram className="h-5 w-5 text-pink-400" />
              <p className="text-white font-medium">Instagram</p>
            </div>
            <p className="text-sm text-gray-400">Best times: Wednesday-Friday, 11 AM-2 PM</p>
            <p className="text-xs text-gray-500 mt-1">Peak engagement: Friday 11 AM</p>
          </div>
          <div className="p-4 bg-slate-800/50 rounded-lg border border-purple-500/20">
            <div className="flex items-center space-x-3 mb-3">
              <Linkedin className="h-5 w-5 text-blue-400" />
              <p className="text-white font-medium">LinkedIn</p>
            </div>
            <p className="text-sm text-gray-400">Best times: Tuesday-Wednesday, 8-10 AM</p>
            <p className="text-xs text-gray-500 mt-1">Peak engagement: Tuesday 9 AM</p>
          </div>
        </div>
      </div>
    </div>
  );
}
