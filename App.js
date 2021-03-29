import React from 'react';
import store from './redux/store'
import Main from './components/Main';
import { Provider } from 'react-redux';
import useCachedResources from './hooks/useCachedResources';

export default function App() {
  const isLoadingComplete = useCachedResources();
  return (
    <Provider store={store}>
      {isLoadingComplete && <Main />}
    </Provider>
  );
}