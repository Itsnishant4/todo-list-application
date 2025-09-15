import { useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useTodoStore } from '../store/todoStore';
import { TodoItem } from './TodoItem';
import { EmptyState } from './EmptyState';

export const TodoList = () => {
  const todos = useTodoStore((state) => state.todos);

  const sortedTodos = useMemo(() => {
    return [...todos].sort((a, b) => {
      if (a.completed === b.completed) {
        return b.createdAt - a.createdAt; // Newest first
      }
      return a.completed ? 1 : -1; // Incomplete first
    });
  }, [todos]);

  if (todos.length === 0) {
    return <EmptyState />;
  }

  return (
    <ul className="space-y-3">
      <AnimatePresence>
        {sortedTodos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </AnimatePresence>
    </ul>
  );
};
