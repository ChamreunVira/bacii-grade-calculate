import React from 'react';

interface ContainerProps {
  children: React.ReactNode;
}

const Container: React.FC<ContainerProps> = ({ children }) => {
  return <main className="mx-auto w-full max-w-7xl flex-1 px-4 pt-7 pb-10 sm:px-7 sm:pt-10 lg:px-10">{children}</main>;
};

export default Container;
