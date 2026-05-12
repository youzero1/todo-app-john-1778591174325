import { useState, FormEvent } from 'react';
import styles from './AddTodoForm.module.css';

interface Props {
  onAdd: (text: string) => void;
}

export function AddTodoForm({ onAdd }: Props) {
  const [value, setValue] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onAdd(value);
    setValue('');
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        type="text"
        placeholder="Add a new todo..."
        value={value}
        onChange={e => setValue(e.target.value)}
      />
      <button className={styles.button} type="submit">Add</button>
    </form>
  );
}
