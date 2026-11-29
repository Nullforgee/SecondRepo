import { LOGIN, LOGOUT, REGISTER_USER, REQUEST_PROTECTED_PAGE } from './ActionsTypes';

export const registerUser = account => (dispatch, getState) => {
  const { users } = getState().auth;
  if (users.some(user => user.username === account.username)) {
    return false;
  }

  dispatch({ type: REGISTER_USER, payload: account });
  return true;
};

export const login = (username, password) => (dispatch, getState) => {
  const account = getState().auth.users.find(user => user.username === username && user.password === password);
  if (!account) {
    return false;
  }

  const { nom, prenom, email } = account;
  dispatch({ type: LOGIN, payload: { nom, prenom, username, email } });
  return true;
};

export const logout = () => ({ type: LOGOUT });

export const requestProtectedPage = pathname => ({ type: REQUEST_PROTECTED_PAGE, payload: pathname });
