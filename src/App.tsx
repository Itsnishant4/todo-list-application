import { Header } from './components/Header';
import { TodoForm } from './components/TodoForm';
import { TodoList } from './components/TodoList';

function App() {
  return (
    <div className="min-h-screen w-full bg-background bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(158,127,255,0.3),rgba(255,255,255,0))]">
      <main className="container mx-auto max-w-2xl px-4 py-12">
        <Header />
        <div className="space-y-6">
          <TodoForm />
          <TodoList />
        </div>
      </main>
    </div>
  );
}

export default App;
