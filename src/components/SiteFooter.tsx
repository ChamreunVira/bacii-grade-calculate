import React from 'react';
import { useLanguage } from './LanguageProvider';

const SiteFooter = () => {
  const { language } = useLanguage();
  return (
    <footer className="mt-auto min-h-16 bg-footer p-4 text-center font-mono text-sm text-surface">
      © BACII ·{' '}
      <a className="underline" href="https://chamreunvira.me" target="_blank" rel="noreferrer">
        Chamreun Vira
      </a>
      {language === 'en' ? '. All rights reserved' : ' · រក្សាសិទ្ធិគ្រប់យ៉ាង'}
    </footer>
  );
};

export default SiteFooter;
