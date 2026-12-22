import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { ProfileSidebar } from '@/widgets/ProfileSidebar/ProfileSidebar'
import { EditProfileForm } from '@/widgets/EditProfileForm/EditProfileForm'
import { selectCurrentUser, updateSession } from '@/store/slices/authSlice/authSlice'
import { updateUser } from '@/store/slices/usersSlice/usersSlice'
import { updateUserApi, type UpdateUserData } from '@/api/auth'
import type { AppDispatch, RootState } from '@/store'
import styles from './ProfilePage.module.css'

export default function ProfilePage() {
  const dispatch = useDispatch<AppDispatch>()
  const user = useSelector((state: RootState) => selectCurrentUser(state))
  const [error, setError] = useState<string>()

  if (!user) {
    return <div>Загрузка профиля…</div>
  }

  const handleSave = async (data: UpdateUserData) => {
    setError(undefined)
    try {
      const updated = await updateUserApi({
        ...data,
        id: user.id,
      })

      dispatch(updateUser(updated))

      if (updated.name !== user.name || updated.email !== user.email) {
        dispatch(
          updateSession({
            id: updated.id,
            name: updated.name,
            email: updated.email,
          }),
        )
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось сохранить профиль')
      throw err
    }
  }

  return (
    <main className={styles.profilePage}>
      <div className={styles.ProfileContainer}>
        <ProfileSidebar />
        <EditProfileForm user={user} onSave={handleSave} error={error} />
      </div>
    </main>
  )
}
