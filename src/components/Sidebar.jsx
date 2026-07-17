import React from 'react';

const NAV = [
  { id: 'home', label: 'Accueil', icon: '01' },
  { id: 'map', label: 'Carte du cours', icon: '02' },
  { id: 'course', label: 'Fiches de cours', icon: '03' },
  { id: 'flashcards', label: 'Cartes-mémo', icon: '04' },
  { id: 'quiz', label: 'QCM', icon: '05' },
  { id: 'methodo', label: 'Méthodologie', icon: '06' },
  { id: 'cas', label: 'Cas pratiques', icon: '07' },
];

export default function Sidebar({ view, setView }) {
  return (
    <aside className="sidebar">
      <div className="section-label">Navigation</div>
      {NAV.map((n) => (
        <button
          key={n.id}
          className={'nav-item' + (view === n.id ? ' active' : '')}
          onClick={() => setView(n.id)}
        >
          <span className="num">{n.icon}</span>
          {n.label}
        </button>
      ))}
    </aside>
  );
}
