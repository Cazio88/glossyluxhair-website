// src/index.js

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { store, persistor } from './components/redux/store'; // Import store and persistor
import { Provider } from 'react-redux';
import { PersistGate } from "redux-persist/integration/react"; // Import PersistGate
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}> {/* Wrap with PersistGate */}
      <App />
    </PersistGate>
  </Provider>
);

// Optional: Measure performance
reportWebVitals();
