import { motion } from 'framer-motion';
import { Rocket } from 'lucide-react';

export const EmptyState = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="text-center p-10 border-2 border-dashed border-border rounded-2xl"
    >
      <div className="inline-block p-4 bg-surface rounded-full mb-4">
        <Rocket size={40} className="text-primary" />
      </div>
      <h3 className="text-xl font-semibold">Ready for Liftoff?</h3>
      <p className="text-text-secondary mt-1">Add your first task to start your journey.</p>
    </motion.div>
  );
};
