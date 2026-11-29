import { useDispatch, useSelector } from 'react-redux';
import { loadLeagues } from '../Redux/ActionsCreators';

function matchTime({ date, time }) {
  return new Date(`${date}T${time || '23:59:59.999'}`).getTime();
}

function Home() {
  const dispatch = useDispatch();
  const { leagues, status, error } = useSelector(state => state.leagues);
  const clubs = useSelector(state => state.clubs.clubs);
  const playerCount = useSelector(state => state.players.players.length);
  const matchs = useSelector(state => state.matchs.matchs);

  const now = Date.now();
  const upcomingMatches = matchs
    .filter(match => match.status === 'À venir' && matchTime(match) > now)
    .sort((first, second) => matchTime(first) - matchTime(second));

  const counters = [
    ['Championnats', leagues.length],
    ['Clubs', clubs.length],
    ['Matchs à venir', upcomingMatches.length],
    ['Joueurs', playerCount],
  ];
  const nextMatches = upcomingMatches.slice(0, 5);

  return (
    <>
      <h1>Accueil</h1>
      {status === 'loading' && <p role="status">Chargement des championnats…</p>}
      {error && (
        <div>
          <p role="alert">{error} Les championnats de l’annexe restent affichés.</p>
          <button type="button" onClick={() => dispatch(loadLeagues())}>Réessayer</button>
        </div>
      )}
      <dl className="counters">
        {counters.map(([label, count]) => (
          <div className="counter" key={label}>
            <dt>{label}</dt>
            <dd>{count}</dd>
          </div>
        ))}
      </dl>
      <section className="matches">
        <h2>Prochains matchs</h2>
        {nextMatches.length === 0 ? (
          <p>Aucun match à venir.</p>
        ) : (
          <ul>
            {nextMatches.map(({ id, homeClubId, awayClubId, date, time }) => {
              const homeClub = clubs.find(club => club.id === homeClubId);
              const awayClub = clubs.find(club => club.id === awayClubId);
              return <li key={id}>{homeClub.name} – {awayClub.name} · {date}{time && ` à ${time}`}</li>;
            })}
          </ul>
        )}
      </section>
    </>
  );
}

export default Home;
