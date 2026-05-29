import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { selectCurrentUser } from '../store/selectors';
import { login } from '../store/thunks';

export function LoginPage() {
  const dispatch = useAppDispatch();
  const currentUser = useAppSelector(selectCurrentUser);
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (currentUser) {
    navigate('/profile', { replace: true });
    return null;
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const err = dispatch(login(email, password));
    if (err) {
      setError(err);
      return;
    }
    navigate('/profile');
  };

  return (
    <section className="page page--narrow">
      <div className="auth-card">
        <h1>Вход в аккаунт</h1>
        <p className="auth-card__hint">Демо-аккаунты для тестирования:</p>
        <ul className="demo-accounts">
          <li>
            <strong>Админ:</strong> admin@store.ru / admin
          </li>
          <li>
            <strong>Покупатель:</strong> buyer@store.ru / buyer
          </li>
        </ul>

        <form onSubmit={handleSubmit} className="form">
          {error && <div className="alert alert--error">{error}</div>}
          <label className="form__label">
            Email
            <input
              type="email"
              className="form__input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="email@example.com"
            />
          </label>
          <label className="form__label">
            Пароль
            <input
              type="password"
              className="form__input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••"
            />
          </label>
          <button type="submit" className="btn btn--primary btn--full">
            Войти
          </button>
        </form>

        <p className="auth-card__footer">
          <Link to="/">← Вернуться в каталог</Link>
        </p>
      </div>
    </section>
  );
}
