import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Trash2, Edit, Save } from 'lucide-react';
import { useTodoStore } from '../store/todoStore';
import { cn } from '../lib/utils';
import type { Todo } from '../types';

interface TodoItemProps {
  todo: Todo;
}

export const TodoItem = ({ todo }: TodoItemProps) => {
  const { toggleTodo, deleteTodo, updateTodo } = useTodoStore();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleUpdate = () => {
    if (editText.trim()) {
      updateTodo(todo.id, editText.trim());
      setIsEditing(false);
    }
  };

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.3, type: 'spring' }}
      className="flex items-center gap-4 p-4 bg-surface border border-border rounded-2xl"
    >
      <button
        onClick={() => toggleTodo(todo.id)}
        className={cn(
          'flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300',
          todo.completed ? 'bg-success border-success' : 'border-primary hover:bg-primary/20'
        )}
        aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: todo.completed ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <Check size={16} className="text-white" />
        </motion.div>
      </button>

      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleUpdate}
          onKeyDown={(e) => e.key === 'Enter' && handleUpdate()}
          className="flex-grow bg-transparent focus:outline-none"
          autoFocus
        />
      ) : (
        <span
          className={cn(
            'flex-grow transition-all duration-300',
            todo.completed ? 'line-through text-text-secondary' : 'text-text'
          )}
        >
          {todo.text}
        </span>
      )}

      <div className="flex items-center gap-2 ml-auto">
        {isEditing ? (
          <button onClick={handleUpdate} className="text-success hover:text-success/80" aria-label="Save task">
            <Save size={18} />
          </button>
        ) : (
          <button onClick={() => setIsEditing(true)} className="text-secondary hover:text-secondary/80" aria-label="Edit task">
            <Edit size={18} />
          </button>
        )}
        <button onClick={() => deleteTodo(todo.id)} className="text-accent hover:text-accent/80" aria-label="Delete task">
          <Trash2 size={18} />
        </button>
      </div>
    </motion.li>
  );
};
