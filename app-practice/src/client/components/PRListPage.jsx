import React, { useEffect } from "react";
import { invoke } from '@forge/bridge';
import{ Text, Stack, Inline  } from '@forge/react';
import Link from '../common/Link';
import { PATHS } from '../constants/path';

const PRListPage = () => {
  useEffect(() => {
    const getToken = async () => {
      const token = await invoke('getToken');
      console.log(token);
    }
    getToken();
  }, []);
    
  return (
    <Stack>
        <Inline>
            <Text>PR List Page</Text>
            <Text>Here you can review the list of PRs:</Text>
        </Inline>
        <Inline>
            <Text>- PR 1</Text>
            <Text>- PR 1</Text>
        </Inline>
        <Inline>
            <Link to={PATHS.TOKEN}>Go To Token Page</Link>
            <Link to={PATHS.HOME}>Go Home</Link>
      </Inline>
    </Stack>
  );
}

export default PRListPage;