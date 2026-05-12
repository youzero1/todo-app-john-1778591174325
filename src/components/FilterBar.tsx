import styles from './FilterBar.module.css';
import { FilterType } from '../types';

interface Props {
  filter: FilterType;
  onFilter: (f: FilterType) => void;
}

const FILTERS: FilterType[] = ['all', 'active', 'completed'];

export function FilterBar({ filter, onFilter }: Props) {
  return (
    <div className={styles.filterBar}>
      {FILTERS.map(f => (
        <button
          key={f}
          className={`${styles.button} ${filter === f ? styles.active : ''}`}
          onClick={() => onFilter(f)}
        >
          {f.charAt(0).toUpperCase() + f.slice(1)}
        </button>
      ))}
    </div>
  );
}
