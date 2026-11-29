import { useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import PlayerPhoto from '../components/PlayerPhoto';

function PlayerDetail() {
  const { id } = useParams();
  const player = useSelector(state => state.players.players.find(item => String(item.id) === id));
  const club = useSelector(state => state.clubs.clubs.find(item => item.id === player?.clubId));
  const matchs = useSelector(state => state.matchs.matchs);

  if (!player) {
    return (
      <>
        <h1>Détail du joueur</h1>
        <p>Joueur introuvable.</p>
        <Link to="/players">Retour aux joueurs</Link>
      </>
    );
  }

  let played = 0;
  let goals = 0;
  for (const match of matchs) {
    if (match.status !== 'Terminé') {
      continue;
    }
    const matchGoals = (match.scorers ?? [])
      .filter(scorer => scorer.playerId === player.id)
      .reduce((total, scorer) => total + scorer.goals, 0);
    if (match.playerIds?.includes(player.id) || matchGoals > 0) {
      played += 1;
      goals += matchGoals;
    }
  }

  return (
    <>
      <div className="club-heading club-title">
        <PlayerPhoto player={player} />
        <h1>{player.name}</h1>
      </div>
      <dl className="club-card">
        <dt>Âge</dt><dd>{player.age} ans</dd>
        <dt>Pays d’origine</dt><dd>{player.country || 'Non renseigné'}</dd>
        <dt>Poste</dt><dd>{player.position}</dd>
        <dt>Numéro de maillot</dt><dd>{player.number ?? 'Non renseigné'}</dd>
        <dt>Club</dt>
        <dd>{club ? <Link to={`/clubs/${club.id}`}>{club.name}</Link> : 'Club introuvable'}</dd>
      </dl>
      <h2>Statistiques</h2>
      <dl className="counters">
        <div className="counter"><dt>Matchs joués</dt><dd>{played}</dd></div>
        <div className="counter"><dt>Buts</dt><dd>{goals}</dd></div>
      </dl>
      <p className="card-actions">
        <Link to="/players">Retour aux joueurs</Link>
        <Link to={`/players/${player.id}/edit`}>Modifier</Link>
      </p>
    </>
  );
}

export default PlayerDetail;
