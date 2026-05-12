import styles from './TodoPage.module.css';
import { useTodos } from '../hooks/useTodos';
import { Header } from '../components/Header';
import { AddTodoForm } from '../components/AddTodoForm';
import { FilterBar } from '../components/FilterBar';
import { TodoList } from '../components/TodoList';
import { Footer } from '../components/Footer';

export function TodoPage() {
  const { todos, filter, setFilter, addTodo, toggleTodo, deleteTodo } = useTodos();

  return (
    <div className={styles.page}>
      <Header />
      <AddTodoForm onAdd={addTodo} />
      <FilterBar filter={filter} onFilter={setFilter} />
      <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
      <Footer />
    </div>
  );
}
