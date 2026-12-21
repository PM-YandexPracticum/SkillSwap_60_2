import { ErrorPage } from '@/components/ui/pages/ErrorPage'
import illustration from '@/shared/assets/images/error-404.svg'
import { ErrorPageLayout } from '@/widgets/ErrorPageLayout/ErrorPageLayout'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@/shared/lib/constants'

export default function NotFoundPage() {
  const navigate = useNavigate()
  return (
    <ErrorPageLayout>
      <ErrorPage
        image={illustration}
        imageAlt="Монитор с ошибкой 404"
        title="Страница не найдена"
        description="К сожалению, эта страница недоступна. Вернитесь на главную страницу или попробуйте позже"
        secondaryAction={{ label: 'Сообщить об ошибке', onClick: () => undefined }}
        primaryAction={{
          label: 'На главную',
          onClick: () => navigate(ROUTES.HOME),
        }}
      />
    </ErrorPageLayout>
  )
}
