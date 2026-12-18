import RequestIcon from '../../shared/assets/icons/request.svg?react';
import MessageIcon from '../../shared/assets/icons/message-text.svg?react';
import LikeIcon from '../../shared/assets/icons/like.svg?react';
import IdeaIcon from '../../shared/assets/icons/idea.svg?react';
import UserIcon from '../../shared/assets/icons/user.svg?react';
import styles from './ProfileSidebar.module.css';
import {    ProfileNavItem  } from '../../components/ui/ProfileNavItem/ProfileNavItem';
export const Sidebar = () => { 
   return ( 
     <aside className={styles.Sidebar}>
            <div className={styles.SidebarContent}>
                <ul className={styles.SidebarList}>
                    <ProfileNavItem icon={<RequestIcon />} text={"Заявки"} to={"#"} isActive={false} />
                    <ProfileNavItem icon={<MessageIcon />} text={"Мои обмены"} to={"#"} isActive={false} />
                    <ProfileNavItem icon={<LikeIcon />} text={"Избранное"} to={"/src/pages/FavoritesPage/index.tsx"} isActive={false} />
                    <ProfileNavItem icon={<IdeaIcon />} text={"Мои навыки"} to={"#"} isActive={false} />
                    <ProfileNavItem icon={<UserIcon />} text={"Личные данные"} to={"#"} isActive={true} />
                </ul>
            </div>
    </aside>
   )
}