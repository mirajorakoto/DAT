import React from 'react';
import { methodologie } from '../data/methodologie.js';

export default function Methodologie({ lang, goToCas }) {
  return (
    <div>
      <div className="eyebrow">Méthodologie de l'examen</div>
      <h1 className="page-title">Comment réussir un cas pratique</h1>
      <p className="page-sub">La structure que le correcteur attend, étape par étape. Apprends-la par cœur : c'est la moitié de la note.</p>

      <div className="card">
        <h3>Objectifs du cas pratique</h3>
        <ul style={{ fontSize: 14, paddingLeft: 20, lineHeight: 1.7 }}>
          {methodologie.objectifs.map((o, i) => <li key={i}>{o}</li>)}
        </ul>
      </div>

      {methodologie.etapes.map((etape, i) => (
        <div className="card" key={etape.id}>
          <h3><span className="step-marker">{i + 1}</span>{etape.titre}</h3>
          <ul style={{ fontSize: 14, paddingLeft: 44, lineHeight: 1.7, marginTop: 6 }}>
            {etape.points.map((p, j) => <li key={j}>{p}</li>)}
          </ul>
          {lang === 'mg' && (
            <div className="mg-toggle-box">
              <span className="flag">Fanazavana malagasy</span>
              {etape.mg}
            </div>
          )}
        </div>
      ))}

      <div className="card" style={{ borderLeft: '3px solid var(--brick)' }}>
        <h3>Conseils du correcteur</h3>
        <ul style={{ fontSize: 14, paddingLeft: 20, lineHeight: 1.7 }}>
          {methodologie.conseils.map((c, i) => <li key={i}>{c}</li>)}
        </ul>
      </div>

      <button className="btn gold" onClick={goToCas}>S'entraîner sur un cas pratique →</button>
    </div>
  );
}
