import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../Redux/AuthActions';
import PageBackground from '../components/PageBackground';

function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  function submitRegistration(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const password = data.get('password');

    if (password !== data.get('confirmation')) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }

    const account = {
      nom: data.get('nom').trim(),
      prenom: data.get('prenom').trim(),
      username: data.get('username').trim(),
      email: data.get('email').trim(),
      password,
    };

    if (dispatch(registerUser(account))) {
      navigate('/login', { replace: true });
    } else {
      setError('Ce nom utilisateur est déjà utilisé.');
    }
  }

  return (
    <PageBackground section="stadium">
        <h1>Inscription</h1>
        <form className="club-card club-form" onSubmit={submitRegistration} onChange={() => setError('')}>
          <label>Nom
            <input name="nom" autoComplete="family-name" required pattern={'.*\\S.*'} />
          </label>
          <label>Prénom
            <input name="prenom" autoComplete="given-name" required pattern={'.*\\S.*'} />
          </label>
          <label>Nom utilisateur
            <input name="username" autoComplete="username" required pattern={'.*\\S.*'} />
          </label>
          <label>Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>Mot de passe
            <input name="password" type="password" autoComplete="new-password" required />
          </label>
          <label>Confirmation du mot de passe
            <input name="confirmation" type="password" autoComplete="new-password" required />
          </label>
          {error && <p role="alert">{error}</p>}
          <button className="action-link" type="submit">S’inscrire</button>
        </form>
        <p><Link to="/login">Retour à la connexion</Link></p>
    </PageBackground>
  );
}

export default Register;
