import React from 'react';
import { allSections, course } from '../data/courseData.js';
import { quizBank } from '../data/quizData.js';
import { casPratiques } from '../data/casPratiqueData.js';

const totalChapters = course.reduce((acc, p) => acc + p.chapters.length, 0);

export default function Home({ setView, progress, lang }) {
  const doneCount = Object.values(progress || {}).filter(Boolean).length;

  return (
    <div>
      <div className="hero">
        <div className="kicker">ANDRY · Révision express</div>
        <h1>Maîtrise le Droit du Travail avant ton examen.</h1>
        <p style={{ fontSize: 15.5, color: 'var(--text-muted)', maxWidth: 620 }}>
          {lang === 'mg'
            ? "Kianja fianarana feno ho an'ny lalàna momba ny asa: fiches, kaody malagasy, QCM, ary fanandramana cas pratique tena izy. Manomboa amin'ny carte du cours."
            : "Une seule application pour tout réviser : fiches de cours, résumés en malagasy, QCM chronométrés et simulations de cas pratique. Commence par la carte du cours pour voir l'ensemble du programme."}
        </p>

        <div className="stat-row">
          <div className="stat-chip"><div className="n">{doneCount}/{totalChapters}</div><div className="l">Chapitres vus</div></div>
          <div className="stat-chip"><div className="n">{allSections.length}</div><div className="l">Fiches de cours</div></div>
          <div className="stat-chip"><div className="n">{quizBank.length}</div><div className="l">Questions QCM</div></div>
          <div className="stat-chip"><div className="n">{casPratiques.length}</div><div className="l">Cas pratiques</div></div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <button className="card" style={{ textAlign: 'left', cursor: 'pointer' }} onClick={() => setView('map')}>
          <h3>🗺️ Carte du cours</h3>
          <p style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>Vue d'ensemble visuelle des deux parties et de tous les chapitres.</p>
        </button>
        <button className="card" style={{ textAlign: 'left', cursor: 'pointer' }} onClick={() => setView('methodo')}>
          <h3>🧭 Méthodologie</h3>
          <p style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>La structure exacte attendue à l'examen : intro, Titre I, Titre II.</p>
        </button>
        <button className="card" style={{ textAlign: 'left', cursor: 'pointer' }} onClick={() => setView('flashcards')}>
          <h3>🗂️ Cartes-mémo</h3>
          <p style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>Toutes les définitions clés à réviser en 5 minutes.</p>
        </button>
        <button className="card" style={{ textAlign: 'left', cursor: 'pointer' }} onClick={() => setView('quiz')}>
          <h3>✅ QCM</h3>
          <p style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>Teste-toi avec {quizBank.length} questions tirées des articles du Code.</p>
        </button>
        <button className="card" style={{ textAlign: 'left', cursor: 'pointer', gridColumn: '1 / -1' }} onClick={() => setView('cas')}>
          <h3>⚖️ Simulation de cas pratique</h3>
          <p style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>Entraîne-toi comme le jour de l'examen : faits → problème de droit → Titre I / Titre II → correction modèle.</p>
        </button>
      </div>
    </div>
  );
}
