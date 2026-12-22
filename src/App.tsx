import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CountdownBand } from './components/CountdownBand';
import { WhoSection } from './components/WhoSection';
import { ProgramSection } from './components/ProgramSection';
import { RouteSection } from './components/RouteSection';
import { QuizSection } from './components/QuizSection';
import { ReminderSection } from './components/ReminderSection';
import { FaqSection } from './components/FaqSection';
import { FooterSection } from './components/FooterSection';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useLaunchStatus } from './hooks/useLaunchStatus';

export function App() {
  const reducedMotion = useReducedMotion();
  const { mounted, isExpired, nowMs } = useLaunchStatus(reducedMotion);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Header isExpired={isExpired} />

      <main id="main">
        <HeroSection isExpired={isExpired} />
        <CountdownBand
          mounted={mounted}
          isExpired={isExpired}
          nowMs={nowMs}
          reducedMotion={reducedMotion}
        />
        <WhoSection />
        <ProgramSection />
        <RouteSection />
        <QuizSection isExpired={isExpired} />
        <ReminderSection mounted={mounted} isExpired={isExpired} nowMs={nowMs} />
        <FaqSection />
      </main>

      <FooterSection />
    </div>
  );
}

export default App;
