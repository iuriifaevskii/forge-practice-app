import React, { useEffect, useState } from 'react';
import { view } from '@forge/bridge';
import { Router, Route, Routes } from 'react-router';
import ForgeReconciler, { Text } from '@forge/react';
import RepoListPage from './components/RepoListPage';
import TokenPage from './components/TokenPage';
import HomePage from './components/HomePage';
import { PATHS } from './constants/path';

function App() {
  const [historyState, setHistoryState] = useState(null);
  const [navigator, setNavigator] = useState(null);
  const historyCleanupRef = React.useRef(null);

  useEffect(() => {
    (async () => {
      const history = await view.createHistory();
      setNavigator(history);

      setHistoryState({
        action: history.action,
        location: history.location,
      });
      const unsubscribe = await history.listen((location, action) => {
        setHistoryState({
          action,
          location,
        });
      });

      historyCleanupRef.current = unsubscribe;
    })();
  }, []);

  const handleUnload = () => {
    if (historyCleanupRef.current) {
      historyCleanupRef.current();
    }
  };

  useEffect(() => {
    window.addEventListener('unload', handleUnload);
    return () => {
      window.removeEventListener('unload', handleUnload);
    };
  }, []);

  if (!navigator || !historyState) {
    return <Text>Loading...</Text>;
  }

  return (
    <Router
      navigator={navigator}
      navigationType={historyState.action}
      location={historyState.location}
    >
      <Routes>
        <Route path={PATHS.TOKEN} element={<TokenPage />}></Route>
        <Route path={PATHS.PR_LIST} element={<RepoListPage />}></Route>
        <Route path={PATHS.HOME} element={<HomePage />}></Route>
      </Routes>
    </Router>
  );
}

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
