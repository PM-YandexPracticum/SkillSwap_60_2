import { useEffect, useRef } from 'react';
import styles from './SkillsDropdown.module.css';

interface SkillsDropdownProps {
  children: React.ReactNode;
  onClose: () => void;
}

export const SkillsDropdown = ({ children, onClose }: SkillsDropdownProps) => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 1. Закрытие по клику снаружи
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    // 2. Закрытие по нажатию Escape
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div ref={dropdownRef} className={styles.dropdown}>
      {children}
    </div>
  );
};