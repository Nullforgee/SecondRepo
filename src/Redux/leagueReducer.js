import { ADD_LEAGUE, UPDATE_LEAGUE, LEAGUES_LOADING, LEAGUES_LOADED, LEAGUES_FAILED } from './ActionsTypes';
import { referenceLeagues } from './initialData';

const initialState = {
  leagues: referenceLeagues,
  status: 'idle',
  error: null,
  edits: {},
};

export default function leagueReducer(state = initialState, action) {
  switch (action.type) {
    case LEAGUES_LOADING:
      return { ...state, status: 'loading', error: null };
    case LEAGUES_LOADED:
      return {
        ...state,
        leagues: [
          ...action.payload.map(league => ({ ...league, ...state.edits[league.id] })),
          ...state.leagues.filter(league => league.id < 0),
        ],
        status: 'loaded',
        error: null,
      };
    case LEAGUES_FAILED:
      return { ...state, status: 'error', error: action.payload };
    case ADD_LEAGUE: {
      const id = Math.min(0, ...state.leagues.map(league => league.id)) - 1;
      const league = { ...action.payload, id, statistics: { matchs: 0, clubs: 0 }, status: 'active' };
      return { ...state, leagues: [...state.leagues, league] };
    }
    case UPDATE_LEAGUE: {
      const { id, fields } = action.payload;
      return {
        ...state,
        leagues: state.leagues.map(league => league.id === id ? { ...league, ...fields } : league),
        edits: state.status !== 'loaded' && id > 0 ? { ...state.edits, [id]: fields } : state.edits,
      };
    }
    default:
      return state;
  }
}
