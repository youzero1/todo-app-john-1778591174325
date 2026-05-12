import styles from './TodoItem.module.css';
import { Todo } from '../types';

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TodoItem({ todo, onToggle, onDelete }: Props) {
  return (
    <li className={styles.todoItem}>
      <input
        className={styles.checkbox}
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <span className={`${styles.text} ${todo.completed ? styles.completed : ''}`}>
        {todo.text}
      </span>
      <button className={styles.deleteButton} onClick={() => onDelete(todo.id)}>Delete</button>
    </li>
  );
}
