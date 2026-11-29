import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../Redux/AuthActions';
import PageBackground from '../components/PageBackground';

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  function submitLogin(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    if (dispatch(login(data.get('username').trim(), data.get('password')))) {
      navigate('/', { replace: true });
    } else {
      setError('login ou mot de passe n’est pas valide');
    }
  }

  return (
    <PageBackground section="morocco">
        <h1>Connexion</h1>
        <form className="club-card club-form" onSubmit={submitLogin} onChange={() => setError('')}>
          <label>Nom utilisateur
            <input name="username" autoComplete="username" required />
          </label>
          <label>Mot de passe
            <input name="password" type="password" autoComplete="current-password" required />
          </label>
          {error && <p role="alert">{error}</p>}
          <button className="action-link" type="submit">Se connecter</button>
        </form>
        <p><Link to="/register">Si vous n’êtes pas inscrit, inscrivez-vous maintenant !!!</Link></p>
    </PageBackground>
  );
}

export default Login;
