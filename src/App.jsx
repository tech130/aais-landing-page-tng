import Header from './components/layout/Header';
import About from './sections/About';
import Admissions from './sections/Admissions';
import Campus from './sections/Campus';
import Core from './sections/Core';
import Cta from './sections/Cta';
import Difference from './sections/Difference';
import Faq from './sections/Faq';
import Hero from './sections/Hero';
import Life from './sections/Life';
import Reels from './sections/Reels';
import Stages from './sections/Stages';
import Voices from './sections/Voices';
import FloatingActions from './components/layout/FloatingActions';
import Footer from './components/layout/Footer';
import AdmissionsPopup from './components/form/AdmissionsPopup';

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Stages />
        <Core />
        <Difference />
        <Life />
        <Voices />
        <Reels />
        <Campus />
        <Admissions />
        <Faq />
        <Cta />
      </main>
      <Footer />
      <FloatingActions />
      <AdmissionsPopup />
    </>
  );
}
