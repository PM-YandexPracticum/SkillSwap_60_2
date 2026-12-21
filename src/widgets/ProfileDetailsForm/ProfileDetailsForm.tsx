import { useState } from 'react'
import type { FormEvent } from 'react'
import { ProfileDetailsFields, type ProfileDetailsValue } from '@/components/ui/ProfileDetailsFields'
import { ChangePasswordField } from '@/components/ChangePasswordField'
import { Button } from '@/components/ui/Button'
import styles from './ProfileDetailsForm.module.css'

export type ProfileDetailsFormSubmitData = ProfileDetailsValue & {
  newPassword?: string
}

export interface ProfileDetailsFormProps {
  initialValue?: ProfileDetailsValue
  onSubmit: (data: ProfileDetailsFormSubmitData) => void | Promise<void>
  error?: string
  disabled?: boolean
}

const defaultValues: ProfileDetailsValue = {
  email: '',
  name: '',
  birthDate: '',
  cityId: '',
  gender: '',
  aboutMe: '',
}

export function ProfileDetailsForm({
  initialValue = defaultValues,
  onSubmit,
  error,
  disabled = false,
}: ProfileDetailsFormProps) {
  const [value, setValue] = useState<ProfileDetailsValue>(initialValue)
  const [newPassword, setNewPassword] = useState('')

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (disabled) return

    const submitData: ProfileDetailsFormSubmitData = { ...value }

    if (newPassword.trim()) {
      submitData.newPassword = newPassword
    }

    try {
      await onSubmit(submitData)
    } catch {
      // ошибка отображается через пропс error
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <ProfileDetailsFields
        value={value}
        onChange={setValue}
        afterEmail={
          <ChangePasswordField
            value={newPassword}
            onChange={setNewPassword}
          />
        }
      />

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      <Button type="submit" className={styles.saveButton} size="form" disabled={disabled}>
        Сохранить
      </Button>
    </form>
  )
}
