import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../redux/authOperations';
import { selectUser } from '../../redux/authSelectors';
import styles from './UserMenu.module.css';

export const UserMenu = () => {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);

  return (
    <div className={styles.menu}>
      <p>{user.email}</p>
      <button type="button" onClick={() => dispatch(logout())}>
        Logout
      </button>
    </div>
  );
};
