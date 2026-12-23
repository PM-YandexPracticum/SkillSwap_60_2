import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal/Modal'
import { SkillDetails } from '@/components/SkillDetails/SkillDetails'
import pencil from '@/shared/assets/icons/pencil.svg'
import type { RegisterSkillStepValue } from '@/widgets/RegisterSkillStep'
import styles from './RegisterOfferPreview.module.css'

interface RegisterOfferPreviewProps {
  skill: RegisterSkillStepValue
  category: string
  subcategory: string
  onClose: () => void
  onConfirm: () => void | Promise<void>
}

export function RegisterOfferPreview(props: RegisterOfferPreviewProps) {
  const { skill, category, subcategory, onClose, onConfirm } = props
  const [images, setImages] = useState<string[]>([])
  const [status, setStatus] = useState<'idle' | 'saving' | 'error'>('idle')
  const isSaving = status === 'saving'

  useEffect(() => {
    const urls = skill.images.map((file) => URL.createObjectURL(file))
    setImages(urls)
    return () => urls.forEach((url) => URL.revokeObjectURL(url))
  }, [skill.images])

  async function handleConfirm() {
    setStatus('saving')
    try {
      await onConfirm()
      onClose()
    } catch {
      setStatus('error')
    }
  }

  const actionButton = (
    <>
      {status === 'error' && (
        <p role="alert" className={styles.error}>
          Не удалось сохранить данные. Попробуйте ещё раз.
        </p>
      )}
      <div className={styles.actions}>
        <Button size="form" variant="outline" disabled={isSaving} onClick={onClose}>
          Редактировать
          <img src={pencil} alt="" />
        </Button>
        <Button size="form" disabled={isSaving} onClick={handleConfirm}>
          {isSaving ? 'Сохранение…' : 'Готово'}
        </Button>
      </div>
    </>
  )

  return (
    <Modal
      title="Ваше предложение"
      subtitle="Пожалуйста, проверьте и подтвердите правильность данных"
      className={styles.preview}
      overlayClassName={styles.overlay}
      onClose={() => !isSaving && onClose()}
    >
      <SkillDetails
        title={skill.title}
        category={category}
        subcategory={subcategory}
        description={skill.description}
        images={images}
        actionButton={actionButton}
      />
    </Modal>
  )
}
