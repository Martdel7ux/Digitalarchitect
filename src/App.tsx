import { useEffect } from 'react';
import Hero from './sections/Hero';
import StatTiles from './sections/StatTiles';
import Clients from './sections/Clients';
import Work from './sections/Work';
import Building from './sections/Building';
import About from './sections/About';
import Services from './sections/Services';
import Testimonials from './sections/Testimonials';
import Writing from './sections/Writing';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import Dock from './components/Dock';
import BuildPage from './pages/BuildPage';
import { useReveal } from './components/ui';
import { ShippedPlayer, ShippedPrompt } from './components/Shipped';
import { BUILDS } from './data/content';

// /building/<slug> shows that event's page; everything else is the home page.
const slug = window.location.pathname.match(/^\/building\/([^/]+)\/?$/)?.[1];
const build = slug ? BUILDS.find((b) => b.slug === slug) : undefined;

export default function App() {
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    const id = window.location.hash.slice(1);
    // Arriving from another page with a #section: jump to it once it exists.
    const target = id ? document.getElementById(id) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, []);

  useReveal();

  if (build)
    return (
      <>
        <BuildPage build={build} />
        <ShippedPlayer />
      </>
    );

  return (
    <>
      <main className="mx-auto flex max-w-page flex-col gap-4 px-4 pb-28 pt-4 sm:pb-32">
        <Hero />
        <StatTiles />
        <Clients />
        <Work />
        <Building />
        <About />
        <Services />
        <Testimonials />
        <Writing />
        <Contact />
        <Footer />
      </main>
      <Dock />
      <ShippedPrompt />
      <ShippedPlayer />
    </>
  );
}
