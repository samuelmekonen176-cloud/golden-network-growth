import { useState } from 'react';
import { Search, Copy, Check, Trash2 } from 'lucide-react';
import { useStore } from '../lib/store';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

export default function ScriptLibrary() {
  const { scripts, user, deleteScript } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredScripts = scripts.filter(s => 
    s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    toast.success('Script copied to clipboard');
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <h2 className="text-2xl font-bold gold-text-gradient">Script Library</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input 
            type="text" 
            placeholder="Search scripts..."
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 focus:ring-1 focus:ring-primary outline-none transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-4">
        {filteredScripts.map((script) => (
          <motion.div 
            key={script.id}
            layout
            className="p-5 rounded-2xl glass-card space-y-3 border-l-4 border-l-primary relative group"
          >
            <div className="flex justify-between items-start">
              <div className="pr-8">
                <span className="text-[10px] uppercase tracking-wider text-primary font-bold px-2 py-0.5 rounded-full bg-primary/10">
                  {script.category}
                </span>
                <h3 className="text-lg font-bold mt-1">{script.title}</h3>
              </div>
              <div className="flex items-center gap-1">
                {user?.role === 'Admin' && (
                  <button 
                    onClick={() => deleteScript(script.id)}
                    className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <button 
                  onClick={() => copyToClipboard(script.content, script.id)}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                >
                  {copiedId === script.id ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5 text-gray-400" />}
                </button>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed italic">
              "{script.content}"
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}