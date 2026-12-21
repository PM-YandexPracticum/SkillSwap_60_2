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
  onSubmit: (data: ProfileDetailsFormSubmitData) => void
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
}: ProfileDetailsFormProps) {
  const [value, setValue] = useState<ProfileDetailsValue>(initialValue)
  const [newPassword, setNewPassword] = useState('')

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const submitData: ProfileDetailsFormSubmitData = { ...value }

    if (newPassword.trim()) {
      submitData.newPassword = newPassword
    }

    onSubmit(submitData)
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

      <Button type="submit" className={styles.saveButton} size="form">
        Сохранить
      </Button>
    </form>
  )
}
