import { create } from 'zustand';
import { toast } from 'sonner';
import { supabase } from './supabase';

export type UserRole = 'Admin' | 'Member';

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  phone: string;
  referral_code: string;
  role: UserRole;
}

export interface Script {
  id: string;
  title: string;
  category: string;
  content: string;
}

export interface Video {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  url: string;
}

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  time?: string;
}

interface State {
  user: UserProfile | null;
  scripts: Script[];
  videos: Video[];
  todos: Todo[];
  notifications: string[];
  setUser: (user: UserProfile | null) => void;
  fetchScripts: () => Promise<void>;
  addScript: (script: Script) => void;
  deleteScript: (id: string) => void;
  fetchVideos: () => Promise<void>;
  addVideo: (video: Video) => void;
  deleteVideo: (id: string) => void;
  addTodo: (text: string, time?: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  addNotification: (msg: string) => void;
}

export const useStore = create<State>((set, get) => ({
  user: null,
  scripts: [
    { 
      id: "1", 
      title: "Initial Approach", 
      category: "Prospecting", 
      content: "Hey [Name], I recently came across a project that reminded me of your drive. Are you open to a side project if it doesn't interfere with what you're doing?" 
    },
    { 
      id: "2", 
      title: "Closing the Sale", 
      category: "Closing", 
      content: "Based on what we discussed, it seems this fits your goals perfectly. Should we get you started with the gold pack or the silver pack today?" 
    },
    {
      id: "3",
      title: "Objection: Too Busy",
      category: "Objections",
      content: "I completely understand. In fact, most of the people who find success with this are busy professionals. That's exactly why we use a system that only takes 30-60 minutes a day. If I could show you how to fit this into your schedule, would you be open to a 5-minute call?"
    }
  ],
  videos: [
    { 
      id: "1", 
      title: "Mastering Mindset", 
      description: "The psychology of high-level networking and overcoming the fear of rejection.", 
      thumbnail: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/5acefed3-a9b2-4579-be54-55b4e6021c86/video-thumb-1-41f85eaf-1772665300903.webp",
      url: "#"
    },
    { 
      id: "2", 
      title: "Team Building 101", 
      description: "How to recruit and retain your first 10 members using our proven onboarding system.", 
      thumbnail: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/5acefed3-a9b2-4579-be54-55b4e6021c86/header-bg-21e1f470-1772665300923.webp",
      url: "#"
    }
  ],
  todos: [
    { id: "1", text: "Call 5 new prospects", completed: false, time: "10:00 AM" },
    { id: "2", text: "Team training call", completed: true, time: "2:00 PM" }
  ],
  notifications: [],
  setUser: (user) => set({ user }),
  fetchScripts: async () => {
    // In a real app, this would fetch from Supabase
    // const { data } = await supabase.from('scripts').select('*');
    // if (data) set({ scripts: data });
  },
  addScript: (script) => set((state) => ({ scripts: [script, ...state.scripts] })),
  deleteScript: (id) => set((state) => ({ scripts: state.scripts.filter(s => s.id !== id) })),
  fetchVideos: async () => {
    // In a real app, this would fetch from Supabase
    // const { data } = await supabase.from('videos').select('*');
    // if (data) set({ videos: data });
  },
  addVideo: (video) => set((state) => ({ videos: [video, ...state.videos] })),
  deleteVideo: (id) => set((state) => ({ videos: state.videos.filter(v => v.id !== id) })),
  addTodo: (text, time) => set((state) => ({ 
    todos: [{ id: Math.random().toString(), text, completed: false, time }, ...state.todos] 
  })),
  toggleTodo: (id) => set((state) => ({
    todos: state.todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
  })),
  deleteTodo: (id) => set((state) => ({
    todos: state.todos.filter(t => t.id !== id)
  })),
  addNotification: (msg) => {
    toast("Motivational Push", {
      description: msg,
      style: { background: "#111", color: "#D4AF37", border: "1px solid #D4AF37" }
    });
    set((state) => ({ notifications: [msg, ...state.notifications] }));
  }
}));