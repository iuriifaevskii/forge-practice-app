import React from 'react';
import ForgeReconciler, { Text } from '@forge/react';

function App() {
  return <Text>Init Page</Text>;
}

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
