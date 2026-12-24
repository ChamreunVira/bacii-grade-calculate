import Link from 'next/link';

import React from 'react';
import { Track } from '../../types';
import Image from 'next/image';
import brandingLogo from '../../public/brand-logo.svg';
import { useLanguage } from './LanguageProvider';

const trackLinks: { track: Track; href: string }[] = [
  { track: 'science', href: '/' },
  { track: 'social', href: '/social' },
];

const LanguageFlag = ({ language }: { language: 'km' | 'en' }) => (
  <Image
    src={language === 'km' ? '/cambodia-flag-icon.svg' : '/united-kingdom-flag-icon.svg'}
    alt=""
    width={24}
    height={17}
    className="h-3.5 w-5 rounded-xs object-cover"
  />
);

interface SiteheaderProps {
  track: Track;
}

const SiteHeader: React.FC<SiteheaderProps> = ({ track }) => {
  const { language, setLanguage } = useLanguage();
  const languageMenuRef = React.useRef<HTMLDetailsElement>(null);
  const labels =
    language === 'km'
      ? { science: 'វិទ្យាសាស្ត្រ', social: 'សង្គម', nav: 'ម៉ឺនុយសំខាន់', language: 'ភាសា' }
      : { science: 'Science', social: 'Social studies', nav: 'Main navigation', language: 'Language' };

  React.useEffect(() => {
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!languageMenuRef.current?.contains(event.target as Node)) {
        languageMenuRef.current?.removeAttribute('open');
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && languageMenuRef.current?.open) {
        languageMenuRef.current.removeAttribute('open');
        languageMenuRef.current.querySelector('summary')?.focus();
      }
    };
    document.addEventListener('pointerdown', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  return (
    <header className="sticky top-0 z-10 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        className="mx-auto flex min-h-14 w-full max-w-7xl items-center justify-between gap-3 rounded-2xl border border-white/80 bg-white/80 px-4 shadow-header backdrop-blur-xl sm:min-h-16 sm:gap-5 sm:rounded-3xl sm:px-6"
        aria-label={labels.nav}
      >
        <Link
          href="/"
          aria-label={language === 'en' ? 'BACII · Score calculator' : 'BACII · គណនាពិន្ទុបាក់ឌុប'}
          className="shrink-0 text-xl font-black tracking-tight text-ink sm:text-2xl lg:text-3xl"
        >
          <Image
            src={brandingLogo}
            alt={language === 'en' ? 'BACII score calculator logo' : 'និមិត្តសញ្ញា BACII'}
            width={40}
            height={40}
            className="object-cover"
          />
        </Link>
        <div className="flex min-w-0 items-center gap-1.5 rounded-2xl bg-tab-track p-1">
          {trackLinks.map((link) => (
            <Link
              key={link.track}
              href={link.href}
              className={`focus-ring min-w-0 rounded-xl px-2.5 py-2 text-center text-xs font-semibold leading-tight transition-colors duration-200 hover:bg-white/70 sm:min-w-24 sm:px-4 sm:py-2.5 sm:text-sm ${
                track === link.track ? 'bg-surface text-ink shadow-xs' : ''
              }`}
              aria-current={track === link.track ? 'page' : undefined}
            >
              {link.track === 'science' ? labels.science : labels.social}
            </Link>
          ))}
          <details
            ref={languageMenuRef}
            className="language-menu relative ml-1 shrink-0 border-l border-zinc-300 pl-1.5"
          >
            <summary
              className="focus-ring grid size-9 cursor-pointer list-none place-items-center rounded-xl bg-white shadow-sm [&::-webkit-details-marker]:hidden"
              aria-label={labels.language}
              title={labels.language}
            >
              <span className="flex items-center gap-1.5">
                <LanguageFlag language={language} />
              </span>
            </summary>
            <div className="absolute right-0 top-full z-20 mt-2 min-w-36 rounded-2xl border border-zinc-200 bg-white/95 p-1.5 shadow-xl backdrop-blur-xl">
              <button
                type="button"
                className={`focus-ring flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors hover:bg-zinc-100 ${language === 'km' ? 'bg-zinc-100 text-zinc-900' : 'text-zinc-600'}`}
                aria-label="ប្តូរទៅភាសាខ្មែរ"
                aria-pressed={language === 'km'}
                onClick={(event) => {
                  setLanguage('km');
                  event.currentTarget.closest('details')?.removeAttribute('open');
                }}
              >
                <LanguageFlag language="km" />
                <span>ខ្មែរ</span>
              </button>
              <button
                type="button"
                className={`mt-2 focus-ring flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors hover:bg-zinc-100 ${language === 'en' ? 'bg-zinc-100 text-zinc-900' : 'text-zinc-600'}`}
                aria-label="Switch to English"
                aria-pressed={language === 'en'}
                onClick={(event) => {
                  setLanguage('en');
                  event.currentTarget.closest('details')?.removeAttribute('open');
                }}
              >
                <LanguageFlag language="en" />
                <span>English</span>
              </button>
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
};

export default SiteHeader;
