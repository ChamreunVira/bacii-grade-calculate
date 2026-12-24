import Link from 'next/link';

import React from 'react';
import { Track } from '../../types';
import Image from 'next/image';
import brandingLogo from '../../public/brand-logo.svg';

const trackLinks: { track: Track; href: string; label: string }[] = [
  { track: 'science', href: '/', label: 'វិទ្យាសាស្ត្រ' },
  { track: 'social', href: '/social', label: 'សង្គម' },
];

interface SiteheaderProps {
  track: Track;
}

const SiteHeader: React.FC<SiteheaderProps> = ({ track }) => {
  return (
    <header className="sticky top-0 z-10 h-16 bg-primary px-4 shadow-header sm:h-20 sm:px-8 lg:px-14">
      <nav
        className="mx-auto flex h-full w-full max-w-7xl items-center justify-between gap-3 sm:gap-5"
        aria-label="ម៉ឺនុយសំខាន់"
      >
        <Link
          href="/"
          aria-label="BACII · គណនាពិន្ទុបាក់ឌុប"
          className="shrink-0 text-xl font-black tracking-tight text-ink sm:text-2xl lg:text-3xl"
        >
          <Image
            src={brandingLogo}
            alt="Bacii calculator branding logo"
            width={40}
            height={40}
            className="object-cover"
          />
        </Link>
        <div className="flex shrink-0 items-center gap-1 rounded-xl bg-tab-track p-1">
          {trackLinks.map((link) => (
            <Link
              key={link.track}
              href={link.href}
              className={`focus-ring min-w-20 rounded-lg px-2.5 py-1.5 text-center text-xs font-semibold transition-colors duration-200 hover:bg-white/45 sm:min-w-28 sm:px-3.5 sm:py-2 sm:text-sm ${
                track === link.track ? 'bg-surface text-ink shadow-xs' : ''
              }`}
              aria-current={track === link.track ? 'page' : undefined}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default SiteHeader;
