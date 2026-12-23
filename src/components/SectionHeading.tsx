import React from 'react';
import { Track } from '../../types';

interface SectionHeadingProps {
  track: Track;
  children: React.ReactNode;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ track, children }) => {
  return (
    <h1 className="m-0 text-2xl font-bold leading-snug tracking-tight sm:text-4xl">
      {children}
      <span className="mt-1 block text-lg text-ink sm:text-2xl">
        {track === 'science' ? 'ផ្នែកវិទ្យាសាស្ត្រ' : 'ផ្នែកសង្គម'}
      </span>
    </h1>
  );
};

export default SectionHeading;
