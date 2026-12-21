import {ProfileSidebar} from '../../widgets/ProfileSidebar/ProfileSidebar';
import {EditProfileForm} from '../../widgets/EditProfileForm/EditProfileForm';
import styles from './ProfilePage.module.css';
export default function ProfilePage() {
  return (
    <main className={styles.profilePage}>
      <div className={styles.ProfileContainer}>
      <ProfileSidebar />
      <EditProfileForm />
      </div>
    </main>
  )
}
