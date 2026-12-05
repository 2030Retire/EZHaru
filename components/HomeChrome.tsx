'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';

const links = [
  ['#consulting', 'Consulting'],
  ['#products', 'Products'],
  ['#method', 'How We Work'],
  ['/about/', 'About'],
] as const;

function Logo() {
  return <Link href="/" aria-label="EZHaru home">
    <Image src="/corporate-home/EZHaru_Company_Logo_Web.svg" width={151} height={43} alt="EZHaru" />
  </Link>;
}

export function HomeHeader() {
  const menu = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);

  function closeMenu(restoreFocus = false) {
    if (menu.current) menu.current.open = false;
    if (restoreFocus) trigger.current?.focus();
  }

  return <header className="cd-header"><div className="cd-frame cd-bar">
    <Logo />
    <nav className="cd-desktop-nav" aria-label="Primary">
      {links.map(([href, title]) => <Link key={href} href={href}>{title}</Link>)}
      <Link href="/ko/" lang="ko" hrefLang="ko">한국어</Link>
    </nav>
    <Link className="cd-button cd-desktop-action" href="/contact/">Request a Review</Link>
    <div className="cd-mobile-controls">
      <Link className="cd-language" href="/ko/" lang="ko" hrefLang="ko">한국어</Link>
      <details className="cd-mobile-menu" ref={menu} onKeyDown={(event) => {
        if (event.key === 'Escape' && menu.current?.open) {
          event.preventDefault();
          closeMenu(true);
        }
      }}>
        <summary ref={trigger}>Menu</summary>
        <nav aria-label="Mobile navigation">
          {links.map(([href, title]) => <Link key={href} href={href} onClick={() => closeMenu(href.startsWith('#'))}>{title}</Link>)}
          <Link href="/contact/" onClick={() => closeMenu()}>Request a Review</Link>
        </nav>
      </details>
    </div>
  </div></header>;
}

export function HomeFooter() {
  return <footer className="cd-frame cd-foot">
    <Logo />
    <p>EZHaru, LLC. · Sugar Hill, GA · <a href="tel:+14707890023">(470) 789-0023</a></p>
    <nav aria-label="Footer"><Link href="/contact/">Contact</Link><Link href="/products/voice/privacy/">Voice Privacy</Link></nav>
  </footer>;
}
