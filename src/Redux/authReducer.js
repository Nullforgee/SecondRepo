import { LOGIN, LOGOUT, REGISTER_USER } from './ActionsTypes';

const initialState = {
  isAuthenticated: false,
  user: null,
  users: [],
};

export default function authReducer(state = initialState, action) {
  switch (action.type) {
    case REGISTER_USER:
      return { ...state, users: [...state.users, action.payload] };
    case LOGIN:
      return { ...state, isAuthenticated: true, user: action.payload };
    case LOGOUT:
      return { ...state, isAuthenticated: false, user: null };
    default:
      return state;
  }
}
