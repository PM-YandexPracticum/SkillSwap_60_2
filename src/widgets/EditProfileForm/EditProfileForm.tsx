import { useEffect, useState } from 'react'
import { AvatarPicker } from '@/components/ui/AvatarPicker/AvatarPicker'
import { ProfileDetailsForm } from '@/widgets/ProfileDetailsForm/ProfileDetailsForm'
import type { ProfileDetailsValue } from '@/components/ui/ProfileDetailsFields'
import type { UpdateUserData } from '@/api/auth'
import type { User } from '@/shared/types'
import styles from './EditProfileForm.module.css'

interface EditProfileFormProps {
  user: User
  onSave: (data: UpdateUserData) => Promise<void>
  error?: string
}

export const EditProfileForm = ({ user, onSave, error }: EditProfileFormProps) => {
  const [avatarFile, setAvatarFile] = useState<File>()
  const [previewUrl, setPreviewUrl] = useState<string>()
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (!avatarFile) {
      setPreviewUrl(undefined)
      return
    }

    const url = URL.createObjectURL(avatarFile)
    setPreviewUrl(url)

    return () => URL.revokeObjectURL(url)
  }, [avatarFile])

  const initialValue: ProfileDetailsValue = {
    email: user.email,
    name: user.name,
    birthDate: user.birthDate,
    cityId: user.cityId,
    gender: user.gender,
    aboutMe: user.aboutMe,
  }

  const handleSubmit = async (data: ProfileDetailsValue & { newPassword?: string }) => {
    if (isSubmitting) return
    setIsSubmitting(true)

    try {
      await onSave({
        id: user.id,
        email: data.email,
        name: data.name,
        birthDate: data.birthDate,
        gender: data.gender as User['gender'],
        cityId: data.cityId,
        aboutMe: data.aboutMe,
        avatarUrl: avatarFile ?? user.avatarUrl ?? undefined,
        newPassword: data.newPassword,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className={styles.EditProfileForm}>
      <ProfileDetailsForm
        initialValue={initialValue}
        onSubmit={handleSubmit}
        disabled={isSubmitting}
        error={error}
      />

      <AvatarPicker
        variant="profile"
        image={previewUrl ?? user.avatarUrl ?? undefined}
        onChange={setAvatarFile}
        disabled={isSubmitting}
      />
    </div>
  )
}
