import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

function MatchList() {
  const matchs = useSelector(state => state.matchs.matchs);
  const clubs = useSelector(state => state.clubs.clubs);
  const [status, setStatus] = useState('');
  const [order, setOrder] = useState('desc');
  const visibleMatches = matchs
    .filter(match => !status || match.status === status)
    .sort((first, second) => {
      const firstDate = `${first.date}T${first.time || '00:00'}`;
      const secondDate = `${second.date}T${second.time || '00:00'}`;
      return firstDate.localeCompare(secondDate) * (order === 'asc' ? 1 : -1);
    });

  return (
    <>
      <h1>Liste des matchs</h1>
      <div className="page-actions">
        <p>Total des matchs : <strong>{matchs.length}</strong></p>
        <Link className="action-link" to="/addMatch">Ajouter un match</Link>
      </div>
      <div className="list-filters">
        <label>Statut
          <select value={status} onChange={event => setStatus(event.target.value)}>
            <option value="">Tous les statuts</option>
            <option>À venir</option>
            <option>Terminé</option>
          </select>
        </label>
        <label>Tri par date
          <select value={order} onChange={event => setOrder(event.target.value)}>
            <option value="desc">Du plus récent au plus ancien</option>
            <option value="asc">Du plus ancien au plus récent</option>
          </select>
        </label>
      </div>
      {visibleMatches.length === 0 && <p role="status">Aucun match ne correspond au filtre.</p>}
      <div className="club-grid">
        {visibleMatches.map(match => {
          const home = clubs.find(club => club.id === match.homeClubId);
          const away = clubs.find(club => club.id === match.awayClubId);
          const title = `${home?.name ?? 'Club inconnu'} – ${away?.name ?? 'Club inconnu'}`;

          return (
            <article className="club-card" key={match.id}>
              <h2>{title}</h2>
              <p>{match.date}{match.time && ` à ${match.time}`}</p>
              <p>Statut : {match.status}</p>
              {match.status === 'Terminé' && <p>Résultat : {match.homeScore}–{match.awayScore}</p>}
              <div className="card-actions">
                <Link to={`/matchs/${match.id}/edit`}>Modifier</Link>
                <Link to={`/matchs/${match.id}`}>Voir le détail</Link>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}

export default MatchList;
