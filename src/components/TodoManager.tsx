import { useState } from 'react';
import { Plus, CheckCircle2, Circle, Clock, Trash2 } from 'lucide-react';
import { useStore } from '../lib/store';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

export default function TodoManager() {
  const { todos, addTodo, toggleTodo, deleteTodo } = useStore();
  const [newTodo, setNewTodo] = useState('');
  const [time, setTime] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    addTodo(newTodo, time);
    setNewTodo('');
    setTime('');
    toast.success('Task added to your schedule');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold gold-text-gradient">Daily Agenda</h2>
        <p className="text-gray-400 text-sm">Stay consistent, stay profitable.</p>
      </div>

      <form onSubmit={handleSubmit} className="p-4 rounded-2xl glass-card space-y-3 border border-primary/20">
        <input 
          type="text" 
          placeholder="What's next?"
          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:ring-1 focus:ring-primary outline-none"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
        />
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input 
              type="time" 
              className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 focus:ring-1 focus:ring-primary outline-none text-sm"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>
          <button 
            type="submit"
            className="gold-gradient text-black px-4 py-2 rounded-xl font-bold"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </form>

      <div className="space-y-3">
        <AnimatePresence initial={false}>
          {todos.map((todo) => (
            <motion.div 
              key={todo.id}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, x: -20 }}
              className={`p-4 rounded-xl flex items-center justify-between transition-all ${
                todo.completed ? 'bg-white/5 border-transparent opacity-60' : 'glass-card'
              }`}
            >
              <div className="flex items-center gap-3">
                <button onClick={() => toggleTodo(todo.id)}>
                  {todo.completed ? 
                    <CheckCircle2 className="w-6 h-6 text-green-500" /> : 
                    <Circle className="w-6 h-6 text-primary" />
                  }
                </button>
                <div>
                  <h4 className={`font-medium ${todo.completed ? 'line-through text-gray-500' : ''}`}>
                    {todo.text}
                  </h4>
                  {todo.time && (
                    <span className="text-[10px] text-gray-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {todo.time}
                    </span>
                  )}
                </div>
              </div>
              <button onClick={() => deleteTodo(todo.id)}>
                <Trash2 className="w-4 h-4 text-gray-700 hover:text-red-500 transition-colors" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}