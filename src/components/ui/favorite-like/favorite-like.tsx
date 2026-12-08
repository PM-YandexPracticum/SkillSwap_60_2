import { type MouseEvent } from 'react';

import type { FavoriteLikeProps } from './type';

import styles from './favorite-like.module.css';


export function FavoriteLike({
  count,
  isActive,
  onClick,
  disabled = false,
  className,
}: FavoriteLikeProps) {

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;
    onClick(!isActive);
  };

  const buttonClasses = [styles.button, isActive && styles.active, className]
  .filter(Boolean)
  .join(' ');


   return (
    <button
      type="button"
      className={buttonClasses}
      onClick={handleClick}
      disabled={disabled}
      aria-pressed={isActive}
      aria-label={isActive ? `Убрать лайк, сейчас ${count}` : `Поставить лайк, сейчас ${count}`}
    >
      <svg
        className={styles.icon}
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
        xmlns="http://www.w3.org/2000/svg"
      >
         <path  d="M6.5 1C3.46244 1 1 3.46245 1 6.5C1 12 7.5 17 11 18.1631C14.5 17 21 12 21 6.5C21 3.46245 18.5375 1 15.5 1C13.6398 1 11.9953 1.92345 11 3.3369C10.0047 1.92345 8.36015 1 6.5 1Z" />
      </svg>
      <span className={styles.count}>{count}</span>
    </button>
  );
}

