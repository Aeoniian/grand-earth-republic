import React, { useState } from 'react';
import { LiquidLogo } from './components/LiquidLogo.js';
import { PlanetaryGlobe } from './components/PlanetaryGlobe.js';
import { PropagandaVideo } from './components/PropagandaVideo.js';
import {
  TICKER_ITEMS,
  PARTY_ARTICLES,
  SECTORS,
  CIVIC_GRADES,
  HARMONY_QUESTIONS,
  TESTIMONIALS,
} from './data/republicData.js';

function RankQuestionnaire() {
  const h = React.createElement;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const card = React.useRef(null);
  const total = HARMONY_QUESTIONS.length;
  const question = HARMONY_QUESTIONS[step];
  const finished = step === total;
  const score = finished ? answers.reduce((sum, value) => sum + value, 0) : 0;
  const result = finished ? CIVIC_GRADES.find(rank => score >= rank.min) : null;

  function moveTo(next) {
    setStep(next);
    requestAnimationFrame(() => {
      const heading = card.current?.querySelector('h3');
      heading?.focus({ preventScroll: true });
      if (card.current?.getBoundingClientRect().top < 80) {
        card.current.scrollIntoView({ block: 'start' });
      }
    });
  }

  return h('div', { className: 'harmony-grid' },
    h('div', { className: 'quiz-card', ref: card },
      result
        ? h('div', { className: 'standing' },
            h('span', { className: 'eyebrow' }, 'Office of Civic Standing / Form 7'),
            h('h3', { tabIndex: -1 }, 'Your most likely rank',
              h('strong', null, result.title)),
            h('p', { className: 'rank-reason' }, result.reason),
            h('p', { className: 'grade-benefit' }, 'Grade ' + result.grade + ' privileges'),
            h('p', null, result.privilege),
            h('button', { type: 'button', className: 'btn-ghost', onClick: () => {
              setAnswers([]);
              moveTo(0);
            } }, 'Retake questionnaire'))
        : h('div', { key: step },
            h('div', { className: 'quiz-progress', 'aria-hidden': true },
              HARMONY_QUESTIONS.map((_, i) => h('span', { key: i, className: i <= step ? 'filled' : '' }))),
            h('h3', { className: 'question', tabIndex: -1, id: 'current-question' },
              h('span', { className: 'eyebrow' }, `Question ${step + 1} of ${total}`),
              question.prompt),
            h('div', { role: 'radiogroup', 'aria-labelledby': 'current-question' },
              question.options.map(({ label, score }) => {
                const selected = answers[step] === score;
                return h('label', { key: label, className: 'quiz-option' + (selected ? ' selected' : '') },
                  h('input', { type: 'radio', name: 'rank-answer', checked: selected,
                    onChange: () => setAnswers(prev => {
                      const updated = prev.slice();
                      updated[step] = score;
                      return updated;
                    }) }),
                  label);
              })),
            h('div', { className: 'quiz-actions' },
              step > 0 && h('button', { type: 'button', className: 'btn-ghost', onClick: () => moveTo(step - 1) }, 'Back'),
              h('button', { type: 'button', className: 'btn-sovereign', disabled: answers[step] === undefined,
                onClick: () => moveTo(step + 1) }, step === total - 1 ? 'Reveal my rank' : 'Next question')))),
    h('div', { className: 'rank-roll' },
      h('h3', { className: 'eyebrow' }, 'Civic grades and privileges'),
      h('ol', null, CIVIC_GRADES.map(rank =>
        h('li', { key: rank.grade, 'aria-current': rank === result ? 'true' : undefined },
          h('span', { className: 'grade' }, rank.grade),
          h('div', null, h('strong', null, rank.title), h('p', null, rank.privilege)))))));
}


export function App() {
  // Module loading can finish after the browser tries to follow a film link.
  React.useLayoutEffect(() => {
    if (window.location.hash === '#broadcast') {
      document.getElementById('broadcast')?.scrollIntoView();
    }
  }, []);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = React.useRef(null);
  const [activeSector, setActiveSector] = useState('biosphere');
  const [citizenName, setCitizenName] = useState('');
  const [pledged, setPledged] = useState(false);

  const handlePledge = (e) => {
    e.preventDefault();
    if (!citizenName.trim()) return;
    setPledged(true);
  };

  return React.createElement(
    React.Fragment,
    null,


    React.createElement(
      'div',
      { className: 'app-shell' },

      React.createElement('header', { className: 'nav-wrap' },
        React.createElement('nav', {
          className: 'container nav-bar', 'aria-label': 'Main',
          onClick: e => { if (e.target.closest('a')) setMenuOpen(false); },
          onBlur: e => { if (!e.currentTarget.contains(e.relatedTarget)) setMenuOpen(false); },
          onKeyDown: e => {
            if (menuOpen && e.key === 'Escape') {
              setMenuOpen(false);
              menuButton.current.focus();
            }
          },
        },
          React.createElement('a', { href: '#top', className: 'nav-brand' },
            React.createElement('svg', { viewBox: '0 0 36 36', width: 36, height: 36, fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, 'aria-hidden': true },
              React.createElement('circle', { cx: 18, cy: 18, r: 13 }),
              React.createElement('ellipse', { cx: 18, cy: 18, rx: 6, ry: 13 }),
              React.createElement('ellipse', { cx: 18, cy: 18, rx: 17, ry: 4, transform: 'rotate(-26 18 18)' })
            ),
            'Grand Earth Republic'
          ),
          React.createElement('button', {
            type: 'button', ref: menuButton, className: 'menu-toggle',
            'aria-expanded': menuOpen, 'aria-controls': 'sections',
            onClick: () => setMenuOpen(open => !open),
          }, menuOpen ? 'Close' : 'Menu'),
          React.createElement('div', { id: 'sections', className: 'nav-links' },
            React.createElement('a', { href: '#broadcast' }, 'Broadcast'),
            React.createElement('a', { href: '#pillars' }, 'Party values'),
            React.createElement('a', { href: '#monitor' }, 'Districts'),
            React.createElement('a', { href: '#harmony' }, 'Civic ranks'),
            React.createElement('a', { href: '#pledge', className: 'nav-pledge' }, 'Take the pledge')
          )
        )
      ),

      // Hero Section
      React.createElement(
        'section',
        { id: 'top', className: 'hero' },
        React.createElement(
          'div',
          { className: 'container hero-grid' },
          React.createElement(
            'div',
            null,
            React.createElement(
              'span',
              { className: 'eyebrow' },
              'Office of Civic Service   /   Order 14'
            ),
            React.createElement(
              'h1',
              { className: 'hero-title' },
              'A better life ',
              React.createElement('em', null, 'for all')
            ),
            React.createElement(
              'p',
              { className: 'hero-lead' },
              'Every citizen gets a home near work. Your rank decides who picks the address.'
            ),
            React.createElement(
              'div',
              { className: 'hero-actions' },
              React.createElement(
                'a',
                { href: '#harmony', className: 'btn-sovereign' },
                'Find your rank'
              ),
              React.createElement(
                'a',
                { href: '#broadcast', className: 'btn-ghost' },
                React.createElement('svg', { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, 'aria-hidden': true },
                  React.createElement('path', { d: 'M4 2.5 13 8 4 13.5Z' })),
                'Watch broadcast'
              )
            )
          ),
          React.createElement(
            'div', { className: 'republic-seal' },
            React.createElement(LiquidLogo, { size: 416 }),
            React.createElement('svg', { viewBox: '0 0 500 500', 'aria-hidden': true },
              React.createElement('defs', null,
                React.createElement('path', { id: 'seal-top', d: 'M 46 250 A 204 204 0 0 1 454 250' }),
                React.createElement('path', { id: 'seal-base', d: 'M 26 250 A 224 224 0 0 0 474 250' })
              ),
              ['GRAND EARTH REPUBLIC', 'FOR THE PEOPLE'].map((line, i) =>
                React.createElement('text', { key: line, textAnchor: 'middle' },
                  React.createElement('textPath', { href: i ? '#seal-base' : '#seal-top', startOffset: '50%' }, line))),
              [36,464].map(x => React.createElement('text', { key: x, x, y: 261, textAnchor: 'middle' }, '★'))
            )
          )
        )
      ),

      // The morning figures stay readable without a moving marquee.
      React.createElement(
        'div',
        { className: 'ticker-strip' },
        React.createElement(
          'div',
          { className: 'container ticker-track' },
          TICKER_ITEMS.map((item, idx) =>
            React.createElement(
              'span',
              { key: idx, className: 'ticker-item' },
              item.label,
              React.createElement('strong', null, item.value)
            )
          )
        )
      ),

      // Ministry newsreel
      React.createElement(
        'section',
        { id: 'broadcast', className: 'section' },
        React.createElement(
          'div',
          { className: 'container' },
          React.createElement(
            'div',
            { className: 'section-header' },
            React.createElement(
              'div',
              null,
              React.createElement('span', { className: 'eyebrow' }, 'Ministry of Better Living'),
              React.createElement('h2', { className: 'section-title' }, 'The Morning Order')
            ),
            React.createElement(
              'p',
              { className: 'section-note' },
              'All households will stand for the next 24 seconds. Citizens aboard a moving bus may salute from their seats.'
            )
          ),
          React.createElement(PropagandaVideo, null)
        )
      ),

      // Party platform
      React.createElement(
        'section',
        { id: 'pillars', className: 'section' },
        React.createElement(
          'div',
          { className: 'container' },
          React.createElement(
            'div',
            { className: 'section-header' },
            React.createElement(
              'div',
              null,
              React.createElement('span', { className: 'eyebrow' }, 'Party platform'),
              React.createElement('h2', { className: 'section-title' }, 'What we stand for')
            ),
            React.createElement(
              'p',
              { className: 'section-note' },
              'The people know what they need. The Party knows how they meant to vote.'
            )
          ),
          React.createElement(
            'div',
            { className: 'pillars-grid' },
            PARTY_ARTICLES.map(({ id, article, office, title, copy, example }) =>
              React.createElement(
                 'article',
                { key: id, className: 'pillar-card' },
                React.createElement('div', { className: 'pillar-index' },
                  React.createElement('span', { className: 'article-number' }, article),
                  office
                ),
                React.createElement('h3', { className: 'pillar-title' }, title),
                React.createElement('p', { className: 'pillar-copy' }, copy),
                React.createElement('p', { className: 'party-example' }, example)
              )
            )
          )
        )
      ),

      // Interactive 3D Life across the Republic
      React.createElement(
        'section',
        { id: 'monitor', className: 'section' },
        React.createElement(
          'div',
          { className: 'container' },
          React.createElement(
            'div',
            { className: 'section-header' },
            React.createElement(
              'div',
              null,
              React.createElement('span', { className: 'eyebrow' }, 'Orbital Command  /  Civil watch'),
              React.createElement('h2', { className: 'section-title' }, 'Life across the Republic')
            ),
            React.createElement(
              'p',
              { className: 'section-note' },
              'Select a district for the morning report. If you can see a satellite from your porch, give the crew a wave. They can see you, too.'
            )
          ),
          React.createElement(
            'div',
            { className: 'globe-panel' },
            React.createElement(PlanetaryGlobe, { activeSector }),
            React.createElement(
              'div',
              { className: 'sector-list' },
              SECTORS.map((sector) =>
                React.createElement(
                  'button',
                  {
                    key: sector.id,
                    'aria-pressed': activeSector === sector.id,
                    type: 'button',
                    className: `sector-btn ${activeSector === sector.id ? 'active' : ''}`,
                    onClick: () => setActiveSector(sector.id),
                  },
                  React.createElement(
                    'div',
                    { className: 'sector-top' },
                    React.createElement('span', null, sector.name),
                    React.createElement('span', { className: 'sector-status' }, sector.status)
                  ),
                  React.createElement('div', { className: 'sector-desc' }, sector.desc)
                )
              )
            )
          )
        )
      ),

      // Citizen Civic ranks & Testimonials
      React.createElement(
        'section',
        { id: 'harmony', className: 'section' },
        React.createElement(
          'div',
          { className: 'container' },
          React.createElement(
            'div',
            { className: 'section-header' },
            React.createElement(
              'div',
              null,
              React.createElement('span', { className: 'eyebrow' }, 'Office of Civic Standing  /  Form 7'),
              React.createElement('h2', { className: 'section-title' }, 'Know your rank')
            ),
            React.createElement(
              'p',
              { className: 'section-note' },
              'What would you do in these five situations? Pick the answer closest to what you’d actually do, then reveal your likely rank.'
            )
          ),
          React.createElement(RankQuestionnaire, null),
          React.createElement(
            'div',
            { className: 'citizen-voices' },
              TESTIMONIALS.map((t, idx) =>
                React.createElement(
                  'div',
                  { key: idx, className: 'testimonial-card' },
                  React.createElement('p', { className: 'testimonial-quote' }, t.quote),
                  React.createElement('div', { className: 'testimonial-meta' }, t.author)
                )
              )
          )
        )
      ),

      // Civic Pledge Banner
      React.createElement(
        'section',
        { id: 'pledge', className: 'section' },
        React.createElement(
          'div',
          { className: 'container' },
          React.createElement(
            'div',
            { className: 'pledge-box' },
            React.createElement('span', { className: 'eyebrow' }, 'Ministry of Belonging'),
            React.createElement(
              'h2',
              { className: 'section-title', style: { margin: 0 } },
              'The citizen’s pledge'
            ),
            React.createElement(
              'p',
              { className: 'section-note', style: { maxWidth: '52ch' } },
              'I pledge an honest day’s work so every family can sit down to supper together. I gladly accept the shift my Republic has chosen for me.'
            ),
            pledged
              ? React.createElement(
                  'div',
                  {
                    className: 'pledge-receipt', role: 'status',
                  },
                  `Thank you, Citizen ${citizenName.trim()}. The Bureau has filed your enthusiasm under permanent records.`
                )
              : React.createElement(
                  'form',
                  { className: 'pledge-form', onSubmit: handlePledge },
                  React.createElement('input', {
                    type: 'text',
                    className: 'pledge-input',
                    placeholder: 'Citizen name', 'aria-label': 'Citizen name',
                    value: citizenName,
                    onChange: (e) => setCitizenName(e.target.value),
                    required: true,
                  }),
                  React.createElement(
                    'button',
                    { type: 'submit', className: 'btn-sovereign' },
                    'Sign the pledge'
                  )
                )
          )
        )
      ),

      // Footer
      React.createElement(
        'footer',
        { className: 'container footer' },
        React.createElement(
          'span',
          null,
          '© Grand Earth Republic'
        ),
        React.createElement(
          'span',
          null,
          'Ministry of Better Living · Bureau of Population Equilibrium'
        )
      )
    )
  );
}



