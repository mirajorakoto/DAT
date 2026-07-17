import React, { useState } from 'react';
import { casPratiques } from '../data/casPratiqueData.js';

export default function CasPratique() {
  const [activeId, setActiveId] = useState(null);
  const [step, setStep] = useState(0); // 0=faits,1=probleme,2=titre1,3=titre2,4=correction
  const [probleme, setProbleme] = useState('');
  const [titre1, setTitre1] = useState('');
  const [titre2, setTitre2] = useState('');
  const [showCorrection, setShowCorrection] = useState(false);

  const cas = casPratiques.find((c) => c.id === activeId);

  const reset = () => {
    setActiveId(null);
    setStep(0);
    setProbleme('');
    setTitre1('');
    setTitre2('');
    setShowCorrection(false);
  };

  if (!cas) {
    return (
      <div>
        <div className="eyebrow">Simulation d'examen</div>
        <h1 className="page-title">Cas pratiques chronométrés</h1>
        <p className="page-sub">Choisis un cas fictif, rédige ta réponse en suivant la méthodologie, puis compare avec la correction modèle.</p>

        {casPratiques.map((c) => (
          <div key={c.id} className="card" style={{ cursor: 'pointer' }} onClick={() => { setActiveId(c.id); setStep(0); }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <h3>{c.titre}</h3>
              <span className="pill" style={{
                background: c.difficulte === 'Facile' ? 'var(--sage-soft)' : c.difficulte === 'Moyen' ? 'var(--gold-soft)' : 'var(--brick-soft)',
              }}>{c.difficulte}</span>
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>{c.theme}</p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div>
      <button className="btn secondary" onClick={reset} style={{ marginBottom: 16 }}>← Retour à la liste</button>
      <div className="eyebrow">{cas.theme}</div>
      <h1 className="page-title">{cas.titre}</h1>

      <div className="card">
        <h3>📋 Les faits</h3>
        <p style={{ fontSize: 14.5 }}>{cas.faits}</p>
      </div>

      <div className="card">
        <h3><span className="step-marker">1</span>Formule le problème de droit</h3>
        <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 10 }}>{cas.aide_probleme}</p>
        <textarea
          className="answer-field"
          placeholder="Écris ici ta question de droit…"
          value={probleme}
          onChange={(e) => setProbleme(e.target.value)}
        />
      </div>

      <div className="card">
        <h3><span className="step-marker">2</span>Titre I — Identification des règles applicables</h3>
        <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 10 }}>Définis les termes juridiques et cite les articles pertinents (sans encore les appliquer aux faits).</p>
        <textarea
          className="answer-field"
          placeholder="Rédige le Titre I…"
          value={titre1}
          onChange={(e) => setTitre1(e.target.value)}
        />
      </div>

      <div className="card">
        <h3><span className="step-marker">3</span>Titre II — Application au cas et solution</h3>
        <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 10 }}>Applique les règles aux faits, puis conclus par une solution claire.</p>
        <textarea
          className="answer-field"
          placeholder="Rédige le Titre II et ta solution…"
          value={titre2}
          onChange={(e) => setTitre2(e.target.value)}
        />
      </div>

      <div className="card">
        <button className="btn gold" onClick={() => setShowCorrection(true)}>
          Voir la correction modèle
        </button>

        {showCorrection && (
          <div style={{ marginTop: 18 }}>
            <div className="definition-box">
              <span className="term">Problème de droit — </span>{cas.solution.probleme}
            </div>
            <div className="explain-box" style={{ marginTop: 12 }}>
              <strong>Titre I.</strong> {cas.solution.titre1}
            </div>
            <div className="explain-box" style={{ marginTop: 12 }}>
              <strong>Titre II.</strong> {cas.solution.titre2}
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 12 }}>
              Compare ta version à la correction : as-tu bien cité les mêmes articles ? Ton raisonnement suit-il le même « si… alors » ?
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
