import { applyMiddleware, legacy_createStore as createStore } from 'redux';
import { thunk } from 'redux-thunk';
import rootReducer from './rootReducer';
import loggerMiddleware from './loggerMiddleware';

const store = createStore(rootReducer, applyMiddleware(thunk, loggerMiddleware));

export default store;
