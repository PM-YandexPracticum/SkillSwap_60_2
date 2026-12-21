import {AvatarPicker} from '../../components/ui/AvatarPicker/AvatarPicker';
import {ProfileDetailsForm} from '../../widgets/ProfileDetailsForm/ProfileDetailsForm';
import  avatarProfile  from '../../shared/assets/images/ProfilePage/avatarProfile.jpg';
import styles from './EditProfileForm.module.css';
import { useEffect, useState } from 'react'
import type { ProfileDetailsValue } from '@/components/ui/ProfileDetailsFields'


const mockDataProfile: ProfileDetailsValue = { 
    email: 'Mariia@gmail.com',
  name: 'Мария',
  birthDate: '1995-10-28',
  cityId: 'moscow',
  gender: 'female',
  aboutMe: 'Люблю учиться новому, особенно если это можно делать за чаем и в пижаме. Всегда готова пообщаться и обменяться чем‑то интересным!',
}

export const EditProfileForm = () => {
  const [avatarFile, setAvatarFile] = useState<File>()
  const [previewUrl, setPreviewUrl] = useState<string>()

  useEffect(() => {
    if (!avatarFile) return

    const url = URL.createObjectURL(avatarFile)
    setPreviewUrl(url)

    return () => URL.revokeObjectURL(url)
  }, [avatarFile])

  return (
    <div className={styles.EditProfileForm}>
      <ProfileDetailsForm
        initialValue={mockDataProfile}
        onSubmit={() => console.info('Сработало сохранение профиля')}
      />

      <AvatarPicker
        variant="profile"
        image={previewUrl ?? avatarProfile}
        onChange={setAvatarFile}
      />
    </div>
  )
}