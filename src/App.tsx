import { useState, useEffect } from 'react';
import { Toaster } from 'sonner';
import { 
  LayoutDashboard, 
  BookOpen, 
  PlayCircle, 
  Image as ImageIcon, 
  CheckSquare, 
  Settings,
  Bell,
  LogOut,
  User
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import GrowthDashboard from './components/GrowthDashboard';
import ScriptLibrary from './components/ScriptLibrary';
import TrainingVideos from './components/TrainingVideos';
import BrandingMaterials from './components/BrandingMaterials';
import TodoManager from './components/TodoManager';
import AdminPanel from './components/AdminPanel';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import { useStore } from './lib/store';
import { supabase } from './lib/supabase';

const BACKGROUND_IMAGE = "https://storage.googleapis.com/dala-prod-public-storage/generated-images/5acefed3-a9b2-4579-be54-55b4e6021c86/luxury-bg-gold-black-e5266022-1772665931879.webp";

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { user, setUser, notifications, addNotification } = useStore();
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const metadata = session.user.user_metadata;
        setUser({
          id: session.user.id,
          email: session.user.email || '',
          name: metadata.name || 'User',
          phone: metadata.phone || '',
          referral_code: metadata.referral_code || '',
          role: (metadata.role as any) || 'Member'
        });
      } else {
        setUser(null);
      }
      setIsLoading(false);
    };

    checkUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        const metadata = session.user.user_metadata;
        setUser({
          id: session.user.id,
          email: session.user.email || '',
          name: metadata.name || 'User',
          phone: metadata.phone || '',
          referral_code: metadata.referral_code || '',
          role: (metadata.role as any) || 'Member'
        });
      } else {
        setUser(null);
      }
    });

    return () => subscription.unsubscribe();
  }, [setUser]);

  useEffect(() => {
    if (!user) return;
    const motivationalMessages = [
      "Consistency is the key to building an empire.",
      "Your next recruit is one conversation away.",
      "Leaders don't create followers, they create more leaders.",
      "The harder you work, the luckier you get."
    ];
    
    const interval = setInterval(() => {
      const msg = motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)];
      addNotification(msg);
    }, 45000);

    return () => clearInterval(interval);
  }, [addNotification, user]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <GrowthDashboard />;
      case 'scripts': return <ScriptLibrary />;
      case 'training': return <TrainingVideos />;
      case 'branding': return <BrandingMaterials />;
      case 'todo': return <TodoManager />;
      case 'admin': return <AdminPanel />;
      default: return <GrowthDashboard />;
    }
  };

  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Home' },
    { id: 'scripts', icon: BookOpen, label: 'Scripts' },
    { id: 'training', icon: PlayCircle, label: 'Learn' },
    { id: 'todo', icon: CheckSquare, label: 'Tasks' },
    { id: 'branding', icon: ImageIcon, label: 'Assets' },
    ...(user?.role === 'Admin' ? [{ id: 'admin', icon: Settings, label: 'Admin' }] : []),
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div 
        className="min-h-screen bg-black text-white max-w-md mx-auto relative flex items-center justify-center p-4 bg-cover bg-center"
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.8)), url(${BACKGROUND_IMAGE})` }}
      >
        <Toaster position="top-center" richColors theme="dark" />
        {authMode === 'login' ? (
          <Login onSwitch={() => setAuthMode('register')} />
        ) : (
          <Register onSwitch={() => setAuthMode('login')} />
        )}
      </div>
    );
  }

  return (
    <div 
      className="flex flex-col min-h-screen bg-black text-white max-w-md mx-auto relative shadow-2xl bg-cover bg-fixed"
      style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.9), rgba(0,0,0,0.9)), url(${BACKGROUND_IMAGE})` }}
    >
      <Toaster position="top-center" richColors theme="dark" />
      
      <header className="p-4 flex items-center justify-between border-b border-white/10 glass-card sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center shadow-lg shadow-primary/20">
            <User className="w-6 h-6 text-black" />
          </div>
          <div>
            <h1 className="font-bold tracking-tight gold-text-gradient leading-none mb-1">{user.name}</h1>
            <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">{user.role} Account</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Bell className="w-5 h-5 text-primary" />
            {notifications.length > 0 && (
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            )}
          </div>
          <button 
            onClick={handleLogout}
            className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center hover:bg-red-500/10 hover:text-red-500 transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      <main className="flex-1 pb-24 overflow-y-auto px-4 pt-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-black/90 backdrop-blur-md border-t border-white/10 px-6 py-3 flex justify-between items-center z-50">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center gap-1 transition-all ${
              activeTab === item.id ? 'text-primary' : 'text-gray-500'
            }`}
          >
            <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'scale-110' : ''}`} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}