import {AvatarPicker} from '../../components/ui/AvatarPicker/AvatarPicker';
import {ProfileDetailsForm} from '../../widgets/ProfileDetailsForm/ProfileDetailsForm';
import  avatarProfile  from '../../shared/assets/images/ProfilePage/avatarProfile.jpg';
import styles from './EditProfileForm.module.css';


const mockDataProfile = { 
    email: 'Mariia@gmail.com',
  name: 'Мария',
  birthDate: '1995-10-28',
  cityId: 'moscow',
  gender: 'female',
  aboutMe: 'Люблю учиться новому, особенно если это можно делать за чаем и в пижаме. Всегда готова пообщаться и обменяться чем‑то интересным!',
}

export const EditProfileForm = () => { 
    return ( 
        <div className={styles.EditProfileForm}>
            <ProfileDetailsForm initialValue={mockDataProfile} />
            <AvatarPicker image={avatarProfile} />
        </div>
    )
}