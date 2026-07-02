const TAG_LETTERS = ['A', 'B', 'C', 'D', 'E'];

export function QuestionPhase({ question, selectedKey, onSelect, canBack, onBack, index, total }) {
  const progressLabel = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  return (
    <div className="question-panel">
      <div className="question-tags">
        <span className="question-tag">
          Q{question.num} // {question.role}
        </span>
        <span className="question-progress">{progressLabel}</span>
      </div>
      <h2 className="question-prompt">{question.prompt}</h2>
      <div className="option-list">
        {question.options.map((opt, i) => {
          const selected = selectedKey === opt.k;
          return (
            <button
              key={opt.k}
              type="button"
              className={`option-btn${selected ? ' selected' : ''}`}
              onClick={() => onSelect(opt)}
            >
              <span className="option-inner">
                <span className="option-tag">{TAG_LETTERS[i]}</span>
                <span className="option-label">{opt.label}</span>
              </span>
              <span className="option-arrow">→</span>
            </button>
          );
        })}
      </div>
      {canBack && (
        <button type="button" className="back-link" onClick={onBack}>
          ← BACK
        </button>
      )}
    </div>
  );
}
