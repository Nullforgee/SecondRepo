import { useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import ClubLogo from '../components/ClubLogo';
import PlayerCard from '../components/PlayerCard';

function ClubDetail() {
  const { id } = useParams();
  const club = useSelector(state => state.clubs.clubs.find(item => String(item.id) === id));
  const league = useSelector(state => state.leagues.leagues.find(item => item.id === club?.leagueId));
  const players = useSelector(state => state.players.players);
  const matchs = useSelector(state => state.matchs.matchs);

  if (!club) {
    return (
      <>
        <h1>Détail du club</h1>
        <p>Club introuvable.</p>
        <Link to="/clubs">Retour aux clubs</Link>
      </>
    );
  }

  const squad = players.filter(player => player.clubId === club.id);
  const playedMatches = matchs.filter(match =>
    match.status === 'Terminé' && (match.homeClubId === club.id || match.awayClubId === club.id)
  );
  const wins = playedMatches.filter(match => {
    const { homeClubId, homeScore, awayScore } = match;
    if (!Number.isFinite(homeScore) || !Number.isFinite(awayScore)) {
      return false;
    }
    return homeClubId === club.id ? homeScore > awayScore : awayScore > homeScore;
  });

  return (
    <>
      <div className="club-heading club-title">
        <ClubLogo club={club} />
        <h1>{club.name}</h1>
      </div>
      <dl className="club-card">
        <dt>Abréviation</dt><dd>{club.abbreviation}</dd>
        <dt>Pays</dt><dd>{club.country}</dd>
        <dt>Ville</dt><dd>{club.city}</dd>
        <dt>Championnat</dt>
        <dd>{league ? <Link to={`/leagues/${league.id}`}>{league.name}</Link> : 'Championnat introuvable'}</dd>
      </dl>
      <h2>Statistiques</h2>
      <dl className="counters">
        <div className="counter"><dt>Joueurs</dt><dd>{squad.length}</dd></div>
        <div className="counter"><dt>Matchs joués</dt><dd>{playedMatches.length}</dd></div>
        <div className="counter"><dt>Victoires</dt><dd>{wins.length}</dd></div>
      </dl>
      <h2>Effectif</h2>
      {squad.length === 0 ? <p>Aucun joueur dans ce club.</p> : (
        <div className="club-grid">
          {squad.map(player => <PlayerCard key={player.id} player={player} heading="h3" />)}
        </div>
      )}
      <p className="card-actions">
        <Link to="/clubs">Retour aux clubs</Link>
        <Link to={`/clubs/${club.id}/edit`}>Modifier</Link>
      </p>
    </>
  );
}

export default ClubDetail;
