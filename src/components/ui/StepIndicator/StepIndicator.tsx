import styles from './StepIndicator.module.css';

interface StepIndicatorProps {
  currentStep: number; // Текущий шаг (1, 2 или 3)
  totalSteps: number;  // Общее количество шагов (3)
}

export const StepIndicator = ({ currentStep, totalSteps }: StepIndicatorProps) => {
  return (
    <div className={styles.container}>
      <span className={styles.text}>
        Шаг {currentStep} из {totalSteps}
      </span>
      
      <div className={styles.segments}>
        {Array.from({ length: totalSteps }).map((_, index) => {
          const stepNumber = index + 1;
          // Если номер шага меньше или равен текущему — он активен (зеленый)
          const isActive = stepNumber <= currentStep;
          
          return (
            <div 
              key={stepNumber} 
              className={`${styles.segment} ${isActive ? styles.active : ''}`}
            />
          );
        })}
      </div>
    </div>
  );
};