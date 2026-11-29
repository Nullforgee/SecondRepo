import { matchs } from './initialData';
import { ADD_MATCH, UPDATE_MATCH } from './ActionsTypes';

export default function matchReducer(state = { matchs }, action) {
  switch (action.type) {
    case ADD_MATCH: {
      const id = Math.max(0, ...state.matchs.map(match => match.id)) + 1;
      const match = {
        ...action.payload,
        id,
        status: 'À venir',
        duration: 0,
        homeScore: null,
        awayScore: null,
        scorers: [],
      };
      return { ...state, matchs: [...state.matchs, match] };
    }
    case UPDATE_MATCH: {
      const { id, fields } = action.payload;
      return {
        ...state,
        matchs: state.matchs.map(match => match.id === id ? { ...match, ...fields } : match),
      };
    }
    default:
      return state;
  }
}
