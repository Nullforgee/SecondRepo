import { REQUEST_PROTECTED_PAGE } from './ActionsTypes';

const loggerMiddleware = ({ getState }) => next => action => {
  if (process.env.NODE_ENV === 'development') {
    console.info(action.type);
  }
  if (action.type === REQUEST_PROTECTED_PAGE) {
    return getState().auth.isAuthenticated;
  }
  return next(action);
};

export default loggerMiddleware;
