import React, { useState } from 'react';
import { course } from '../data/courseData.js';

export default function CourseViewer({ lang, activeChapterId, setActiveChapterId, onMarkDone, progress }) {
  const [openChapters, setOpenChapters] = useState(() => new Set(activeChapterId ? [activeChapterId] : [course[0].chapters[0].id]));

  const toggleChapter = (id) => {
    setOpenChapters((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
    setActiveChapterId(id);
  };

  return (
    <div>
      <div className="eyebrow">Fiches de cours</div>
      <h1 className="page-title">Droit du travail — révision par fiches</h1>
      <p className="page-sub">Clique sur un chapitre pour déplier ses fiches. Bascule FR / MG en haut à droite pour lire le résumé en malagasy.</p>

      {course.map((partie) => (
        <div key={partie.id} style={{ marginBottom: 26 }}>
          <h2 style={{ fontSize: 20, marginBottom: 12, color: 'var(--ink)' }}>{partie.title}</h2>
          {partie.chapters.map((ch) => {
            const isOpen = openChapters.has(ch.id);
            const done = progress && progress[ch.id];
            return (
              <div key={ch.id} className="card" style={{ paddingBottom: isOpen ? 22 : 14 }}>
                <div
                  onClick={() => toggleChapter(ch.id)}
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
                >
                  <h3 style={{ marginBottom: 0 }}>{ch.title}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    {done && <span className="pill" style={{ background: 'var(--sage-soft)', color: '#2f4432' }}>✓ vu</span>}
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>{isOpen ? '▲' : '▼'}</span>
                  </div>
                </div>

                {isOpen && (
                  <div style={{ marginTop: 16 }}>
                    {ch.sections.map((s) => (
                      <div key={s.id} style={{ marginBottom: 20, paddingLeft: 14, borderLeft: '2px solid var(--line)' }}>
                        <h4 style={{ fontSize: 15, marginBottom: 8 }}>
                          {s.title}
                          {s.articles && s.articles.map((a) => <span key={a} className="art-ref">{a}</span>)}
                        </h4>

                        {s.definitions && s.definitions.map((d) => (
                          <div className="definition-box" key={d.term}>
                            <span className="term">{d.term} — </span>{d.fr}
                          </div>
                        ))}

                        {s.content && s.content.map((p, i) => (
                          <p key={i} style={{ fontSize: 14, marginTop: 8 }}>{p}</p>
                        ))}

                        {lang === 'mg' && s.mg && (
                          <div className="mg-toggle-box">
                            <span className="flag">Fanazavana malagasy</span>
                            {s.mg}
                          </div>
                        )}
                      </div>
                    ))}
                    <button className="btn secondary" onClick={() => onMarkDone(ch.id)}>
                      {done ? '✓ Chapitre marqué comme vu' : 'Marquer ce chapitre comme vu'}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
