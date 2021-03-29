import React from 'react';
import store from './redux/store'
import Main from './components/Main';
import { Provider } from 'react-redux';

export default function App() {
  return (
    <Provider store={store}>
      <Main />
    </Provider>
  );
}