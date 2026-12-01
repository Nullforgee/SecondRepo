import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import './index.css';
import HogwartsApp from './App';
import { createHogwartsStore } from './redux/store';

const root = ReactDOM.createRoot(document.getElementById('root'));
const store = createHogwartsStore();

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <HogwartsApp />
    </Provider>
  </React.StrictMode>
);
