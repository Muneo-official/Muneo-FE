import { Reveal } from '@/components/Motion/Reveal';
import { FaqSection } from '../_components/FaqSection/FaqSection';
import { HeroSection } from '../_components/HeroSection/HeroSection';
import { ServicesSection } from '../_components/ServicesSection/ServicesSection';
import { StartSection } from '../_components/StartSection/StartSection';
import { UsageGuideSection } from '../_components/UsageGuideSection/UsageGuideSection';
import * as styles from './page.css';

const Home = () => {
  return (
    <main className={styles.main}>
      <HeroSection />
      <Reveal>
        <ServicesSection />
      </Reveal>
      <Reveal>
        <UsageGuideSection />
      </Reveal>
      <Reveal>
        <FaqSection />
      </Reveal>
      <Reveal>
        <StartSection />
      </Reveal>
    </main>
  );
};

export default Home;
