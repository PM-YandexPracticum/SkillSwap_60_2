import { useEffect, useState, type ReactNode } from 'react'
import { AuthIllustration } from '@/components/ui/AuthIllustration/AuthIllustration'
import { AuthLayout } from '@/components/ui/AuthLayout/AuthLayout'
import { StepIndicator } from '@/components/ui/StepIndicator/StepIndicator'
import { RegisterCredentialsStep } from '@/widgets/RegisterCredentialsStep/RegisterCredentialsStep'
import {
  RegisterProfileStep,
  type RegisterProfileStepProps,
} from '@/widgets/RegisterProfileStep'
import {
  RegisterSkillStep,
  type RegisterSkillStepValue,
} from '@/widgets/RegisterSkillStep'
import styles from './RegistrationFlow.module.css'
import profileIllustration from '@/shared/assets/images/user info.svg'
import skillIllustration from '@/shared/assets/images/school-board.svg'

type Step = 1 | 2 | 3

type ProfileValues = Pick<
  RegisterProfileStepProps,
  'name' | 'birthDate' | 'gender' | 'cityId' | 'learningCategoryId' | 'learningSubcategoryId'
>

interface RegistrationFlowProps {
  onComplete: () => void
  profileImage?: string
  skillImage?: string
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
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [avatar, setAvatar] = useState<string>()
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

  useEffect(() => {
    return () => {
      if (avatar) URL.revokeObjectURL(avatar)
    }
  }, [avatar])

  function updateProfile<K extends keyof ProfileValues>(key: K, value: ProfileValues[K]) {
    setProfile((current) => ({ ...current, [key]: value }))
  }

  let form: ReactNode

  switch (step) {
    case 1:
      form = (
        <RegisterCredentialsStep
          email={email}
          password={password}
          onEmailChange={setEmail}
          onPasswordChange={setPassword}
          onNext={() => setStep(2)}
        />
      )
      break

    case 2:
      form = (
        <RegisterProfileStep
          {...profile}
          avatar={avatar}
          onAvatarChange={(file) => setAvatar(URL.createObjectURL(file))}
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
          onComplete={onComplete}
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
    </div>
  )
}