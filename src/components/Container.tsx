import React from 'react';

interface ContainerProps {
  children: React.ReactNode;
}

const Container: React.FC<ContainerProps> = ({ children }) => {
  return <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-7 pb-10 sm:px-6 sm:pt-12 lg:px-10">{children}</main>;
};

export default Container;
