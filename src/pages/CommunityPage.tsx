import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Users, MessageSquare, Heart, Share2, Filter, Zap } from 'lucide-react';
import { Button } from '../components/ui/button';

export const CommunityPage = () => {
  const [posts, setPosts] = useState([
    { 
      id: 1, 
      user: 'Alex M.', 
      avatar: 'AM', 
      time: '2 mins ago', 
      content: 'Just completed my first 10k! The aerobic training plan really helped with pacing.', 
      likes: 24, 
      comments: 5, 
      tag: 'Achievement',
      type: 'Aerobic'
    },
    { 
      id: 2, 
      user: 'Sarah K.', 
      avatar: 'SK', 
      time: '15 mins ago', 
      content: 'Does anyone have tips for recovery after heavy deadlifts? My lower back is feeling tight.', 
      likes: 12, 
      comments: 8, 
      tag: 'Question',
      type: 'Recovery'
    },
    { 
      id: 3, 
      user: 'Mike R.', 
      avatar: 'MR', 
      time: '1 hour ago', 
      content: 'Hit a new PR on bench press today! 225lbs for 3 reps. Anaerobic power is increasing.', 
      likes: 45, 
      comments: 12, 
      tag: 'PR',
      type: 'Anaerobic'
    },
  ]);

  // Simulate "Real-time" updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Randomly increment likes to simulate activity
      setPosts(currentPosts => 
        currentPosts.map(post => ({
          ...post,
          likes: post.likes + (Math.random() > 0.7 ? 1 : 0)
        }))
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="container mx-auto px-6">
        
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Sidebar: Topics & Trending */}
          <div className="w-full lg:w-1/4 space-y-8">
            <div>
              <h1 className="text-4xl font-bold text-slate-900 mb-2">Community</h1>
              <p className="text-slate-500 mb-8">Connect with fellow athletes.</p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
              <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Filter size={18} className="text-teal-500" /> Topics
              </h3>
              <div className="space-y-2">
                {['General', 'Training Tips', 'Nutrition', 'Gear Talk', 'Success Stories'].map(topic => (
                  <button key={topic} className="w-full text-left px-4 py-3 rounded-xl hover:bg-slate-50 text-slate-600 hover:text-teal-600 font-medium transition-colors flex justify-between items-center group">
                    {topic}
                    <span className="bg-slate-100 text-slate-400 text-xs px-2 py-1 rounded-full group-hover:bg-teal-100 group-hover:text-teal-600 transition-colors">20+</span>
                  </button>
                ))}
              </div>
            </div>

             <div className="bg-gradient-to-br from-teal-500 to-emerald-600 p-6 rounded-3xl shadow-lg text-white relative overflow-hidden">
               <div className="relative z-10">
                 <h3 className="font-bold text-lg mb-2">Weekly Challenge</h3>
                 <p className="text-teal-100 text-sm mb-4">Log 150 minutes of Zone 2 cardio this week to earn the badge.</p>
                 <button className="bg-white/20 backdrop-blur-sm border border-white/30 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-white hover:text-teal-600 transition-all">Join Challenge</button>
               </div>
               <Zap className="absolute -bottom-4 -right-4 text-white/10 w-32 h-32" />
             </div>
          </div>

          {/* Main Feed */}
          <div className="w-full lg:w-1/2 space-y-6">
            
            {/* Create Post */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
              <div className="flex gap-4 mb-4">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold text-lg">
                  ME
                </div>
                <textarea 
                  placeholder="Share your workout or ask a question..." 
                  className="w-full bg-slate-50 border-none rounded-2xl p-4 h-24 resize-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
              <div className="flex justify-between items-center">
                <div className="flex gap-2">
                   <button className="text-slate-400 hover:text-slate-600 text-sm font-medium px-3 py-1.5 hover:bg-slate-50 rounded-lg transition-colors">📷 Photo</button>
                   <button className="text-slate-400 hover:text-slate-600 text-sm font-medium px-3 py-1.5 hover:bg-slate-50 rounded-lg transition-colors">🏷️ Tag</button>
                </div>
                <Button className="bg-teal-600 hover:bg-teal-700 text-white rounded-xl px-6">Post</Button>
              </div>
            </div>

            {/* Feed */}
            <div className="space-y-6">
              {posts.map((post) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-slate-200 to-slate-300 rounded-full flex items-center justify-center text-slate-600 font-bold text-sm shadow-inner">
                        {post.avatar}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{post.user}</h4>
                        <p className="text-xs text-slate-400">{post.time}</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      post.type === 'Aerobic' ? 'bg-teal-50 text-teal-600' : 
                      post.type === 'Anaerobic' ? 'bg-orange-50 text-orange-600' : 
                      'bg-indigo-50 text-indigo-600'
                    }`}>
                      {post.tag}
                    </span>
                  </div>

                  <p className="text-slate-600 mb-6 leading-relaxed">
                    {post.content}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                    <div className="flex gap-6">
                      <button className="flex items-center gap-2 text-slate-400 hover:text-rose-500 transition-colors group">
                        <Heart size={18} className="group-hover:fill-current" />
                        <span className="text-sm font-medium">{post.likes}</span>
                      </button>
                      <button className="flex items-center gap-2 text-slate-400 hover:text-teal-600 transition-colors">
                        <MessageSquare size={18} />
                        <span className="text-sm font-medium">{post.comments}</span>
                      </button>
                    </div>
                    <button className="text-slate-400 hover:text-slate-600">
                      <Share2 size={18} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>

          {/* Right Sidebar: Active Users */}
          <div className="w-full lg:w-1/4 space-y-6">
             <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Users size={18} className="text-indigo-500" /> Active Now
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['Runner88', 'LiftLife', 'CardioQueen', 'GymRat', 'ZenMaster'].map(u => (
                    <div key={u} className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                      <span className="text-xs font-bold text-slate-600">{u}</span>
                    </div>
                  ))}
                  <span className="text-xs text-slate-400 self-center px-2">+ 128 others</span>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};
