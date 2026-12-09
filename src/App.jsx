import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import WhyAndPlans from './components/WhyAndPlans';
import TalkAndServices from './components/TalkAndServices';
import FeaturedAboutProcess from './components/FeaturedAboutProcess';
import QuoteForm from './components/QuoteForm';
import GuidesFaqContactFooter from './components/GuidesFaqContactFooter';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <WhyAndPlans />
        <TalkAndServices />
        <FeaturedAboutProcess />
        <QuoteForm />
        <GuidesFaqContactFooter />
      </main>
    </>
  );
}
