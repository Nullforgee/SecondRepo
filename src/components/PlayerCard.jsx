import { Link } from 'react-router-dom';
import PlayerPhoto from './PlayerPhoto';

function PlayerCard({ player, heading: Heading = 'h2' }) {
  return (
    <article className="club-card">
      <div className="club-heading">
        <PlayerPhoto player={player} />
        <Heading>{player.name}</Heading>
      </div>
      <p>Numéro de maillot : {player.number ?? 'Non renseigné'}</p>
      <p>{player.position}</p>
      <div className="card-actions">
        <Link to={`/players/${player.id}/edit`} aria-label={`Modifier ${player.name}`}>Modifier</Link>
        <Link to={`/players/${player.id}`} aria-label={`Voir le détail de ${player.name}`}>Voir le détail</Link>
      </div>
    </article>
  );
}

export default PlayerCard;
