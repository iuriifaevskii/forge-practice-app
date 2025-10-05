import React, { useState, lazy, Suspense } from 'react';
import { Button, Spinner } from '@forge/react';

const RepoPRListInner = lazy(() => import('./RepoPRListInner'));

const RepoPRList = ({ owner, repoName, token }) => {
  const [open, setOpen] = useState(false);

  if (!open) {
    return (
      <Button appearance="primary" onClick={() => setOpen(true)}>
        Load PRs
      </Button>
    );
  }

  return (
    <Suspense fallback={<Spinner />}>
      <RepoPRListInner owner={owner} repoName={repoName} token={token} />
    </Suspense>
  );
};

export default RepoPRList;
