import { useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { scorersForClub } from '../Redux/matchScorers';

function MatchTeam({ label, clubId, name, match, score, players }) {
  const finished = match.status === 'Terminé';
  const scorers = finished ? scorersForClub(match, clubId, players) : [];

  return (
    <section className="club-card">
      <h2>{label} · {name}</h2>
      <p>Score : {finished ? score : 'À jouer'}</p>
      <h3>Buteurs</h3>
      {scorers.length ? (
        <ul>
          {scorers.map(({ playerId, goals }) => (
            <li key={playerId}>
              {players.find(player => player.id === playerId)?.name ?? 'Joueur inconnu'} · {goals} {goals === 1 ? 'but' : 'buts'}
            </li>
          ))}
        </ul>
      ) : <p>Aucun buteur renseigné.</p>}
    </section>
  );
}

function MatchDetail() {
  const { id } = useParams();
  const match = useSelector(state => state.matchs.matchs.find(item => String(item.id) === id));
  const clubs = useSelector(state => state.clubs.clubs);
  const league = useSelector(state => state.leagues.leagues.find(item => item.id === match?.leagueId));
  const players = useSelector(state => state.players.players);

  if (!match) {
    return (
      <>
        <h1>Détail du match</h1>
        <p>Match introuvable.</p>
        <Link to="/matchs">Retour aux matchs</Link>
      </>
    );
  }

  const home = clubs.find(club => club.id === match.homeClubId)?.name ?? 'Club inconnu';
  const away = clubs.find(club => club.id === match.awayClubId)?.name ?? 'Club inconnu';
  const finished = match.status === 'Terminé';
  const winner = match.homeScore > match.awayScore ? home : away;

  return (
    <>
      <h1>{home} – {away}</h1>
      {finished && <p><strong>{match.homeScore === match.awayScore ? 'Match nul' : `Vainqueur : ${winner}`}</strong></p>}
      <dl className="club-card">
        <dt>Championnat</dt><dd>{league?.name ?? 'Non renseigné'}</dd>
        <dt>Pays</dt><dd>{league?.country || 'Non renseigné'}</dd>
        <dt>Stade</dt><dd>{match.stadium || 'Non renseigné'}</dd>
        <dt>Date</dt><dd>{match.date}</dd>
        <dt>Heure</dt><dd>{match.time || 'Non renseignée'}</dd>
        <dt>Statut</dt><dd>{match.status}</dd>
        <dt>Durée</dt><dd>{finished ? (match.duration == null ? 'Non renseignée' : `${match.duration} min`) : '0 min'}</dd>
      </dl>
      <div className="club-grid">
        <MatchTeam label="Domicile" clubId={match.homeClubId} name={home} match={match} score={match.homeScore} players={players} />
        <MatchTeam label="Extérieur" clubId={match.awayClubId} name={away} match={match} score={match.awayScore} players={players} />
      </div>
      <p className="card-actions">
        <Link to="/matchs">Retour aux matchs</Link>
        <Link to={`/matchs/${match.id}/edit`}>Modifier</Link>
      </p>
    </>
  );
}

export default MatchDetail;
