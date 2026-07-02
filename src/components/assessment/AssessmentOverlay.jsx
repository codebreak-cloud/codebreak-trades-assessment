import { useMemo, useState } from 'react';
import { HudChrome } from './HudChrome';
import { BootPhase } from './BootPhase';
import { QuestionPhase } from './QuestionPhase';
import { CapturePhase } from './CapturePhase';
import { LockingPhase } from './LockingPhase';
import { VerdictPhase } from './VerdictPhase';
import { computeVerdict, isOfframp, validateCapture } from '../../engine/scoring';
import { pushLeadToGHL } from '../../integrations/ghl';
import { buildCalendlyUrl } from '../../integrations/calendly';

const BOOT_SEQUENCE_ENABLED = true;
const RETICLE_ENABLED = true;
const GROWTH_GUIDE_URL = import.meta.env.VITE_GROWTH_GUIDE_URL || '#';

const emptyForm = { name: '', email: '', mobile: '' };

export function AssessmentOverlay({ config, onExit }) {
  const [phase, setPhase] = useState(BOOT_SEQUENCE_ENABLED ? 'boot' : 'question');
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [form, setForm] = useState(emptyForm);
  const [captureError, setCaptureError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [verdict, setVerdict] = useState(null);
  const [advancing, setAdvancing] = useState(false);

  const questions = config.questions;
  const total = questions.length;
  const currentQuestion = questions[qIndex] || questions[0];
  const offramp = isOfframp(config, answers);

  useMemo(() => {
    if (phase === 'boot' && BOOT_SEQUENCE_ENABLED) {
      const t = setTimeout(() => setPhase('question'), 2200);
      return () => clearTimeout(t);
    }
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const progressPct = (() => {
    if (phase === 'question') return (qIndex / total) * 100;
    if (phase === 'capture') return 96;
    if (phase === 'locking' || phase === 'verdict') return 100;
    return 4;
  })();

  const progressLabel =
    phase === 'question'
      ? `${String(qIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`
      : phase === 'boot'
      ? `00 / ${String(total).padStart(2, '0')}`
      : `${total} / ${total}`;

  function selectOption(opt) {
    if (advancing) return;
    const next = { ...answers, [currentQuestion.id]: opt };
    setAnswers(next);
    setAdvancing(true);
    setTimeout(() => {
      setAdvancing(false);
      if (qIndex < total - 1) setQIndex(qIndex + 1);
      else {
        setCaptureError('');
        setPhase('capture');
      }
    }, 300);
  }

  function goBack() {
    if (phase === 'capture') {
      setPhase('question');
      setQIndex(total - 1);
      return;
    }
    if (qIndex > 0) setQIndex(qIndex - 1);
  }

  function updateForm(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function submitCapture() {
    const error = validateCapture(config, answers, form);
    if (error) {
      setCaptureError(error);
      return;
    }
    setCaptureError('');
    setSubmitting(true);

    const vd = computeVerdict(config, answers, form);

    if (!offramp) {
      await pushLeadToGHL({ form, answers, verdict: vd, profession: config.id });
    }

    setSubmitting(false);
    setPhase('locking');
    setTimeout(() => {
      setVerdict(vd);
      setPhase('verdict');
    }, 2000);
  }

  function handleVerdictCta() {
    if (!verdict) return;
    if (verdict.ctaType === 'calendly') {
      window.open(buildCalendlyUrl({ form, verdict }), '_blank', 'noopener');
    } else {
      window.open(GROWTH_GUIDE_URL, '_blank', 'noopener');
    }
  }

  function handleExit() {
    setPhase(BOOT_SEQUENCE_ENABLED ? 'boot' : 'question');
    setQIndex(0);
    setAnswers({});
    setForm(emptyForm);
    setCaptureError('');
    setVerdict(null);
    onExit();
  }

  return (
    <div className="assessment">
      <HudChrome
        diagnosticVersion={config.copy.assessment.diagnosticVersion}
        sector={config.sector}
        progressLabel={progressLabel}
        progressPct={progressPct}
        reticleEnabled={RETICLE_ENABLED}
        onAbort={handleExit}
      />

      <div className="assessment-stage">
        {phase === 'boot' && <BootPhase lines={config.copy.assessment.bootLines} />}

        {phase === 'question' && (
          <QuestionPhase
            question={currentQuestion}
            selectedKey={answers[currentQuestion.id]?.k}
            onSelect={selectOption}
            canBack={qIndex > 0}
            onBack={goBack}
            index={qIndex}
            total={total}
          />
        )}

        {phase === 'capture' && (
          <CapturePhase
            copy={config.copy.assessment}
            offramp={offramp}
            form={form}
            onChange={updateForm}
            error={captureError}
            onSubmit={submitCapture}
            submitting={submitting}
          />
        )}

        {phase === 'locking' && <LockingPhase lines={config.copy.assessment.lockingLines} />}

        {phase === 'verdict' && verdict && (
          <VerdictPhase verdict={verdict} onCta={handleVerdictCta} onExit={handleExit} />
        )}
      </div>
    </div>
  );
}
