import 'bootstrap/dist/css/bootstrap.min.css';
import { ThemeProvider } from './contexts/ThemeContext';
import { TodoProvider } from './contexts/TodoContext';
import Header from './components/Header';
import AddTodo from './components/AddTodo';
import FilterBar from './components/FilterBar';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <TodoProvider>
        <div className="min-vh-100 bg-body">
          <Header />
          <main className="py-4">
            <AddTodo />
            <FilterBar />
            <TodoList />
          </main>
        </div>
      </TodoProvider>
    </ThemeProvider>
  );
}

export default App;
