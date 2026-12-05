'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Footer, Header } from './Site';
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

  if (pathname === '/') {
    return <div className="corporate-home"><HomeHeader /><main id="main" tabIndex={-1}>{children}</main><HomeFooter /></div>;
  }

  return <><Header locale={locale} alternateHref={alternateHref}/><main id="main">{children}</main><Footer locale={locale}/></>;
}
