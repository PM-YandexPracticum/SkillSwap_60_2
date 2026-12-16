import styles from './Logo.module.css';
import logo from "../../../shared/assets/images/logo.png";
import {    Link    }  from "react-router-dom";

export const Logo = () => { 
    return ( 
        <Link to="/">
        <div className={styles.logo}>
            <img src={logo} className={styles.logoImage} alt="логотип сайта" />
            <h1 className={styles.logoSkillSwap}>SkillSwap</h1>
        </div>
     </Link>
    )
}