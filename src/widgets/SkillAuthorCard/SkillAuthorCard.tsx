import type { ReactNode } from 'react';
import styles from './SkillAuthorCard.module.css';

export interface SkillTagItem {
  label: string;
  categoryId?: string;
}

export type SkillTag = string | SkillTagItem;

export interface SkillAuthorCardProps {
  userCard: ReactNode;
  about?: string;
  canTeach: SkillTag[];
  wantsToLearn: SkillTag[];
  /** Сколько тегов показывать в блоке «Хочет научиться» (остальные в +N) */
  maxLearnTags?: number;
  className?: string;
}

const normalizeTag = (tag: SkillTag): SkillTagItem =>
  typeof tag === 'string' ? { label: tag } : tag;

export const SkillAuthorCard = ({
  userCard,
  about,
  canTeach,
  wantsToLearn,
  maxLearnTags = 2,
  className,
}: SkillAuthorCardProps) => {
  const learnTags = wantsToLearn.map(normalizeTag);
  const visibleLearnTags = learnTags.slice(0, maxLearnTags);
  const hiddenLearnCount = learnTags.length - visibleLearnTags.length;

  return (
    <div className={[styles.card, className].filter(Boolean).join(' ')}>
      <div className={styles.user}>{userCard}</div>

      {about && <p className={styles.about}>{about}</p>}

      {canTeach.length > 0 && (
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Может научить:</h3>
          <ul className={styles.tags}>
            {canTeach.map((raw) => {
              const tag = normalizeTag(raw);
              return (
                <li
                  key={tag.label}
                  className={styles.tagTeach}
                  data-category={tag.categoryId}
                >
                  {tag.label}
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {learnTags.length > 0 && (
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Хочет научиться:</h3>
          <ul className={styles.tags}>
            {visibleLearnTags.map((tag) => (
              <li
                key={tag.label}
                className={styles.tagLearn}
                data-category={tag.categoryId}
              >
                {tag.label}
              </li>
            ))}
            {hiddenLearnCount > 0 && (
              <li className={styles.tagMore} aria-label={`Ещё ${hiddenLearnCount}`}>
                +{hiddenLearnCount}
              </li>
            )}
          </ul>
        </section>
      )}
    </div>
  );
};
