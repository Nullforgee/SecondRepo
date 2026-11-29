import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import ClubLogo from '../components/ClubLogo';
import NameSort from '../components/NameSort';

function ClubList() {
  const clubs = useSelector(state => state.clubs.clubs);
  const leagues = useSelector(state => state.leagues.leagues);
  const players = useSelector(state => state.players.players);
  const [leagueId, setLeagueId] = useState('');
  const [squadSize, setSquadSize] = useState('');
  const [order, setOrder] = useState('asc');
  const playerCounts = new Map();
  for (const player of players) {
    playerCounts.set(player.clubId, (playerCounts.get(player.clubId) ?? 0) + 1);
  }
  const visibleClubs = clubs.filter(club =>
    (!leagueId || String(club.leagueId) === leagueId) &&
    (squadSize === '' || (playerCounts.get(club.id) ?? 0) === Number(squadSize))
  ).sort((first, second) => first.name.localeCompare(second.name, 'fr') * (order === 'asc' ? 1 : -1));

  return (
    <>
      <h1>Liste des clubs</h1>
      <div className="page-actions">
        <p>Total des clubs : <strong>{clubs.length}</strong></p>
        <Link className="action-link" to="/addclub">Ajouter un club</Link>
      </div>
      <div className="list-filters">
        <label>Championnat
          <select value={leagueId} onChange={event => setLeagueId(event.target.value)}>
            <option value="">Tous les championnats</option>
            {leagues.map(league => <option key={league.id} value={league.id}>{league.name}</option>)}
          </select>
        </label>
        <label>Nombre de joueurs
          <input type="number" min="0" step="1" value={squadSize} onChange={event => setSquadSize(event.target.value)} />
        </label>
        <NameSort order={order} onChange={setOrder} />
        <button type="button" onClick={() => { setLeagueId(''); setSquadSize(''); }}>Effacer les filtres</button>
      </div>
      {visibleClubs.length === 0 && <p role="status">Aucun club ne correspond aux filtres.</p>}
      <div className="club-grid">
        {visibleClubs.map(club => (
          <article className="club-card" key={club.id}>
            <div className="club-heading">
              <ClubLogo club={club} />
              <h2>{club.name}</h2>
            </div>
            <div className="card-actions">
              <Link to={`/clubs/${club.id}/edit`} aria-label={`Modifier ${club.name}`}>Modifier</Link>
              <Link to={`/clubs/${club.id}`} aria-label={`Voir le détail de ${club.name}`}>Voir le détail</Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

export default ClubList;
