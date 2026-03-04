import { useState } from 'react';
import { Upload, Plus, Eye, Bell, Trash2 } from 'lucide-react';
import { useStore } from '../lib/store';
import { toast } from 'sonner';

export default function AdminPanel() {
  const { addScript, addVideo, addNotification, scripts, videos, deleteScript, deleteVideo, user } = useStore();
  const [activeTab, setActiveTab] = useState<'scripts' | 'videos' | 'notifications'>('scripts');

  const [scriptForm, setScriptForm] = useState({ title: '', category: 'Prospecting', content: '' });
  const [videoForm, setVideoForm] = useState({ title: '', description: '', url: '' });
  const [notifForm, setNotifForm] = useState('');

  if (user?.role !== 'Admin') {
    return (
      <div className="p-8 text-center glass-card rounded-3xl space-y-4">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-red-500/10 flex items-center justify-center">
          <Eye className="w-8 h-8 text-red-500" />
        </div>
        <h2 className="text-xl font-bold">Access Denied</h2>
        <p className="text-gray-400 text-sm">This area is reserved for the elite admin team only.</p>
      </div>
    );
  }

  const handleScriptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addScript({ id: Math.random().toString(), ...scriptForm });
    setScriptForm({ title: '', category: 'Prospecting', content: '' });
    toast.success('Script published to library');
  };

  const handleVideoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addVideo({
      id: Math.random().toString(),
      ...videoForm,
      thumbnail: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/5acefed3-a9b2-4579-be54-55b4e6021c86/video-thumb-1-41f85eaf-1772665300903.webp'
    });
    setVideoForm({ title: '', description: '', url: '' });
    toast.success('Training video uploaded');
  };

  const handleNotifSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addNotification(notifForm);
    setNotifForm('');
    toast.success('Push notification sent to all team members');
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-red-500 flex items-center gap-2 uppercase tracking-tighter">
        Admin Console <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
      </h2>

      <div className="flex bg-white/5 p-1 rounded-xl gap-1 overflow-x-auto">
        {['scripts', 'videos', 'notifications'].map((t) => (
          <button 
            key={t}
            onClick={() => setActiveTab(t as any)}
            className={`flex-1 min-w-[100px] py-2.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
              activeTab === t ? 'gold-gradient text-black shadow-lg shadow-primary/20' : 'text-gray-500 hover:bg-white/5'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="glass-card p-6 rounded-3xl border border-white/5 shadow-2xl">
        {activeTab === 'scripts' && (
          <form onSubmit={handleScriptSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-500 uppercase ml-1">Script Title</label>
              <input 
                type="text" 
                placeholder="Initial Approach Script"
                className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 outline-none focus:border-primary/50"
                value={scriptForm.title}
                onChange={(e) => setScriptForm({...scriptForm, title: e.target.value})}
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-500 uppercase ml-1">Category</label>
              <select 
                className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 outline-none appearance-none text-white"
                value={scriptForm.category}
                onChange={(e) => setScriptForm({...scriptForm, category: e.target.value})}
              >
                <option value="Prospecting">Prospecting</option>
                <option value="Closing">Closing</option>
                <option value="Objections">Objections</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-500 uppercase ml-1">Content</label>
              <textarea 
                rows={4}
                className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 outline-none focus:border-primary/50 resize-none"
                placeholder="Write the exact script here..."
                value={scriptForm.content}
                onChange={(e) => setScriptForm({...scriptForm, content: e.target.value})}
                required
              />
            </div>
            <button type="submit" className="w-full gold-gradient text-black py-4 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all">
              <Upload className="w-4 h-4" /> Publish Script
            </button>
          </form>
        )}

        {activeTab === 'videos' && (
          <form onSubmit={handleVideoSubmit} className="space-y-4">
            <input 
              type="text" 
              placeholder="Video Title"
              className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 outline-none focus:border-primary/50"
              value={videoForm.title}
              onChange={(e) => setVideoForm({...videoForm, title: e.target.value})}
              required
            />
            <textarea 
              rows={2}
              className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 outline-none focus:border-primary/50 resize-none"
              placeholder="Brief description"
              value={videoForm.description}
              onChange={(e) => setVideoForm({...videoForm, description: e.target.value})}
              required
            />
            <input 
              type="text" 
              placeholder="URL (Vimeo/YT)"
              className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 outline-none focus:border-primary/50"
              value={videoForm.url}
              onChange={(e) => setVideoForm({...videoForm, url: e.target.value})}
              required
            />
            <button type="submit" className="w-full gold-gradient text-black py-4 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all">
              <Plus className="w-4 h-4" /> Add Training
            </button>
          </form>
        )}

        {activeTab === 'notifications' && (
          <form onSubmit={handleNotifSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-500 uppercase ml-1 flex items-center gap-2">
                <Bell className="w-3 h-3 text-primary" /> Push to All Team Members
              </label>
              <textarea 
                rows={3}
                className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 outline-none focus:border-primary/50 resize-none"
                placeholder="Example: New team call starting in 5 minutes!"
                value={notifForm}
                onChange={(e) => setNotifForm(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="w-full gold-gradient text-black py-4 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all">
              <Bell className="w-4 h-4" /> Blast Notification
            </button>
          </form>
        )}
      </div>

      <div className="space-y-4">
        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
          <Eye className="w-4 h-4 text-primary" /> Content Management
        </h3>
        
        <div className="space-y-2">
          {activeTab === 'scripts' && scripts.map(s => (
            <div key={s.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
              <div>
                <div className="text-xs font-bold">{s.title}</div>
                <div className="text-[9px] text-primary uppercase">{s.category}</div>
              </div>
              <button onClick={() => deleteScript(s.id)} className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
          {activeTab === 'videos' && videos.map(v => (
            <div key={v.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
              <div>
                <div className="text-xs font-bold">{v.title}</div>
                <div className="text-[9px] text-gray-500">{v.description.slice(0, 30)}...</div>
              </div>
              <button onClick={() => deleteVideo(v.id)} className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}