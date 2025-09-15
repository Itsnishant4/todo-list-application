import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useTodoStore } from '../store/todoStore';
import { motion } from 'framer-motion';

export const TodoForm = () => {
  const [text, setText] = useState('');
  const addTodo = useTodoStore((state) => state.addTodo);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      addTodo(text.trim());
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new task..."
        className="w-full pl-4 pr-14 py-3 bg-surface border-2 border-border rounded-full focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 placeholder:text-text-secondary"
      />
      {/* Wrapper div to contain the button's scale animation */}
      <div className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 flex items-center justify-center">
        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 400, damping: 17 }}
          type="submit"
          className="bg-primary text-white p-2 rounded-full hover:bg-primary/90 transition-colors flex items-center justify-center"
          aria-label="Add task"
        >
          <Plus size={20} />
        </motion.button>
      </div>
    </form>
  );
};
