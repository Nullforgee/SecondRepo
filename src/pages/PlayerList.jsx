import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import PlayerCard from '../components/PlayerCard';
import NameSort from '../components/NameSort';

function PlayerList() {
  const players = useSelector(state => state.players.players);
  const clubs = useSelector(state => state.clubs.clubs);
  const [clubId, setClubId] = useState('');
  const [order, setOrder] = useState('asc');
  const visiblePlayers = players
    .filter(player => !clubId || String(player.clubId) === clubId)
    .sort((first, second) => first.name.localeCompare(second.name, 'fr') * (order === 'asc' ? 1 : -1));

  return (
    <>
      <h1>Liste des joueurs</h1>
      <div className="page-actions">
        <p>Total des joueurs : <strong>{players.length}</strong></p>
        <Link className="action-link" to="/addplayer">Ajouter un joueur</Link>
      </div>
      <div className="list-filters">
        <label>Club
          <select value={clubId} onChange={event => setClubId(event.target.value)}>
            <option value="">Tous les clubs</option>
            {clubs.map(club => <option key={club.id} value={club.id}>{club.name}</option>)}
          </select>
        </label>
        <NameSort order={order} onChange={setOrder} />
      </div>
      {visiblePlayers.length === 0 && <p role="status">Aucun joueur ne correspond au filtre.</p>}
      <div className="club-grid">
        {visiblePlayers.map(player => <PlayerCard key={player.id} player={player} />)}
      </div>
    </>
  );
}

export default PlayerList;
