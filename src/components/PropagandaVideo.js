import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { chapters, createFilm, duration } from './westgate.js';

const h = React.createElement;

export function PropagandaVideo() {
  const canvas = useRef(null);
  const timeline = useRef(null);
  const autoStart = useRef(null);
  const poster = useRef(true);
  const progress = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [chapter, setChapter] = useState(0);

  useLayoutEffect(() => {
    let disposed = false;
    let context;
    let observer;
    const screen = canvas.current;
    Promise.all([document.fonts.load('100px Anton'), document.fonts.load('600 32px "Space Grotesk"')])
      .catch(() => {}) // System fallback fonts work offline.
      .then(() => {
        if (disposed) return;
        context = gsap.context(() => {
          let current = 0;
          const tl = createFilm(screen, time => {
            progress.current.style.transform = 'scaleX(' + time / duration + ')';
            const next = chapters.findLastIndex(([start]) => time >= start);
            if (next !== current) {
              current = next;
              setChapter(next);
            }
          });
          tl.eventCallback('onComplete', () => setPlaying(false));
          timeline.current = tl;
          tl.seek(1.65, false);
          progress.current.style.transform = "scaleX(0)";
          if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            observer = new IntersectionObserver(([entry]) => {
              if (entry.intersectionRatio >= .45 && !disposed) {
                observer.disconnect();
                poster.current = false;
                tl.restart();
                setPlaying(true);
              }
            }, {threshold: .45});
            autoStart.current = observer;
            observer.observe(screen);
          }
        }, screen);
      });
    return () => {
      disposed = true;
      observer?.disconnect();
      context?.revert();
      timeline.current = null;
    };
  }, []);

  function play(start) {
    autoStart.current?.disconnect();
    const tl = timeline.current;
    if (!tl) return;
    if (start !== undefined) tl.play(start);
    else if (tl.progress() === 1 || poster.current) tl.restart();
    else tl.play();
    poster.current = false;
    setPlaying(true);
  }

  return h('div', {className: 'broadcast-shell'},
    h('div', {className: 'broadcast-stage'},
      h('canvas', {ref: canvas, width: 1920, height: 1080, role: 'img',
        'aria-label': 'Westgate requests a later bus. The voting office elects Mayor Bell instead. He moves the apartments closer to the mill. Balconies are reserved for Grade II and above.'})),
    h('div', {className: 'broadcast-controls'},
      h('div', {className: 'broadcast-btn-group'},
        h('button', {type:'button',className:'btn-sovereign',onClick: () => {
          if (!playing) return play();
          timeline.current?.pause();
          setPlaying(false);
        }},playing ? 'Pause film' : 'Play film'),
        h('button', {type:'button',className:'btn-ghost',onClick: () => play(0)}, 'Replay')),
      h('div', {className:'broadcast-beats'},
        chapters.map(([time,label],i) => h('button', {
          type:'button', key:label, className:'beat-pill'+(chapter===i?' active':''),
          'aria-current': chapter===i?'step':undefined, onClick: () => play(time),
        }, '0'+(i+1)+' / '+label))),
      h('div', {className:'broadcast-progress-track'},
        h('div', {className:'broadcast-progress-fill',ref:progress}))));
}

