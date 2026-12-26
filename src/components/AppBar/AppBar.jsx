import { useSelector } from 'react-redux';
import { selectIsLoggedIn } from '../../redux/authSelectors';
import { AuthNav } from '../AuthNav/AuthNav';
import { Navigation } from '../Navigation/Navigation';
import { UserMenu } from '../UserMenu/UserMenu';
import styles from './AppBar.module.css';

export const AppBar = () => {
  const isLoggedIn = useSelector(selectIsLoggedIn);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        {isLoggedIn ? (
          <>
            <Navigation />
            <UserMenu />
          </>
        ) : (
          <AuthNav />
        )}
      </div>
    </header>
  );
};
