import {  Logo  } from '../../components/ui/Logo/Logo';                                         
import styles from './Footer.module.css';

export const Footer = () => { 
    return ( 
        <footer className={styles.footer}>
                <ul className={styles.footerInfo}>
                    <Logo />
                    <li>
                        <a href="#" className={styles.SkillSwap}>SkillSwap — 2025</a>
                    </li>
                </ul>
                <div className={styles.footerDetails}>
                <ul className={styles.FooterList}>
                        <li className={styles.FooterItems}>
                            <a href="#" className={styles.FooterNav}>О проекте</a>
                        </li> 
                        <li className={styles.FooterItems}>
                            <a href="#" className={styles.FooterNav}>Все навыки</a>
                        </li>
                </ul>         
                <ul className={styles.FooterList}>
                        <li className={styles.FooterItems}>
                            <a href="#" className={styles.FooterNav}>Контакты</a>
                        </li>
                        <li className={styles.FooterItems}>
                            <a href="#" className={styles.FooterNav}>
                                Блог
                            </a>
                        </li>
                </ul>
                <ul className={styles.FooterList}>
                        <li className={styles.FooterItems}>
                            <a href="#" className={styles.FooterNav}>
                                Политика конфиденциальности
                            </a>
                        </li>
                        <li className={styles.FooterItems}>
                            <a href="#" className={styles.FooterNav}>Пользовательское соглашение</a>
                        </li>
                </ul>
                </div>
        </footer>
    )
}