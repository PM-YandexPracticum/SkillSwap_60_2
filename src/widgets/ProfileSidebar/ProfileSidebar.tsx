import RequestIcon from '../../shared/assets/icons/request.svg';
import MessageIcon from '../../shared/assets/icons/message-text.svg';
import LikeIcon from '../../shared/assets/icons/like.svg';
import IdeaIcon from '../../shared/assets/icons/idea.svg';
import UserIcon from '../../shared/assets/icons/user.svg';
import styles from './ProfileSidebar.module.css';
import {    ProfileNavItem  } from '../../components/ui/ProfileNavItem/ProfileNavItem';
export const ProfileSidebar = () => { 
   return ( 
     <aside className={styles.Sidebar} aria-label="Боковое меню профиля">
            <div className={styles.SidebarContent}>
                <ul className={styles.SidebarList}>
                    <ProfileNavItem icon={<img src={RequestIcon} />} text={"Заявки"} to={"#"} isActive={false} aria-label="Заявки"/>
                    <ProfileNavItem icon={<img src={MessageIcon} />} text={"Мои обмены"} to={"#"} isActive={false} aria-label="Мои обмены"/>
                    <ProfileNavItem icon={<img src={LikeIcon} />} text={"Избранное"} to={"/src/pages/FavoritesPage/index.tsx"} isActive={false} aria-label="Избранное"/>
                    <ProfileNavItem icon={<img src={IdeaIcon} />} text={"Мои навыки"} to={"#"} isActive={false} aria-label="Мои навыки"/>
                    <ProfileNavItem icon={<img src={UserIcon} />} text={"Личные данные"} to={"#"} isActive={false} aria-label="Личные данные"/>
                </ul>
            </div>
    </aside>
   )
}