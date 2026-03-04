import { Play, Clock, Share2, Trash2 } from 'lucide-react';
import { useStore } from '../lib/store';
import { motion } from 'framer-motion';

export default function TrainingVideos() {
  const { videos, user, deleteVideo } = useStore();

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold gold-text-gradient">Training Center</h2>
      
      <div className="grid gap-6">
        {videos.map((video, i) => (
          <motion.div 
            key={video.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group relative"
          >
            {user?.role === 'Admin' && (
              <button 
                onClick={() => deleteVideo(video.id)}
                className="absolute top-3 right-3 z-20 p-2 rounded-xl bg-black/80 text-red-500 hover:bg-red-500 hover:text-white transition-all"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <div className="relative aspect-video rounded-2xl overflow-hidden mb-3">
              <img 
                src={video.thumbnail} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                alt={video.title}
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-primary/90 flex items-center justify-center text-black shadow-xl transform group-hover:scale-110 transition-transform">
                  <Play className="w-6 h-6 fill-current ml-1" />
                </div>
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-lg">{video.title}</h3>
                <Share2 className="w-4 h-4 text-gray-500" />
              </div>
              <p className="text-gray-400 text-sm line-clamp-2">{video.description}</p>
              <div className="flex items-center gap-4 pt-2 text-[10px] text-gray-500 uppercase tracking-widest font-bold">
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> 2 days ago</span>
                <span>8.4k Views</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}