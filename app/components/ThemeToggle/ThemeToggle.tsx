
"use client";

import { useTheme } from '@/app/context/ThemeContext';
import styles from './ThemeToggle.module.css';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={styles.toggleContainer}>
      <button onClick={toggleTheme} className={styles.toggleButton} aria-label="Toggle theme">
        <span className={styles.icon}>{theme === 'dark' ? '☀️' : '🌙'}</span>
      </button>
    </div>
  );
};

export default ThemeToggle;
