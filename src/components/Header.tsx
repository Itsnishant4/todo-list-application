import { CheckSquare } from 'lucide-react';

export const Header = () => {
  return (
    <header className="text-center p-4 mb-8">
      <div className="inline-flex items-center gap-3 bg-surface/50 p-3 px-6 rounded-full border border-border backdrop-blur-sm">
        <CheckSquare className="w-8 h-8 text-primary" />
        <h1 className="text-3xl font-bold tracking-tighter bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
          Momentum
        </h1>
      </div>
      <p className="text-text-secondary mt-2">Your daily clarity compass.</p>
    </header>
  );
};
