'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import type { Locale } from './data';

const links = [
  ['/ax/', 'Consulting', '컨설팅'],
  ['/products/', 'Products', '제품'],
  ['/how-we-work/', 'How We Work', '진행 방식'],
  ['/about/', 'About', '회사 소개'],
] as const;

function Logo({ ko }: { ko: boolean }) {
  return <Link href={ko ? '/ko/' : '/'} aria-label={ko ? 'EZHaru 홈' : 'EZHaru home'}>
    <Image src="/corporate-home/EZHaru_Company_Logo_Web.svg" width={151} height={43} alt="EZHaru" />
  </Link>;
}

export function HomeHeader({ locale, alternateHref }: { locale: Locale; alternateHref: string }) {
  const ko = locale === 'ko';
  const contact = ko ? '/ko/contact/' : '/contact/';
  const review = ko ? '검토 요청' : 'Request a Review';
  const navigation = links.map(([href, enLabel, koLabel]) => [ko ? `/ko${href}` : href, ko ? koLabel : enLabel]);
  const language = <Link className="cd-language" href={alternateHref} lang={ko ? 'en' : 'ko'} hrefLang={ko ? 'en' : 'ko'}>{ko ? 'English' : '한국어'}</Link>;
  const menu = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);

  function closeMenu(restoreFocus = false) {
    if (menu.current) menu.current.open = false;
    if (restoreFocus) trigger.current?.focus();
  }

  return <header className="cd-header"><div className="cd-frame cd-bar">
    <Logo ko={ko} />
    <nav className="cd-desktop-nav" aria-label={ko ? '주요 메뉴' : 'Primary'}>
      {navigation.map(([href, title]) => <Link key={href} href={href}>{title}</Link>)}
      {language}
    </nav>
    <Link className="cd-button cd-desktop-action" href={contact}>{review}</Link>
    <div className="cd-mobile-controls">
      {language}
      <details className="cd-mobile-menu" ref={menu} onKeyDown={(event) => {
        if (event.key === 'Escape' && menu.current?.open) {
          event.preventDefault();
          closeMenu(true);
        }
      }}>
        <summary ref={trigger}>{ko ? '메뉴' : 'Menu'}</summary>
        <nav aria-label={ko ? '모바일 메뉴' : 'Mobile navigation'}>
          {navigation.map(([href, title]) => <Link key={href} href={href} onClick={() => closeMenu()}>{title}</Link>)}
          <Link href={contact} onClick={() => closeMenu()}>{review}</Link>
        </nav>
      </details>
    </div>
  </div></header>;
}

export function HomeFooter({ locale }: { locale: Locale }) {
  const ko = locale === 'ko';
  const prefix = ko ? '/ko' : '';
  return <footer className="cd-frame cd-foot">
    <Logo ko={ko} />
    <p>EZHaru, LLC. · Sugar Hill, GA · <a href="tel:+14707890023">(470) 789-0023</a></p>
    <nav aria-label={ko ? '하단 메뉴' : 'Footer'}><Link href={`${prefix}/contact/`}>{ko ? '문의' : 'Contact'}</Link><Link href={`${prefix}/products/voice/privacy/`}>{ko ? 'Voice 개인정보처리방침' : 'Voice Privacy'}</Link></nav>
  </footer>;
}
