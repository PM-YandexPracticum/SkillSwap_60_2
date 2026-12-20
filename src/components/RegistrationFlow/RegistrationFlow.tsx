import { useEffect, useState, type ReactNode } from 'react'
import { useDispatch } from 'react-redux'
import { useLocation, useNavigate } from 'react-router-dom'
import { AuthIllustration } from '@/components/ui/AuthIllustration/AuthIllustration'
import { AuthLayout } from '@/components/ui/AuthLayout/AuthLayout'
import { StepIndicator } from '@/components/ui/StepIndicator/StepIndicator'
import { getSubcategoriesByCategoryId } from '@/entities/categories/lib/categoryUtils'
import { categories } from '@/entities/categories/model/categories'
import { RegisterCredentialsStep } from '@/widgets/RegisterCredentialsStep/RegisterCredentialsStep'
import { RegisterOfferPreview } from '@/widgets/RegisterOfferPreview'
import { RegisterProfileStep, type RegisterProfileStepProps } from '@/widgets/RegisterProfileStep'
import { RegisterSkillStep, type RegisterSkillStepValue } from '@/widgets/RegisterSkillStep'
import { isEmailTaken } from '@/api/auth'
import { registerUser } from '@/store/slices/authSlice/registerUser'
import type { AppDispatch } from '@/store'
import { ROUTES } from '@/shared/lib/constants'
import styles from './RegistrationFlow.module.css'
import profileIllustration from '@/shared/assets/images/user info.svg'
import skillIllustration from '@/shared/assets/images/school-board.svg'

type Step = 1 | 2 | 3

type ProfileValues = Pick<
  RegisterProfileStepProps,
  'name' | 'birthDate' | 'gender' | 'cityId' | 'learningCategoryId' | 'learningSubcategoryId'
>

interface RegistrationFlowProps {
  onComplete?: () => void | Promise<void>
  profileImage?: string
  skillImage?: string
}

interface RegistrationLocationState {
  from?: string
}

const stepCopy = {
  1: {
    title: 'Добро пожаловать в SkillSwap!',
    description: 'Присоединяйтесь к SkillSwap и обменивайтесь знаниями и навыками с другими людьми',
  },
  2: {
    title: 'Расскажите немного о себе',
    description: 'Это поможет другим людям лучше вас узнать, чтобы выбрать для обмена',
  },
  3: {
    title: 'Укажите, чем вы готовы поделиться',
    description: 'Так другие люди смогут увидеть ваши предложения и предложить вам обмен!',
  },
}

export function RegistrationFlow({
  onComplete,
  profileImage = profileIllustration,
  skillImage = skillIllustration,
}: RegistrationFlowProps) {
  const [step, setStep] = useState<Step>(1)
  const [preview, setPreview] = useState<{ category: string; subcategory: string } | null>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [emailError, setEmailError] = useState<string>()
  const [passwordError, setPasswordError] = useState<string>()
  const [avatar, setAvatar] = useState<string>()
  const [avatarFile, setAvatarFile] = useState<File>()
  const [profile, setProfile] = useState<ProfileValues>({
    name: '',
    birthDate: '',
    gender: '',
    cityId: '',
    learningCategoryId: '',
    learningSubcategoryId: '',
  })
  const [skill, setSkill] = useState<RegisterSkillStepValue>({
    title: '',
    categoryId: '',
    subcategoryId: '',
    description: '',
    images: [],
  })

  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as RegistrationLocationState | null)?.from

  useEffect(() => {
    return () => {
      if (avatar) URL.revokeObjectURL(avatar)
    }
  }, [avatar])

  function updateProfile<K extends keyof ProfileValues>(key: K, value: ProfileValues[K]) {
    setProfile((current) => ({ ...current, [key]: value }))
  }

  async function handleCredentialsNext() {
    setEmailError(undefined)
    setPasswordError(undefined)

    try {
      if (await isEmailTaken(email)) {
        setEmailError('Email уже используется')
        return
      }
    } catch {
      setEmailError('Не удалось проверить email. Попробуйте ещё раз.')
      return
    }

    setStep(2)
  }

  function openPreview() {
    const category = categories.find(({ id }) => id === skill.categoryId)
    const subcategory = getSubcategoriesByCategoryId(skill.categoryId).find(
      ({ id }) => id === skill.subcategoryId,
    )

    if (skill.title.trim() && skill.description.trim() && category && subcategory) {
      setPreview({ category: category.name, subcategory: subcategory.name })
    }
  }

  async function handleConfirm() {
    await dispatch(
      registerUser({
        email,
        password,
        profile: {
          name: profile.name,
          cityId: profile.cityId,
          birthDate: profile.birthDate,
          gender: profile.gender as 'male' | 'female' | 'other',
          learningSubcategoryId: profile.learningSubcategoryId,
          avatarUrl: avatarFile ?? avatar ?? undefined,
        },
        skill: {
          title: skill.title,
          subcategoryId: skill.subcategoryId,
          description: skill.description,
          imageUrls: skill.images,
        },
      }),
    ).unwrap()

    await onComplete?.()

    if (from && from.startsWith('/skill/')) {
      navigate(from)
    } else {
      navigate(ROUTES.HOME)
    }
  }

  let form: ReactNode

  switch (step) {
    case 1:
      form = (
        <RegisterCredentialsStep
          email={email}
          password={password}
          onEmailChange={(value) => {
            setEmail(value)
            setEmailError(undefined)
          }}
          onPasswordChange={(value) => {
            setPassword(value)
            setPasswordError(undefined)
          }}
          emailError={emailError}
          passwordError={passwordError}
          onNext={handleCredentialsNext}
        />
      )
      break

    case 2:
      form = (
        <RegisterProfileStep
          {...profile}
          avatar={avatar}
          onAvatarChange={(file) => {
            if (avatar) URL.revokeObjectURL(avatar)
            setAvatarFile(file)
            setAvatar(URL.createObjectURL(file))
          }}
          onNameChange={(value) => updateProfile('name', value)}
          onBirthDateChange={(value) => updateProfile('birthDate', value)}
          onGenderChange={(value) => updateProfile('gender', value)}
          onCityChange={(value) => updateProfile('cityId', value)}
          onCategoryChange={(value) => updateProfile('learningCategoryId', value)}
          onSubcategoryChange={(value) => updateProfile('learningSubcategoryId', value)}
          onBack={() => setStep(1)}
          onNext={() => setStep(3)}
        />
      )
      break

    case 3:
      form = (
        <RegisterSkillStep
          value={skill}
          onChange={setSkill}
          onBack={() => setStep(2)}
          onComplete={openPreview}
        />
      )
      break
  }

  const image = { 1: undefined, 2: profileImage, 3: skillImage }[step]

  return (
    <div className={styles.flow}>
      <StepIndicator currentStep={step} totalSteps={3} />
      <AuthLayout
        leftContent={form}
        rightContent={<AuthIllustration {...stepCopy[step]} image={image} />}
      />
      {preview && (
        <RegisterOfferPreview
          skill={skill}
          {...preview}
          onClose={() => setPreview(null)}
          onConfirm={handleConfirm}
        />
      )}
    </div>
  )
}
