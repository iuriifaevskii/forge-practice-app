import React, { useEffect, useState } from "react";
import { view } from "@forge/bridge";
import { Router, Route, Routes  } from "react-router";
import ForgeReconciler, { Text  } from '@forge/react';
import RepoListPage from "./components/RepoListPage";
import TokenPage from "./components/TokenPage";
import HomePage from "./components/HomePage";
import { PATHS } from "./constants/path";

function App() {
  const [historyState, setHistoryState] = useState(null);
  const [navigator, setNavigator] = useState(null);
  const historyCleanupRef = React.useRef(null);

  useEffect(() => {
    // We're using an immediately invoked function expression (IIFE) to handle async code in useEffect
    (async () => {
      // When the app mounts, we use the view API to create a history "log"
      const history = await view.createHistory();
      setNavigator(history);

      // The initial values of action and location will be the app URL
      setHistoryState({
        action: history.action,
        location: history.location,
      });
      // Listen for changes in the history "log"
      const unsubscribe = await history.listen((location, action) => {
        setHistoryState({
          action,
          location,
        });
      });

      // Store a reference to the cleanup function for when the user navigates away
      historyCleanupRef.current = unsubscribe;
    })();
  }, []);

  const handleUnload = () => {
    if (historyCleanupRef.current) {
      historyCleanupRef.current();
    }
  };

  // When the user navigates away from the app and the iframe gets removed, we clean up the history listener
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

