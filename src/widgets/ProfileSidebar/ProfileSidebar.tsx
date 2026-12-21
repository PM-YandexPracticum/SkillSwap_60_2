import RequestIcon from '../../shared/assets/icons/request.svg';
import MessageIcon from '../../shared/assets/icons/message-text.svg';
import LikeIcon from '../../shared/assets/icons/like.svg';
import IdeaIcon from '../../shared/assets/icons/idea.svg';
import UserIcon from '../../shared/assets/icons/user.svg';
import styles from './ProfileSidebar.module.css';
import {    ProfileNavItem  } from '../../components/ui/ProfileNavItem/ProfileNavItem';
import {useLocation} from 'react-router-dom';
import { ROUTES } from '@/shared/lib/constants';

const MENU_ITEMS = [ 
        {
            icon: RequestIcon,
            label: 'Заявки',
             path: '#'
            },
        {
             icon: MessageIcon ,
            label: 'Мои обмены',
             path: '#'
                },
        {
             icon: LikeIcon ,
            label: 'Избранное', 
            path: ROUTES.FAVORITES
                },
        {
             icon: IdeaIcon ,
            label: 'Мои навыки',
             path: '#'
            },
        {
             icon: UserIcon ,
            label: 'Личные данные', 
            path: ROUTES.PROFILE
        },
    ]

export const ProfileSidebar = () => { 
    const location = useLocation();
    function isActive(path: string) {
         if (path === '/') return location.pathname === '/'
         return location.pathname === path || location.pathname.startsWith(`${path}/`);
    }
   return ( 
     <aside className={styles.Sidebar} aria-label="Боковое меню профиля">
            <div className={styles.SidebarContent}>
                <ul className={styles.SidebarList}>
                    {MENU_ITEMS.map((item) => (
                    <li key={item.label}>
                        <ProfileNavItem
                        icon={<img src={item.icon} alt="" />}
                        text={item.label}
                        to={item.path}
                        isActive={item.path !== undefined && isActive(item.path)}
                        />
                    </li>
                    ))}
                </ul>
            </div>
    </aside>
   )
}