import Loader from '@/components/Loader';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Featured from '@/components/Featured';
import Works from '@/components/Works';
import Brand from '@/components/Brand';
import Services from '@/components/Services';
import Process from '@/components/Process';
import Pricing from '@/components/Pricing';
import Faq from '@/components/Faq';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Motion from '@/components/Motion';
import Cursor from '@/components/Cursor';
import Swarm from '@/components/Swarm';

export default function Home() {
  return (
    <>
      <Loader />
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Featured />
        <Works />
        <Brand />
        <Services />
        <Process />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
      <Swarm />
    </>
  );
}
