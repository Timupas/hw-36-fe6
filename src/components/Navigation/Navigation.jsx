import { NavLink } from 'react-router-dom';
import styles from './Navigation.module.css';

export const Navigation = () => (
  <nav className={styles.nav}>
    <NavLink className={styles.link} to="/contacts">
      Contacts
    </NavLink>
  </nav>
);
