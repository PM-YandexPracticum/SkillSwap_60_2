import { ErrorPage } from '@/components/ui/pages/ErrorPage'
import illustration from '@/shared/assets/images/error-500.svg'
import { ErrorPageLayout } from '@/widgets/ErrorPageLayout/ErrorPageLayout'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@/shared/lib/constants'

export default function ErrorServerPage() {
  const navigate = useNavigate()
  return (
    <ErrorPageLayout>
      <ErrorPage
        image={illustration}
        imageAlt="Монитор с ошибкой 500"
        title="На сервере произошла ошибка"
        description="Попробуйте позже или вернитесь на главную страницу"
        secondaryAction={{ label: 'Сообщить об ошибке', onClick: () => undefined }}
        primaryAction={{
          label: 'На главную',
          onClick: () => navigate(ROUTES.HOME),
        }}
      />
    </ErrorPageLayout>
  )
}
