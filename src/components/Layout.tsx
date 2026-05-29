import { NavLink, Outlet } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { selectCartItemsCount, selectCurrentUser } from '../store/selectors';
import { logout } from '../store/storeSlice';

export function Layout() {
  const dispatch = useAppDispatch();
  const currentUser = useAppSelector(selectCurrentUser);
  const cartCount = useAppSelector(selectCartItemsCount);

  return (
    <div className="app">
      <header className="header">
        <div className="container header__inner">
          <NavLink to="/" className="logo">
            TeeShop
          </NavLink>
          <nav className="nav">
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav__link active' : 'nav__link')}>
              Каталог
            </NavLink>
            <NavLink
              to="/cart"
              className={({ isActive }) => (isActive ? 'nav__link active' : 'nav__link')}
            >
              Корзина
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </NavLink>
            {!!currentUser && (
              <NavLink
                to="/profile"
                className={({ isActive }) => (isActive ? 'nav__link active' : 'nav__link')}
              >
                Личный кабинет
              </NavLink>
            )}
            {currentUser?.role === 'admin' && (
              <NavLink
                to="/admin/add-product"
                className={({ isActive }) => (isActive ? 'nav__link active' : 'nav__link')}
              >
                Добавить товар
              </NavLink>
            )}
          </nav>
          <div className="header__auth">
            {currentUser ? (
              <>
                <span className="header__user">{currentUser.fullName}</span>
                <button type="button" className="btn btn--ghost" onClick={() => dispatch(logout())}>
                  Выйти
                </button>
              </>
            ) : (
              <NavLink to="/login" className="btn btn--primary">
                Войти
              </NavLink>
            )}
          </div>
        </div>
      </header>
      <main className="main">
        <div className="container">
          <Outlet />
        </div>
      </main>
      <footer className="footer">
        <div className="container">
          <p>© 2026 TeeShop — магазин футболок</p>
        </div>
      </footer>
    </div>
  );
}
