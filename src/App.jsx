import React, { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import Home from './components/Home.jsx';
import CourseMap from './components/CourseMap.jsx';
import CourseViewer from './components/CourseViewer.jsx';
import Flashcards from './components/Flashcards.jsx';
import Quiz from './components/Quiz.jsx';
import Methodologie from './components/Methodologie.jsx';
import CasPratique from './components/CasPratique.jsx';

const PROGRESS_KEY = 'andry-droit-travail-progress-v1';
const EXAM_KEY = 'andry-droit-travail-exam-date-v1';

function loadProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function defaultExamDate() {
  const d = new Date();
  d.setDate(d.getDate() + 7);
  return d.toISOString().slice(0, 10);
}

export default function App() {
  const [view, setView] = useState('home');
  const [lang, setLang] = useState('fr');
  const [activeChapterId, setActiveChapterId] = useState(null);
  const [progress, setProgress] = useState(loadProgress);
  const [examDate, setExamDate] = useState(() => localStorage.getItem(EXAM_KEY) || defaultExamDate());

  useEffect(() => {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    localStorage.setItem(EXAM_KEY, examDate);
  }, [examDate]);

  const markDone = (chapterId) => {
    setProgress((prev) => ({ ...prev, [chapterId]: !prev[chapterId] }));
  };

  const goToChapter = (chapterId) => {
    setActiveChapterId(chapterId);
    setView('course');
  };

  const daysLeft = Math.ceil((new Date(examDate) - new Date().setHours(0, 0, 0, 0)) / 86400000);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <span className="mark">ANDRY</span>
          <span className="tag">Droit du Travail · Révision</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span className="exam-countdown" title="Date d'examen">
            {daysLeft >= 0 ? `Examen dans J-${daysLeft}` : 'Bonne chance !'}
            {' · '}
            <input
              type="date"
              value={examDate}
              onChange={(e) => setExamDate(e.target.value)}
              style={{ background: 'transparent', border: 'none', color: 'inherit', font: 'inherit', colorScheme: 'dark' }}
            />
          </span>
          <div className="lang-toggle">
            <button className={lang === 'fr' ? 'active' : ''} onClick={() => setLang('fr')}>FR</button>
            <button className={lang === 'mg' ? 'active' : ''} onClick={() => setLang('mg')}>MG</button>
          </div>
        </div>
      </header>

      <div className="layout">
        <Sidebar view={view} setView={setView} />
        <main className="main">
          <div className="main-inner">
            {view === 'home' && <Home setView={setView} progress={progress} lang={lang} />}
            {view === 'map' && (
              <div>
                <div className="eyebrow">Vue d'ensemble</div>
                <h1 className="page-title">Carte du cours</h1>
                <p className="page-sub">Clique sur un chapitre pour l'ouvrir directement dans les fiches de cours.</p>
                <CourseMap onSelectChapter={goToChapter} progress={progress} />
              </div>
            )}
            {view === 'course' && (
              <CourseViewer
                lang={lang}
                activeChapterId={activeChapterId}
                setActiveChapterId={setActiveChapterId}
                onMarkDone={markDone}
                progress={progress}
              />
            )}
            {view === 'flashcards' && <Flashcards lang={lang} />}
            {view === 'quiz' && <Quiz lang={lang} />}
            {view === 'methodo' && <Methodologie lang={lang} goToCas={() => setView('cas')} />}
            {view === 'cas' && <CasPratique />}
          </div>
        </main>
      </div>
    </div>
  );
}
