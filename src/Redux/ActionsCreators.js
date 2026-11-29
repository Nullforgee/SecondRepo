import { ADD_CLUB, UPDATE_CLUB, ADD_LEAGUE, UPDATE_LEAGUE, ADD_MATCH, UPDATE_MATCH, ADD_PLAYER, UPDATE_PLAYER, LEAGUES_LOADING, LEAGUES_LOADED, LEAGUES_FAILED } from './ActionsTypes';
import { referenceLeagues } from './initialData';

const leaguesUrl = 'https://worldcup26.ir/get/soccer/leagues';
const referenceIds = { 'eng.1': 1, 'esp.1': 2, 'mar.1': 3, 'ita.1': 4 };

export const addLeague = fields => ({ type: ADD_LEAGUE, payload: fields });
export const updateLeague = (id, fields) => ({ type: UPDATE_LEAGUE, payload: { id, fields } });
export const addClub = fields => ({ type: ADD_CLUB, payload: fields });
export const updateClub = (id, fields) => ({ type: UPDATE_CLUB, payload: { id, fields } });
export const addPlayer = fields => ({ type: ADD_PLAYER, payload: fields });
export const updatePlayer = (id, fields) => ({ type: UPDATE_PLAYER, payload: { id, fields } });
export const addMatch = fields => ({ type: ADD_MATCH, payload: fields });
export const updateMatch = (id, fields) => ({ type: UPDATE_MATCH, payload: { id, fields } });

function convertLeagues(data) {
  if (!Array.isArray(data?.leagues) || data.leagues.length === 0) {
    throw new Error('La réponse de l’API ne contient aucun championnat.');
  }

  const leagues = data.leagues.map(league => {
    const apiId = Number(league?.id);
    if (!Number.isSafeInteger(apiId) || apiId <= 4 || typeof league.name !== 'string') {
      throw new Error('Le format des championnats reçus est invalide.');
    }

    const id = referenceIds[league.slug] ?? apiId;
    const reference = referenceLeagues.find(item => item.id === id);

    return {
      id,
      name: reference?.name ?? league.name,
      country: reference?.country ?? league.country ?? '',
      season: league.season?.display_name ?? '',
      year: league.season?.year ?? null,
      statistics: {
        matchs: league.coverage?.matches ?? 0,
        clubs: league.coverage?.clubs ?? 0,
      },
      status: league.active ? 'active' : 'suspendu',
    };
  });

  const missingLeagues = referenceLeagues.filter(reference =>
    !leagues.some(league => league.id === reference.id)
  );

  return [...leagues, ...missingLeagues];
}

export const loadLeagues = () => async (dispatch, getState) => {
  const { status } = getState().leagues;
  if (status === 'loading' || status === 'loaded') {
    return;
  }

  dispatch({ type: LEAGUES_LOADING });
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(leaguesUrl, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`L’API des championnats a répondu avec une erreur (HTTP ${response.status}).`);
    }
    const leagues = convertLeagues(await response.json());
    dispatch({ type: LEAGUES_LOADED, payload: leagues });
  } catch (error) {
    dispatch({
      type: LEAGUES_FAILED,
      payload: error instanceof TypeError || error.name === 'AbortError'
        ? 'Impossible de joindre l’API des championnats.'
        : error.message,
    });
  } finally {
    clearTimeout(timeout);
  }
};
