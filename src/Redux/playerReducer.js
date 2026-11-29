import { players } from './initialData';
import { ADD_PLAYER, UPDATE_PLAYER } from './ActionsTypes';

export default function playerReducer(state = { players }, action) {
  switch (action.type) {
    case ADD_PLAYER: {
      const id = Math.max(0, ...state.players.map(player => player.id)) + 1;
      return { ...state, players: [...state.players, { ...action.payload, id }] };
    }
    case UPDATE_PLAYER: {
      const { id, fields } = action.payload;
      return {
        ...state,
        players: state.players.map(player => player.id === id ? { ...player, ...fields } : player),
      };
    }
    default:
      return state;
  }
}
