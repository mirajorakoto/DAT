import React, { useMemo, useState } from 'react';
import { quizBank } from '../data/quizData.js';

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function Quiz({ lang }) {
  const [order, setOrder] = useState(() => shuffle(quizBank));
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]); // 'correct' | 'wrong'
  const [finished, setFinished] = useState(false);

  const q = order[index];
  const total = order.length;

  const pickAnswer = (i) => {
    if (selected !== null) return;
    setSelected(i);
    const isCorrect = i === q.correct;
    setAnswers((prev) => [...prev, isCorrect ? 'correct' : 'wrong']);
  };

  const goNext = () => {
    if (index + 1 >= total) {
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
  };

  const restart = () => {
    setOrder(shuffle(quizBank));
    setIndex(0);
    setSelected(null);
    setAnswers([]);
    setFinished(false);
  };

  const score = answers.filter((a) => a === 'correct').length;

  if (finished) {
    const pct = Math.round((score / total) * 100);
    return (
      <div>
        <div className="eyebrow">Résultat du QCM</div>
        <h1 className="page-title">{pct >= 70 ? 'Bravo, tu maîtrises bien !' : pct >= 40 ? 'Bon début, continue à réviser.' : 'Il faut revoir les fiches de cours.'}</h1>
        <div className="card">
          <h3>Score : {score} / {total} ({pct}%)</h3>
          <div className="quiz-progress">
            {answers.map((a, i) => <div key={i} className={'seg ' + (a === 'correct' ? 'done' : 'wrong')} />)}
          </div>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 12 }}>
            {lang === 'mg'
              ? 'Averino ny fiofanana raha mbola misy diso — ny fahazoana ny lisitry ny andininy dia mahasarotiny ny fahatsapana ny cas pratique.'
              : "Recommence pour renforcer les points faibles — bien connaître les numéros d'articles fait la différence en cas pratique."}
          </p>
          <button className="btn gold" onClick={restart}>🔁 Recommencer un nouveau tirage</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="eyebrow">QCM — Question {index + 1} / {total}</div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
        <h1 className="page-title" style={{ marginBottom: 0 }}>Entraînement rapide</h1>
        <span className="score-badge">Score : {score}/{answers.length}</span>
      </div>
      <div className="quiz-progress">
        {order.map((_, i) => (
          <div key={i} className={'seg ' + (i < answers.length ? (answers[i] === 'correct' ? 'done' : 'wrong') : '')} />
        ))}
      </div>

      <div className="card">
        <span className="pill">{q.chapitre}</span>
        <h3 style={{ marginTop: 10 }}>{q.question}</h3>
        {q.options.map((opt, i) => {
          let cls = 'option-btn';
          if (selected !== null) {
            if (i === q.correct) cls += ' correct';
            else if (i === selected) cls += ' incorrect';
          }
          return (
            <button key={i} className={cls} onClick={() => pickAnswer(i)}>
              {opt}
            </button>
          );
        })}

        {selected !== null && (
          <div className="explain-box">
            <strong>{selected === q.correct ? '✓ Exact.' : '✗ Pas tout à fait.'}</strong> {q.explication}
          </div>
        )}

        <div style={{ marginTop: 16 }}>
          <button className="btn" disabled={selected === null} onClick={goNext}>
            {index + 1 >= total ? 'Voir le résultat' : 'Question suivante →'}
          </button>
        </div>
      </div>
    </div>
  );
}
