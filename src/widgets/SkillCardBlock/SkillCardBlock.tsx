import { useEffect, useMemo } from 'react'
import { Button } from '@/components/ui/Button'
import { categories } from '@/entities/categories/model/categories'
import { getSubcategoriesByCategoryId } from '@/entities/categories/lib/categoryUtils'
import { SkillDetails } from '@/components/SkillDetails/SkillDetails'
import type { SkillCardBlockProps } from './types'
import styles from './SkillCardBlock.module.css'

function resolveCategoryNames(
  categoryId: string,
  subcategoryId: string,
  categoryLabel?: string,
  subcategoryLabel?: string,
) {
  const category = categories.find((item) => item.id === categoryId)
  const subcategory = getSubcategoriesByCategoryId(categoryId || null).find(
    (item) => item.id === subcategoryId,
  )

  return {
    category: categoryLabel ?? category?.name ?? categoryId,
    subcategory: subcategoryLabel ?? subcategory?.name ?? subcategoryId,
  }
}

export function SkillCardBlock({
  skill,
  onProposeExchange,
  proposeLabel = 'Предложить обмен',
  disabled = false,
  likesCount,
  isLiked,
  onLike,
  onShare,
  onMenu,
  titleAs = 'h2',
  className,
}: SkillCardBlockProps) {
  const rawImages = useMemo(() => skill.images ?? [], [skill.images])

  const objectUrls = useMemo(
    () =>
      rawImages
        .filter((item): item is File => item instanceof File)
        .map((file) => URL.createObjectURL(file)),
    [rawImages],
  )

  useEffect(() => {
    return () => {
      objectUrls.forEach((url) => URL.revokeObjectURL(url))
    }
  }, [objectUrls])

  const resolvedImages = useMemo(() => {
    let fileIndex = 0
    return rawImages.map((item) => {
      if (typeof item === 'string') return item
      const url = objectUrls[fileIndex]
      fileIndex += 1
      return url
    })
  }, [rawImages, objectUrls])

  const { category, subcategory } = resolveCategoryNames(
    skill.categoryId,
    skill.subcategoryId,
    skill.categoryLabel,
    skill.subcategoryLabel,
  )

  const rootClassName = [styles.block, className].filter(Boolean).join(' ')

  return (
    <section className={rootClassName} aria-label={skill.title || 'Карточка навыка'}>
      <SkillDetails
        title={skill.title}
        category={category}
        subcategory={subcategory}
        description={skill.description}
        images={resolvedImages}
        likesCount={likesCount}
        isLiked={isLiked}
        onLike={onLike}
        onShare={onShare}
        onMenu={onMenu}
        as={titleAs}
      />

      <div className={styles.actions}>
        <Button
          type="button"
          variant="primary"
          size="form"
          disabled={disabled}
          onClick={onProposeExchange}
          className={styles.proposeButton}
        >
          {proposeLabel}
        </Button>
      </div>
    </section>
  )
}