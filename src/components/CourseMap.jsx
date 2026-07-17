import React from 'react';
import { course } from '../data/courseData.js';

const PARTIE_COLORS = ['#b8912f', '#4c6b54'];

export default function CourseMap({ onSelectChapter, progress }) {
  const colWidth = 430;
  const boxW = 380;
  const boxH = 46;
  const rowGap = 14;
  const partieTop = 70;

  const width = course.length * colWidth + 40;
  let maxRows = 0;
  course.forEach((p) => { if (p.chapters.length > maxRows) maxRows = p.chapters.length; });
  const height = partieTop + maxRows * (boxH + rowGap) + 60;

  return (
    <div className="map-wrap">
      <svg viewBox={`0 0 ${width} ${Math.max(height, 420)}`} width="100%" style={{ minHeight: 380 }}>
        {course.map((partie, pIdx) => {
          const cx = 30 + pIdx * colWidth;
          const color = PARTIE_COLORS[pIdx % PARTIE_COLORS.length];
          return (
            <g key={partie.id}>
              {/* Partie header */}
              <rect x={cx} y={16} width={boxW} height={40} rx={3} fill={color} />
              <text x={cx + 16} y={41} fill="#1c2b45" fontFamily="IBM Plex Mono" fontSize="12" fontWeight="700">
                {partie.title.split('—')[0].trim()}
              </text>
              {/* connector down */}
              <line x1={cx + boxW / 2} y1={56} x2={cx + boxW / 2} y2={partieTop} stroke={color} strokeWidth="2" strokeDasharray="3,3" />

              {partie.chapters.map((ch, cIdx) => {
                const y = partieTop + cIdx * (boxH + rowGap);
                const done = progress && progress[ch.id];
                return (
                  <g
                    key={ch.id}
                    className="map-node"
                    onClick={() => onSelectChapter(ch.id)}
                  >
                    <line x1={cx + boxW / 2} y1={y} x2={cx + boxW / 2} y2={y} stroke={color} strokeWidth="2" />
                    <rect
                      x={cx}
                      y={y}
                      width={boxW}
                      height={boxH}
                      rx={3}
                      fill="#243352"
                      stroke={done ? color : '#3c4c6e'}
                      strokeWidth={done ? 2 : 1}
                    />
                    <circle cx={cx + 20} cy={y + boxH / 2} r={5} fill={done ? color : '#3c4c6e'} />
                    <text x={cx + 36} y={y + boxH / 2 + 5} fill="#f1ecdd" fontFamily="IBM Plex Sans" fontSize="13">
                      {ch.title.length > 40 ? ch.title.slice(0, 40) + '…' : ch.title}
                    </text>
                    <text x={cx + boxW - 14} y={y + boxH / 2 + 4} fill="#8a93a8" fontFamily="IBM Plex Mono" fontSize="10" textAnchor="end">
                      {ch.sections.length} fiches
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
