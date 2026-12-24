import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal/Modal'

export function ExchangeSuccessModal({ onClose }: { onClose: () => void }) {
  return (
    <Modal
      title="Вы предложили обмен"
      onClose={onClose}
      footer={
        <Button size="form" onClick={onClose}>
          Готово
        </Button>
      }
    />
  )
}
