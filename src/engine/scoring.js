// Generic scoring/verdict engine. Takes a config (see src/config/trades.config.js)
// plus the collected answers + capture form, and returns fully assembled verdict
// data ready to render. Nothing here is trades-specific — swap the config to
// retarget a different vertical.

const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

export function isOfframp(config, answers) {
  const rev = answers[revenueQuestionId(config)];
  return !!(rev && rev.offramp);
}

function revenueQuestionId(config) {
  const q = config.questions.find((q) => q.isRevenueGate);
  return q ? q.id : 'revenue';
}

export function computeVerdict(config, answers, form) {
  const revId = revenueQuestionId(config);
  const rev = answers[revId];
  const band = rev && rev.band ? rev.band : 'your current level';
  const name = (form?.name || '').trim() || 'there';

  const scoredIds = config.scoredIds;
  let code;
  const maxedEntry = scoredIds.map((id) => answers[id]).find((a) => a && a.maxed);

  if (rev && rev.offramp) {
    code = 'OFFRAMP';
  } else if (maxedEntry) {
    code = 'RED-MAXED';
  } else {
    const score = scoredIds.reduce((sum, id) => {
      const a = answers[id];
      return sum + (a && typeof a.points === 'number' ? a.points : 0);
    }, 0);
    const band_ = config.scoreBands.find((b) => score >= b.min);
    code = band_ ? band_.code : config.scoreBands[config.scoreBands.length - 1].code;
  }

  const dims = scoredIds
    .filter((id) => answers[id])
    .map((id) => ({
      id,
      pts: typeof answers[id].points === 'number' ? answers[id].points : 0,
      key: `${id}:${answers[id].k}`,
    }));

  let strength = '';
  let leak = '';
  let secondLeak = '';
  if (dims.length) {
    const desc = [...dims].sort((a, b) => b.pts - a.pts);
    strength = config.strengthMap[desc[0].key] || config.strengthFallback;
    const asc = [...dims].sort((a, b) => a.pts - b.pts);
    leak = config.leakMap[asc[0].key] || '';
    if (asc[1] && asc[1].pts < 2) {
      const s = config.leakMap[asc[1].key] || '';
      if (s && s !== leak) secondLeak = s;
    }
  }

  const jobvalueAnswer = answers.jobvalue ? answers.jobvalue.k : null;
  const highValue = config.channelRec.highValueOptions.includes(jobvalueAnswer);
  const channelRec =
    (highValue ? config.channelRec.highValue : config.channelRec.lowValue) + ' ' + config.channelRec.frontier;

  const referralAnswer = answers.referral;
  const referralLine = referralAnswer && referralAnswer.high ? config.referralLine : '';

  const mindsetAnswer = answers.mindset;
  const mindsetLine = mindsetAnswer ? config.mindsetMap[mindsetAnswer.mind] || '' : '';

  const flagLeaking = !!(mindsetAnswer && mindsetAnswer.mind === 'working' && (code === 'AMBER' || code.startsWith('RED')));

  const preset = config.verdictCopy[code];
  const presentation = config.verdictPresentation[code];

  const headline = preset.headline(name);
  const paras = preset
    .buildParas({ band, strength, leak, secondLeak, channelRec, referralLine, mindsetLine, flagLeaking, cap })
    .filter(Boolean);

  return {
    code,
    codeLabel: presentation.codeLabel,
    statusWord: presentation.status,
    alert: presentation.alert,
    headline,
    paras,
    note: preset.note || '',
    ctaLabel: preset.ctaLabel,
    soft: preset.soft,
    ctaType: preset.cta,
    flagLeaking,
    name,
    band,
  };
}

export function validateCapture(config, answers, form) {
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((form.email || '').trim());
  if (isOfframp(config, answers)) {
    if (!emailOk) return 'Enter a valid email to receive the guide.';
    return '';
  }
  if (!form.name || !form.name.trim()) return 'First name required to lock your assessment.';
  if (!emailOk) return 'Enter a valid email address.';
  if ((form.mobile || '').replace(/[^0-9]/g, '').length < 7) return 'Enter a valid mobile number.';
  return '';
}

export function verdictTag(code) {
  return {
    'assessment-green': code === 'GREEN',
    'assessment-amber': code === 'AMBER',
    'assessment-red-foundations': code === 'RED-FOUNDATIONS',
    'assessment-red-maxed': code === 'RED-MAXED',
    'assessment-offramp': code === 'OFFRAMP',
  };
}
