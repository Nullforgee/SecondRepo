import { clubs } from './initialData';
import { ADD_CLUB, UPDATE_CLUB } from './ActionsTypes';

export default function clubReducer(state = { clubs }, action) {
  switch (action.type) {
    case ADD_CLUB: {
      const id = Math.max(0, ...state.clubs.map(club => club.id)) + 1;
      return { ...state, clubs: [...state.clubs, { ...action.payload, id }] };
    }
    case UPDATE_CLUB: {
      const { id, fields } = action.payload;
      return {
        ...state,
        clubs: state.clubs.map(club => club.id === id ? { ...club, ...fields } : club),
      };
    }
    default:
      return state;
  }
}
