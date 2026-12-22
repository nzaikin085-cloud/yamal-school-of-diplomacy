import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CountdownBand } from './components/CountdownBand';
import { AboutSection } from './components/AboutSection';
import { RouteSection } from './components/RouteSection';
import { WhoSection } from './components/WhoSection';
import { QuizSection } from './components/QuizSection';
import { FaqSection } from './components/FaqSection';
import { FinaleSection } from './components/FinaleSection';
import { FooterSection } from './components/FooterSection';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useLaunchStatus } from './hooks/useLaunchStatus';

export function App() {
  const reducedMotion = useReducedMotion();
  const { mounted, isExpired, nowMs } = useLaunchStatus(reducedMotion);

  return (
    <div className="min-h-screen bg-paper text-purple">
      <Header isExpired={isExpired} />

      <main id="main">
        <HeroSection isExpired={isExpired} />
        <CountdownBand
          mounted={mounted}
          isExpired={isExpired}
          nowMs={nowMs}
          reducedMotion={reducedMotion}
        />
        <AboutSection />
        <RouteSection />
        <WhoSection />
        <QuizSection />
        <FaqSection />
        <FinaleSection isExpired={isExpired} />
      </main>

      <FooterSection />
    </div>
  );
}

export default App;
