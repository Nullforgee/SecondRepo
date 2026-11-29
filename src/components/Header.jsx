import { Link, NavLink } from 'react-router-dom';

function Header() {
  return (
    <header className="site-header">
      <nav className="navigation" aria-label="Navigation principale">
        <Link className="brand" to="/">FIFA</Link>
        <div className="navigation-links">
          <NavLink to="/about">À propos</NavLink>
          <NavLink to="/leagues">Championnats</NavLink>
          <NavLink to="/clubs">Clubs</NavLink>
          <NavLink to="/matchs">Matchs</NavLink>
          <NavLink to="/players">Joueurs</NavLink>
        </div>
        <Link className="logout" to="/logout">Déconnexion</Link>
      </nav>
    </header>
  );
}

export default Header;
