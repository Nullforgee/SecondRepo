import { combineReducers } from 'redux';
import leagueReducer from './leagueReducer';
import clubReducer from './clubReducer';
import playerReducer from './playerReducer';
import matchReducer from './matchReducer';
import authReducer from './authReducer';

export default combineReducers({
  leagues: leagueReducer,
  clubs: clubReducer,
  players: playerReducer,
  matchs: matchReducer,
  auth: authReducer,
});
