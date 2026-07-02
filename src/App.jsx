import { useState } from 'react';
import { LandingPage } from './components/landing/LandingPage';
import { AssessmentOverlay } from './components/assessment/AssessmentOverlay';
import { tradesConfig } from './config/trades.config';

export default function App() {
  const [showAssessment, setShowAssessment] = useState(false);

  return (
    <>
      <div className="cb-scanlines" />
      <div className="cb-scanlines-flicker" />
      <LandingPage config={tradesConfig} onStart={() => setShowAssessment(true)} />
      {showAssessment && (
        <AssessmentOverlay config={tradesConfig} onExit={() => setShowAssessment(false)} />
      )}
    </>
  );
}
