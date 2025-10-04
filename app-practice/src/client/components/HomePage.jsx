import React from "react";
import{ Text, Stack, Inline  } from '@forge/react';
import Link from '../common/Link';
import { PATHS } from '../constants/path';

const HomePage = () => {
  return (
    <Stack>
        <Inline>
            <Text>Welcome to the App Practice</Text>
        </Inline>
        <Inline>
            <Link to={PATHS.TOKEN}>Go To Token Page</Link>
            <Link to={PATHS.PR_LIST}>Go PR List Page</Link>
      </Inline>
    </Stack>
  );
}

export default HomePage;