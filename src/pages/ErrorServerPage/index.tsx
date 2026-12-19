import { ErrorPage } from '@/components/ui/pages/ErrorPage'
import illustration from '@/shared/assets/images/error-500.svg'
import { ErrorPageLayout } from '@/widgets/ErrorPageLayout/ErrorPageLayout'

export default function ErrorServerPage() {
  return (
    <ErrorPageLayout>
      <ErrorPage
        image={illustration}
        imageAlt="Монитор с ошибкой 500"
        title="На сервере произошла ошибка"
        description="Попробуйте позже или вернитесь на главную страницу"
        secondaryAction={{ label: 'Сообщить об ошибке', onClick: () => undefined }}
        primaryAction={{ label: 'На главную', onClick: () => undefined }}
      />
    </ErrorPageLayout>
  )
}
