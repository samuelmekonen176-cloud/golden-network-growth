import { motion } from 'framer-motion';
import { TrendingUp, Users, Target, Award } from 'lucide-react';

export default function GrowthDashboard() {
  const stats = [
    { label: 'Team Size', value: '124', icon: Users, color: 'text-blue-400' },
    { label: 'Points', value: '45.2k', icon: Target, color: 'text-primary' },
    { label: 'Conversion', value: '12%', icon: TrendingUp, color: 'text-green-400' },
    { label: 'Rank', value: 'Gold III', icon: Award, color: 'text-yellow-400' },
  ];

  return (
    <div className="space-y-6">
      <div className="relative rounded-2xl overflow-hidden h-40 group">
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/5acefed3-a9b2-4579-be54-55b4e6021c86/header-bg-21e1f470-1772665300923.webp" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          alt="Dashboard Header"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
        <div className="absolute bottom-4 left-4">
          <h2 className="text-2xl font-bold">Welcome, Leader</h2>
          <p className="text-gray-300 text-sm">Your empire is growing every day.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="p-4 rounded-xl glass-card flex flex-col items-center justify-center text-center space-y-2"
          >
            <stat.icon className={`w-6 h-6 ${stat.color}`} />
            <span className="text-2xl font-bold">{stat.value}</span>
            <span className="text-[10px] text-gray-400 uppercase tracking-widest">{stat.label}</span>
          </motion.div>
        ))}
      </div>

      <div className="rounded-xl glass-card p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-primary">Monthly Performance</h3>
          <span className="text-[10px] bg-primary/10 text-primary px-2 py-1 rounded">+18% vs last month</span>
        </div>
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/5acefed3-a9b2-4579-be54-55b4e6021c86/growth-chart-60a099fb-1772665306764.webp" 
          className="w-full h-32 object-cover rounded-lg opacity-80"
          alt="Growth"
        />
      </div>

      <div className="space-y-4 pb-4">
        <h3 className="font-semibold px-1">Upcoming Milestone</h3>
        <div className="p-4 rounded-xl glass-card space-y-3">
          <div className="flex justify-between text-sm">
            <span>Diamond Rank</span>
            <span className="text-primary font-bold">78%</span>
          </div>
          <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '78%' }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full gold-gradient" 
            />
          </div>
          <p className="text-[10px] text-gray-500 italic text-center">Only 2,400 PV left to reach your goal.</p>
        </div>
      </div>
    </div>
  );
}