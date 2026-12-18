import {  Logo  } from '../../components/ui/Logo/Logo';                                         
import styles from './Footer.module.css';
import {    Link    } from 'react-router-dom';


export const Footer = () => { 
    return ( 
        <footer className={styles.footer}>
                <ul className={styles.footerInfo}>
                    <Logo />
                    <li aria-label="SkillSwap — 2026">
                        <p  className={styles.SkillSwap}>SkillSwap — 2026</p>
                    </li>
                </ul>
                <div className={styles.footerDetails}>
                <ul className={styles.FooterList}>
                        <li className={styles.FooterItems} aria-label="О Проекте">
                            <Link to="#" className={styles.FooterNav} >О проекте</Link>
                        </li> 
                        <li className={styles.FooterItems} aria-label="Все навыки">
                            <Link to="#" className={styles.FooterNav}>Все навыки</Link>
                        </li>
                </ul>         
                <ul className={styles.FooterList}>
                        <li className={styles.FooterItems} aria-label="Контакты">
                            <Link to="#" className={styles.FooterNav}>Контакты</Link>
                        </li>
                        <li className={styles.FooterItems} aria-label="Блог">
                            <Link to="#" className={styles.FooterNav}>
                                Блог
                            </Link>
                        </li>
                </ul>
                <ul className={styles.FooterList}>
                        <li className={styles.FooterItems} aria-label="Политика конфиденциальности">
                            <Link to="#" className={styles.FooterNav}>
                                Политика конфиденциальности
                            </Link>
                        </li>
                        <li className={styles.FooterItems} aria-label="Пользовательское соглашение">
                            <Link to="#" className={styles.FooterNav}>Пользовательское соглашение</Link>
                        </li>
                </ul>
                </div>
        </footer>
    )
}