import type { ReactNode } from 'react';
import { ConsentBanner } from './ConsentBanner';
import { Footer } from './Footer';
import { Header } from './Header';
import { ScrollProgress } from './ScrollProgress';
import { SkipLink } from './SkipLink';
import { SmoothScroll } from './SmoothScroll';
import { StickyCtaBar } from './StickyCtaBar';

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <SkipLink />
      <SmoothScroll />
      <ScrollProgress />
      <Header />
      <main id="conteudo">{children}</main>
      <Footer />
      <StickyCtaBar />
      <ConsentBanner />
    </>
  );
}
