import React from 'react';
import { useNavigate } from 'react-router';
import { Button } from '@forge/react';

const Link = ({ to, children }) => {
  const navigate = useNavigate();
  return (
    <Button
      onClick={() => {
        navigate(to);
      }}
    >
      {children}
    </Button>
  );
};

export default Link;
