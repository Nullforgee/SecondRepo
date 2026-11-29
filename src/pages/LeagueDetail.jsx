import { useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';

function LeagueDetail() {
  const { id } = useParams();
  const { leagues, status } = useSelector(state => state.leagues);
  const league = leagues.find(item => String(item.id) === id);
  const clubCount = useSelector(state => state.clubs.clubs.filter(club => String(club.leagueId) === id).length);
  const matchCount = useSelector(state => state.matchs.matchs.filter(match => String(match.leagueId) === id).length);

  if (!league) {
    return (
      <>
        <h1>Détail du championnat</h1>
        <p>{status === 'idle' || status === 'loading' ? 'Chargement des championnats…' : 'Championnat introuvable.'}</p>
        <Link to="/leagues">Retour aux championnats</Link>
      </>
    );
  }

  return (
    <>
      <h1>{league.name}</h1>
      <dl className="league-card">
        <dt>Pays</dt><dd>{league.country}</dd>
        <dt>Saison</dt><dd>{league.season || 'Non renseignée'}</dd>
        <dt>Année</dt><dd>{league.year ?? 'Non renseignée'}</dd>
      </dl>
      <h2>Statistiques</h2>
      <dl className="counters">
        <div className="counter"><dt>Clubs</dt><dd>{clubCount}</dd></div>
        <div className="counter"><dt>Matchs</dt><dd>{matchCount}</dd></div>
      </dl>
      <div className="card-actions">
        <Link to="/leagues">Retour aux championnats</Link>
        <Link to={`/leagues/${id}/edit`}>Modifier</Link>
      </div>
    </>
  );
}

export default LeagueDetail;
