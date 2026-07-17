import React, { useMemo, useState } from 'react';
import { allSections } from '../data/courseData.js';

function buildDeck() {
  const deck = [];
  allSections.forEach((s) => {
    (s.definitions || []).forEach((d) => {
      deck.push({ term: d.term, fr: d.fr, chapter: s.chapterTitle });
    });
  });
  return deck;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function Flashcards({ lang }) {
  const fullDeck = useMemo(() => buildDeck(), []);
  const [deck, setDeck] = useState(fullDeck);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const card = deck[index];

  const next = () => {
    setFlipped(false);
    setIndex((i) => (i + 1) % deck.length);
  };
  const prev = () => {
    setFlipped(false);
    setIndex((i) => (i - 1 + deck.length) % deck.length);
  };
  const reshuffle = () => {
    setDeck(shuffle(fullDeck));
    setIndex(0);
    setFlipped(false);
  };

  if (!card) return null;

  return (
    <div>
      <div className="eyebrow">Cartes-mémo ({index + 1} / {deck.length})</div>
      <h1 className="page-title">Définitions à connaître par cœur</h1>
      <p className="page-sub">Clique sur la carte pour révéler la définition. {lang === 'mg' ? 'Ampiasao ny votoaty ho fanamafisana ny fahatsiarovana.' : 'Idéal pour réviser vite avant l\'examen.'}</p>

      <div className={'flashcard' + (flipped ? ' flipped' : '')} onClick={() => setFlipped((f) => !f)}>
        <div className="flashcard-inner">
          <div className="flashcard-face front">
            <span className="label">{card.chapter}</span>
            <div className="content">{card.term}</div>
          </div>
          <div className="flashcard-face back">
            <span className="label">Définition</span>
            <div className="content">{card.fr}</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
        <button className="btn secondary" onClick={prev}>← Précédent</button>
        <button className="btn gold" onClick={next}>Suivant →</button>
        <button className="btn secondary" onClick={reshuffle}>🔀 Mélanger</button>
      </div>
    </div>
  );
}
