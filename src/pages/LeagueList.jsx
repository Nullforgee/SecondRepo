import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { loadLeagues } from '../Redux/ActionsCreators';
import NameSort from '../components/NameSort';

function LeagueList() {
  const dispatch = useDispatch();
  const { leagues, status, error } = useSelector(state => state.leagues);
  const [search, setSearch] = useState('');
  const [order, setOrder] = useState('asc');
  const visibleLeagues = leagues
    .filter(league => league.name.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((first, second) => first.name.localeCompare(second.name, 'fr') * (order === 'asc' ? 1 : -1));

  return (
    <>
      <h1>Liste des championnats</h1>
      <div className="page-actions">
        <p>Total des championnats : <strong>{leagues.length}</strong></p>
        <Link className="action-link" to="/addLeague">Ajouter un championnat</Link>
      </div>
      {status === 'loading' && <p role="status">Chargement des championnats…</p>}
      {error && (
        <div>
          <p role="alert">{error}</p>
          <button type="button" onClick={() => dispatch(loadLeagues())}>Réessayer</button>
        </div>
      )}
      <div className="list-filters">
        <label>Rechercher par nom
          <input type="search" value={search} onChange={event => setSearch(event.target.value)} />
        </label>
        <NameSort order={order} onChange={setOrder} />
      </div>
      {visibleLeagues.length === 0 && <p role="status">Aucun championnat ne correspond à la recherche.</p>}
      <div className="league-grid">
        {visibleLeagues.map(league => (
          <article className="league-card" key={league.id}>
            <h2>{league.name}</h2>
            <p>{league.country}</p>
            <p>Saison : {league.season || 'Non renseignée'}</p>
            <div className="card-actions">
              <Link to={`/leagues/${league.id}`} aria-label={`Voir le détail de ${league.name}`}>Voir le détail</Link>
              <Link to={`/leagues/${league.id}/edit`} aria-label={`Modifier ${league.name}`}>Modifier</Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

export default LeagueList;
