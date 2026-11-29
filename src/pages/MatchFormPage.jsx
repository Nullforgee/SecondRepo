import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { addMatch, loadLeagues, updateMatch } from '../Redux/ActionsCreators';
import { scorersForClub } from '../Redux/matchScorers';

function TeamResult({ label, team, score, players, scorers }) {
  return (
    <fieldset className="match-fields">
      <legend>{label} · {team}</legend>
      <label>{`Score ${label.toLowerCase()}`}
        <input name={`${label}Score`} type="number" min="0" step="1" defaultValue={score ?? ''} required />
      </label>
      {players.length === 0 && <p>Aucun joueur dans cet effectif.</p>}
      {players.map(player => (
        <label key={player.id}>{`Buts de ${player.name}`}
          <input
            name={`${label}Goals-${player.id}`}
            type="number"
            min="0"
            step="1"
            defaultValue={scorers.find(scorer => scorer.playerId === player.id)?.goals ?? 0}
          />
        </label>
      ))}
    </fieldset>
  );
}

function MatchForm({ match }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { leagues, error: leagueError } = useSelector(state => state.leagues);
  const clubs = useSelector(state => state.clubs.clubs);
  const players = useSelector(state => state.players.players);
  const [leagueId, setLeagueId] = useState('');
  const [homeId, setHomeId] = useState('');
  const [awayId, setAwayId] = useState('');
  const [status, setStatus] = useState(match?.status ?? 'À venir');
  const [error, setError] = useState('');

  const activeLeague = leagues.find(league => league.id === match?.leagueId);
  const leagueClubs = clubs.filter(club => String(club.leagueId) === leagueId);
  const homeClub = clubs.find(club => club.id === match?.homeClubId);
  const awayClub = clubs.find(club => club.id === match?.awayClubId);
  const homeScorers = match ? scorersForClub(match, match.homeClubId, players) : [];
  const awayScorers = match ? scorersForClub(match, match.awayClubId, players) : [];
  const homePlayers = match ? players.filter(player =>
    homeScorers.some(scorer => scorer.playerId === player.id) ||
    (player.clubId === match.homeClubId && !awayScorers.some(scorer => scorer.playerId === player.id))
  ) : [];
  const awayPlayers = match ? players.filter(player =>
    awayScorers.some(scorer => scorer.playerId === player.id) ||
    (player.clubId === match.awayClubId && !homeScorers.some(scorer => scorer.playerId === player.id))
  ) : [];

  function changeLeague(event) {
    const nextLeague = event.target.value;
    const available = clubs.filter(club => String(club.leagueId) === nextLeague);
    setLeagueId(nextLeague);
    if (!available.some(club => String(club.id) === homeId)) setHomeId('');
    if (!available.some(club => String(club.id) === awayId)) setAwayId('');
  }

  function saveMatch(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const schedule = { stadium: data.get('stadium').trim(), date: data.get('date'), time: data.get('time') };

    if (!match) {
      if (homeId === awayId || !leagueClubs.some(club => String(club.id) === homeId) ||
          !leagueClubs.some(club => String(club.id) === awayId)) {
        setError('Choisissez deux clubs différents du championnat.');
        return;
      }
      dispatch(addMatch({ ...schedule, leagueId: Number(leagueId), homeClubId: Number(homeId), awayClubId: Number(awayId) }));
    } else if (status === 'Terminé') {
      const homeScore = Number(data.get('DomicileScore'));
      const awayScore = Number(data.get('ExtérieurScore'));
      const readScorers = (team, label, clubId) => team.map(player => ({
        playerId: player.id,
        clubId,
        goals: Number(data.get(`${label}Goals-${player.id}`)),
      })).filter(scorer => scorer.goals > 0);
      const homeGoals = readScorers(homePlayers, 'Domicile', match.homeClubId);
      const awayGoals = readScorers(awayPlayers, 'Extérieur', match.awayClubId);
      if (homeGoals.reduce((total, scorer) => total + scorer.goals, 0) > homeScore ||
          awayGoals.reduce((total, scorer) => total + scorer.goals, 0) > awayScore) {
        setError('Les buts attribués aux joueurs ne peuvent pas dépasser le score de leur équipe.');
        return;
      }
      dispatch(updateMatch(match.id, {
        ...schedule,
        status,
        homeScore,
        awayScore,
        duration: Number(data.get('duration')),
        scorers: [...homeGoals, ...awayGoals],
      }));
    } else {
      dispatch(updateMatch(match.id, { ...schedule, status, duration: 0, homeScore: null, awayScore: null, scorers: [] }));
    }
    navigate('/matchs');
  }

  return (
    <>
      {!match && leagueError && (
        <div>
          <p role="alert">{leagueError}</p>
          <button type="button" onClick={() => dispatch(loadLeagues())}>Réessayer</button>
        </div>
      )}
      <form className="club-form club-card match-form" onSubmit={saveMatch} onChange={() => setError('')}>
        {match ? (
          <dl>
            <dt>Championnat</dt><dd>{activeLeague?.name ?? 'Non renseigné'}</dd>
            <dt>Club à domicile</dt><dd>{homeClub?.name ?? 'Club inconnu'}</dd>
            <dt>Club à l’extérieur</dt><dd>{awayClub?.name ?? 'Club inconnu'}</dd>
          </dl>
        ) : (
          <>
            <label>Championnat
              <select value={leagueId} onChange={changeLeague} required>
                <option value="" disabled>Choisir un championnat</option>
                {leagues.map(league => <option key={league.id} value={league.id}>{league.name}</option>)}
              </select>
            </label>
            <label>Club à domicile
              <select value={homeId} onChange={event => setHomeId(event.target.value)} disabled={!leagueId} required>
                <option value="" disabled>Choisir le club à domicile</option>
                {leagueClubs.filter(club => String(club.id) !== awayId)
                  .map(club => <option key={club.id} value={club.id}>{club.name}</option>)}
              </select>
            </label>
            <label>Club à l’extérieur
              <select value={awayId} onChange={event => setAwayId(event.target.value)} disabled={!leagueId} required>
                <option value="" disabled>Choisir le club à l’extérieur</option>
                {leagueClubs.filter(club => String(club.id) !== homeId)
                  .map(club => <option key={club.id} value={club.id}>{club.name}</option>)}
              </select>
            </label>
            {leagueId && leagueClubs.length < 2 && <p>Ce championnat doit avoir au moins deux clubs pour programmer un match.</p>}
          </>
        )}
        <label>Stade
          <input name="stadium" defaultValue={match?.stadium ?? ''} required={!match} pattern={'.*\\S.*'} />
        </label>
        <label>Date
          <input name="date" type="date" defaultValue={match?.date ?? ''} required />
        </label>
        <label>Heure
          <input name="time" type="time" defaultValue={match?.time ?? ''} required={!match} />
        </label>
        {match ? (
          <>
            <label>Statut
              <select value={status} onChange={event => setStatus(event.target.value)}>
                <option>À venir</option>
                <option>Terminé</option>
              </select>
            </label>
            <fieldset className="match-fields" hidden={status !== 'Terminé'} disabled={status !== 'Terminé'}>
              <legend>Résultat</legend>
              <label>Durée en minutes
                <input name="duration" type="number" min="1" step="1" defaultValue={match.duration || ''} required />
              </label>
              <TeamResult label="Domicile" team={homeClub?.name} score={match.homeScore} players={homePlayers} scorers={homeScorers} />
              <TeamResult label="Extérieur" team={awayClub?.name} score={match.awayScore} players={awayPlayers} scorers={awayScorers} />
            </fieldset>
          </>
        ) : <p>Statut : À venir</p>}
        {error && <p role="alert">{error}</p>}
        <button className="action-link" type="submit" disabled={!match && leagueClubs.length < 2}>
          {match ? 'Enregistrer' : 'Ajouter'}
        </button>
      </form>
    </>
  );
}

function MatchFormPage() {
  const { id } = useParams();
  const match = useSelector(state => state.matchs.matchs.find(item => String(item.id) === id));

  return (
    <>
      <h1>{id ? 'Modifier un match' : 'Ajouter un match'}</h1>
      <p><Link to="/matchs">Retour aux matchs</Link></p>
      {id && !match ? <p>Match introuvable.</p> : <MatchForm key={id ?? 'new'} match={match} />}
    </>
  );
}

export default MatchFormPage;
