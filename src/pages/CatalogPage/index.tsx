import { Header } from '@/widgets/Header/Header'
import { Footer } from '@/widgets/Footer/Footer'
import { FiltersPanel, type FiltersPanelProps } from '@/widgets/FiltersPanel/FiltersPanel'
import { Section } from '@/components/ui/Section/Section'
import { UserCardFull } from '@/components/UserCardFull/UserCardFull'
import type { UserCardFullProps } from '@/components/UserCardFull/types'
import type { User } from '@/shared/types'
import { categories } from '@/entities/categories/model/categories'
import { subcategories } from '@/entities/categories/model/subcategories'
import { cities } from '@/entities/city/model/cities'
import styles from './CatalogPage.module.css'

export interface CatalogPageProps {
  currentUser?: User | null
  filtersProps?: FiltersPanelProps
  popularUsers?: readonly UserCardFullProps[]
  newUsers?: readonly UserCardFullProps[]
  recommendedUsers?: readonly UserCardFullProps[]
  onShowAllPopular?: () => void
  onShowAllNew?: () => void
  onLogout?: () => void
  onLogin?: () => void
  onSearch?: (query: string) => void
  onUserDetailsClick?: (userId: string) => void
  onUserLikeChange?: (userId: string, nextIsLiked: boolean) => void
}

const DEFAULT_FILTERS_PROPS: FiltersPanelProps = {
  onReset: () => {},
  skillType: 'all',
  onSkillTypeChange: () => {},
  categories,
  subcategories,
  selectedSkillIds: [],
  onToggleSkill: () => {},
  gender: 'all',
  onGenderChange: () => {},
  cities,
  selectedCityIds: [],
  onToggleCity: () => {},
}

export function CatalogPage({
  currentUser = null,
  filtersProps = DEFAULT_FILTERS_PROPS,
  popularUsers = [],
  newUsers = [],
  recommendedUsers = [],
  onShowAllPopular = () => {},
  onShowAllNew = () => {},
  onLogout,
  onLogin,
  onSearch,
  onUserDetailsClick,
  onUserLikeChange,
}: CatalogPageProps) {
  const popularItems = popularUsers.slice(0, 3)
  const newItems = newUsers.slice(0, 3)
  const recommendedItems = recommendedUsers.slice(0, 9)

  const renderCards = (items: readonly UserCardFullProps[]) => (
    <div className={styles.grid}>
      {items.map((user) => (
        <UserCardFull
          key={user.id}
          {...user}
          onDetailsClick={user.onDetailsClick ?? onUserDetailsClick}
          onLikeChange={
            user.onLikeChange ??
            (onUserLikeChange
              ? (nextIsLiked) => onUserLikeChange(user.id, nextIsLiked)
              : undefined)
          }
        />
      ))}
    </div>
  )

  return (
    <div className={styles.page}>
      <Header
        currentUser={currentUser}
        onLogout={onLogout}
        onLogin={onLogin}
        onSearch={onSearch}
      />

      <main className={styles.main}>
        <FiltersPanel {...filtersProps} />

        <div className={styles.sections}>
          <Section
            title="Популярное"
            action={{ label: 'Смотреть все', onClick: onShowAllPopular }}
          >
            {renderCards(popularItems)}
          </Section>

          <Section
            title="Новое"
            action={{ label: 'Смотреть все', onClick: onShowAllNew }}
          >
            {renderCards(newItems)}
          </Section>

          <Section title="Рекомендуем">{renderCards(recommendedItems)}</Section>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default CatalogPage