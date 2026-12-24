import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom'
import { SkillsSlider } from '@/widgets/SkillsSlider'
import { SkillDetails } from '@/components/SkillDetails/SkillDetails.tsx'
import { SkillAuthorCard } from '@/widgets/SkillAuthorCard'
import { Button } from '@/components/ui/Button'
import { useFavorite } from '@/features/favorites/model/useFavorite'
import { ExchangeAction } from '@/components/ExchangeAction/ExchangeAction'
import styles from './createSkillPage.module.css';

import { fetchUsers } from '@/api/users.ts'
import { fetchSkills } from '@/api/skills.ts'
import { formatLocation } from '@/entities/user/lib/userUtils.ts'
import { toUserCardProps } from '@/entities/user/lib/userCardProps.ts'
import type { UserCardFullProps } from '@/components/UserCardFull'

import { subcategories } from '@/entities/categories/model/subcategories'
import { getCategoryBySubcategoryId } from '@/entities/categories/lib/categoryUtils'
import type { SubCategory } from '@/entities/categories/model/types'
import { ROUTES } from '@/shared/lib/constants'
import { RegistrationSuccessModal } from '@/components/RegistrationSuccessModal'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  clearRegistrationSuccess,
  selectIsRegistrationSuccess,
} from '@/store/slices/authSlice/authSlice'
import type { User } from '@/shared/types'

type AuthorCardModel = {
  id: string;
  name: string;
  avatarUrl: string | null;
  location: string;
  about: string;
  teachSkills: {id: string; name: string; categoryId: string}[];
  learnSubcategories: {id: string; name: string; categoryId: string}[];
}

type skillCardDetails = {
  id: string
  title: string
  category: string
  subcategory: string
  images: string[]
  description: string
}

export default function CreateSkillPage() {
  const { id: skillId } = useParams<{ id: string }>()
  const dispatch = useAppDispatch()
  const isRegistrationSuccess = useAppSelector(selectIsRegistrationSuccess)

  return (
    <>
      <SkillPageContent key={skillId} skillId={skillId} />
      {isRegistrationSuccess && (
        <RegistrationSuccessModal
          onClose={() => dispatch(clearRegistrationSuccess())}
        />
      )}
    </>
  )
}

function SkillPageContent({ skillId }: { skillId?: string }) {
  const navigate = useNavigate()

  const [users, setUsers] = useState<UserCardFullProps[]>([])
  const [author, setAuthor] = useState<AuthorCardModel | null>(null)
  const [skillDetails, setSkillDetails] = useState<skillCardDetails | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!skillId) {
      setError('ID навыка не указан')
      setIsLoading(false)
      return
    }

    let cancelled = false

    const loadData = async () => {
      try {
        setIsLoading(true)
        setError(null)

        const [userData, skillsData] = await Promise.all([fetchUsers(), fetchSkills()])
        if (cancelled) return

        const currentSkill = skillsData.find((s) => s.id === skillId)
        if (!currentSkill) {
          setError('Навык не найден')
          setIsLoading(false)
          return
        }

        const authorUser = userData.find((u) => u.id === currentSkill.authorId)
        if (!authorUser) {
          setError('Автор навыка не найден')
          setIsLoading(false)
          return
        }

        // единая функция маппинга навыков
        const mapUserSkills = (user: User) => {
          const teachSkills = skillsData
            .filter((s) => s.authorId === user.id)
            .map((s) => {
              const sub = subcategories.find((sub) => sub.id === s.subcategoryId)
              return {
                id: s.id,
                name: s.title,
                categoryId: sub?.categoryId ?? 'other',
              }
            })

          const learnSubcategories = user.learningSubcategoryIds
            .map((id: string) => subcategories.find((sub) => sub.id === id))
            .filter((sub): sub is NonNullable<typeof sub> => Boolean(sub))
            .map((sub: SubCategory) => ({
              id: sub.id,
              name: sub.name,
              categoryId: sub.categoryId,
            }))

          return { teachSkills, learnSubcategories }
        }

        const authorSkills = mapUserSkills(authorUser)
        setAuthor({
          id: authorUser.id,
          name: authorUser.name,
          avatarUrl: authorUser.avatarUrl,
          location: formatLocation(authorUser.cityId, authorUser.birthDate),
          about: authorUser.aboutMe,
          teachSkills: authorSkills.teachSkills,
          learnSubcategories: authorSkills.learnSubcategories,
        })

        // данные для SkillDetails
        const skillSubcategory = subcategories.find((sub) => sub.id === currentSkill.subcategoryId)
        const skillCategory = getCategoryBySubcategoryId(currentSkill.subcategoryId)

        setSkillDetails({
          id: currentSkill.id,
          title: currentSkill.title,
          category: skillCategory?.name ?? 'Категория',
          subcategory: skillSubcategory?.name ?? 'Подкатегория',
          images: currentSkill.imageUrls,
          description: currentSkill.description,
        })

        const matchingSkillIds = new Set(
          skillCategory
            ? skillsData
                .filter(
                  (skill) => getCategoryBySubcategoryId(skill.subcategoryId)?.id === skillCategory.id,
                )
                .map((skill) => skill.id)
            : [],
        )

        const uniqueUsers = new Map(userData.map((user) => [user.id, user]))
        const cardsData: UserCardFullProps[] = [...uniqueUsers.values()]
          .filter((user) => user.id !== authorUser.id)
          .flatMap((user) => {
            const skills = mapUserSkills(user)
            const matchingSkills = skills.teachSkills.filter((skill) =>
              matchingSkillIds.has(skill.id),
            )

            if (matchingSkills.length === 0) return []

            return [
              {
                ...toUserCardProps(user),
                ...skills,
                // UserCardFull открывает первый навык — ставим подходящие навыки в начало.
                teachSkills: [
                  ...matchingSkills,
                  ...skills.teachSkills.filter((skill) => !matchingSkillIds.has(skill.id)),
                ],
              },
            ]
          })

        setUsers(cardsData)
        setIsLoading(false)
      } catch (error) {
        if (cancelled) return
        console.error('Ошибка загрузки данных:', error)
        setError('Не удалось загрузить данные')
        setIsLoading(false)
      }
    }

    void loadData()

    return () => {
      cancelled = true
    }
  }, [skillId])

  const { isLiked, likeCount, handleToggle } = useFavorite(author?.id ?? '')

  // состояние загрузки
  if (isLoading) {
    return (
      <main>
        <div className={styles.loadingState}>
          <p>Загрузка...</p>
        </div>
      </main>
    )
  }

  // состояние ошибки или "не найдено"
  if (error || !skillDetails || !author) {
    return (
      <main>
        <div className={styles.errorState}>
          <h2>{error ?? 'Навык не найден'}</h2>
          <Button variant="primary" onClick={() => navigate(ROUTES.HOME)}>
            Вернуться в каталог
          </Button>
        </div>
      </main>
    )
  }

  return (
    <main>
      <div className={styles.createSkillPageContainer}>
        <div className={styles.createSkillPageContent}>
          <SkillAuthorCard
            id={author.id}
            name={author.name}
            avatarUrl={author.avatarUrl}
            location={author.location}
            about={author.about}
            learnSubcategories={author.learnSubcategories}
            teachSkills={author.teachSkills}
          />

          <SkillDetails
            title={skillDetails.title}
            category={skillDetails.category}
            subcategory={skillDetails.subcategory}
            description={skillDetails.description}
            images={skillDetails.images}
            likesCount={likeCount}
            isLiked={isLiked}
            onLike={handleToggle}
            as="h1"
            onShare={() => {}}
            onMenu={() => {}}
            actionButton={
              <ExchangeAction
                key={skillDetails.id}
                skillId={skillDetails.id}
                authorId={author.id}
                authorName={author.name}
                className={styles.skillCreatePageButton}
              />
            }
          />
        </div>

        <SkillsSlider
          cards={users}
          onDetailsClick={(id) => navigate(ROUTES.SKILL.replace(':id', () => id))}
        />
      </div>
    </main>
  )
}
