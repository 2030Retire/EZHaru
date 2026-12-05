'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { HomeFooter, HomeHeader } from './HomeChrome';

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '/';
  const isKo = pathname === '/ko' || pathname.startsWith('/ko/');
  const locale = isKo ? 'ko' : 'en';
  const neutralPath = isKo ? (pathname.replace(/^\/ko/, '') || '/') : pathname;
  const alternateHref = isKo ? neutralPath : (pathname === '/' ? '/ko/' : `/ko${pathname}`);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const usesEditorialLayout = pathname === '/' || neutralPath.replace(/\/$/, '') === '/products';
  return <div className={usesEditorialLayout ? 'corporate-home' : 'corporate-interior'}>
    <div className="corporate-home"><HomeHeader locale={locale} alternateHref={alternateHref} /></div>
    <main id="main" tabIndex={-1}>{children}</main>
    <div className="corporate-home"><HomeFooter locale={locale} /></div>
  </div>;
}
