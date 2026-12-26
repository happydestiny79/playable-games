(() => {
  'use strict';

  const STORAGE_KEY = 'chronical-post-office-v1';

  const LETTER_PARAGRAPHS = [
    'Dear Chronical Post Office,',
    'My name is Lottie. I am ten years old. I live in Cypress Grove, a small town in Florida. Last year the railroad came, and now there is a big depot where the train stops.',
    'My cousin Minnie lives in Jacksonville. I want to write to her, but I do not know what to say about our town. Can you help me?',
    'Lottie'
  ];

  const LETTER_TEXT = LETTER_PARAGRAPHS.join(' ');

  const MAILBOX_SVG = `
    <svg viewBox="0 0 640 360" role="img" aria-labelledby="mailboxTitle mailboxDesc">
      <title id="mailboxTitle">A vintage mailbox with a clock face</title>
      <desc id="mailboxDesc">A red postbox with a brass clock on the front, standing on a dark ground.</desc>
      <rect width="640" height="360" fill="#152a35"/>
      <circle cx="500" cy="80" r="70" fill="#c79b45" opacity="0.12"/>
      <circle cx="140" cy="290" r="90" fill="#c79b45" opacity="0.06"/>
      <path d="M0 320h640v40H0z" fill="#0b1720"/>
      <path d="M190 135h260l-38 145h-184z" fill="#b84b36" stroke="#0b1720" stroke-width="6" stroke-linejoin="round"/>
      <path d="M165 135h310l-30 45H195z" fill="#8f3525" stroke="#0b1720" stroke-width="6" stroke-linejoin="round"/>
      <circle cx="320" cy="215" r="42" fill="#f6ecdb" stroke="#0b1720" stroke-width="6"/>
      <circle cx="320" cy="215" r="31" fill="#fffaf0" stroke="#8f6a2f" stroke-width="3"/>
      <path d="M320 215V188M320 215l18 10" fill="none" stroke="#17252f" stroke-width="5" stroke-linecap="round"/>
      <path d="M450 190v-55" stroke="#0b1720" stroke-width="8" stroke-linecap="round"/>
      <path d="M450 142h62l18 18-18 18H450z" fill="#f0c46a" stroke="#0b1720" stroke-width="4" stroke-linejoin="round"/>
      <rect x="238" y="235" width="164" height="92" rx="6" fill="#f6ecdb" transform="rotate(-4 320 281)"/>
      <path d="M244 240l76 52 76-52" fill="none" stroke="#17252f" stroke-width="5" stroke-linejoin="round"/>
      <path d="M0 320h640" stroke="#c79b45" stroke-width="3" opacity="0.4"/>
    </svg>`;

  const PIP_SVG = `
    <svg viewBox="0 0 220 240" role="img" aria-labelledby="pipTitle pipDesc">
      <title id="pipTitle">Pip, a clockwork pocket watch</title>
      <desc id="pipDesc">A cream pocket watch with a smiling face, brass hands, and small side buttons.</desc>
      <path d="M110 42c0-22 24-22 24-8" fill="none" stroke="#17252f" stroke-width="6" stroke-linecap="round"/>
      <rect x="94" y="18" width="32" height="22" rx="7" fill="#c79b45" stroke="#17252f" stroke-width="5"/>
      <circle cx="110" cy="132" r="86" fill="#f6ecdb" stroke="#17252f" stroke-width="8"/>
      <circle cx="110" cy="132" r="69" fill="#fffaf0"/>
      <path d="M110 132V92M110 132l32 16" fill="none" stroke="#17252f" stroke-width="7" stroke-linecap="round"/>
      <circle cx="110" cy="132" r="8" fill="#b84b36"/>
      <circle cx="86" cy="122" r="9" fill="#17252f"/>
      <circle cx="134" cy="122" r="9" fill="#17252f"/>
      <path d="M90 154c10 14 26 14 36 0" fill="none" stroke="#17252f" stroke-width="6" stroke-linecap="round"/>
      <circle cx="66" cy="190" r="10" fill="#c79b45" stroke="#17252f" stroke-width="4"/>
      <circle cx="154" cy="190" r="10" fill="#c79b45" stroke="#17252f" stroke-width="4"/>
    </svg>`;

  const TRAIN_SVG = `
    <svg viewBox="0 0 640 360" role="img" aria-labelledby="trainTitle trainDesc">
      <title id="trainTitle">A steam train at a wooden depot</title>
      <desc id="trainDesc">An illustration of a black steam train with a tall smoke stack waiting at a wooden station platform under a bright sky.</desc>
      <rect width="640" height="360" fill="#e9dcc3"/>
      <circle cx="520" cy="80" r="46" fill="#f0c46a" opacity="0.75"/>
      <path d="M0 250h640v110H0z" fill="#b9a58a"/>
      <path d="M70 250V150h200v100z" fill="#8b5e3c"/>
      <path d="M60 150h220l-30-40H90z" fill="#6b452c"/>
      <rect x="110" y="170" width="55" height="45" fill="#f6e7c8"/>
      <rect x="190" y="170" width="55" height="45" fill="#f6e7c8"/>
      <rect x="140" y="140" width="6" height="22" fill="#4a2f1f"/>
      <rect x="70" y="240" width="240" height="14" fill="#c9a77c"/>
      <rect x="320" y="190" width="220" height="80" rx="10" fill="#2f3b45"/>
      <rect x="350" y="155" width="140" height="50" rx="8" fill="#3d4b56"/>
      <rect x="370" y="165" width="100" height="30" rx="4" fill="#f6e7c8" opacity="0.9"/>
      <circle cx="370" cy="275" r="28" fill="#1b252b"/>
      <circle cx="500" cy="275" r="28" fill="#1b252b"/>
      <circle cx="370" cy="275" r="10" fill="#b9a58a"/>
      <circle cx="500" cy="275" r="10" fill="#b9a58a"/>
      <path d="M480 150q-20-40 0-70q20-30 0-60" fill="none" stroke="#f6e7c8" stroke-width="8" stroke-linecap="round" opacity="0.8"/>
      <path d="M280 300h360M280 320h360" stroke="#6b5f4f" stroke-width="6"/>
      <circle cx="230" cy="215" r="12" fill="#d9a06b"/>
      <rect x="218" y="228" width="24" height="40" rx="8" fill="#2f6b8a"/>
    </svg>`;

  const MAP_SVG = `
    <svg viewBox="0 0 640 400" role="img" aria-labelledby="mapTitle mapDesc">
      <title id="mapTitle">A map of Florida with a railroad line</title>
      <desc id="mapDesc">A stylized map of Florida with a dashed railroad line connecting Jacksonville in the north to Cypress Grove in the center.</desc>
      <rect width="640" height="400" fill="#e9dcc3"/>
      <path d="M150 90h320l50 70-10 70-40 60-50 40-70 20-100-30-60-65-35-100z" fill="#cdb694" stroke="#8b6b45" stroke-width="4" stroke-linejoin="round"/>
      <text x="260" y="140" font-family="Atkinson Hyperlegible, sans-serif" font-size="24" font-weight="700" fill="#5b4632" text-anchor="middle">Florida</text>
      <text x="545" y="190" font-family="Atkinson Hyperlegible, sans-serif" font-size="17" fill="#5b6b70" transform="rotate(75 545 190)">Atlantic Ocean</text>
      <text x="75" y="260" font-family="Atkinson Hyperlegible, sans-serif" font-size="17" fill="#5b6b70" transform="rotate(-75 75 260)">Gulf of Mexico</text>
      <path d="M170 180l160 40 140-40" fill="none" stroke="#9b4a3a" stroke-width="7" stroke-dasharray="12 10" stroke-linecap="round"/>
      <circle cx="170" cy="180" r="9" fill="#2b4a5a"/>
      <text x="185" y="185" font-family="Atkinson Hyperlegible, sans-serif" font-size="20" font-weight="700" fill="#17252f">Jacksonville</text>
      <circle cx="330" cy="220" r="9" fill="#2b4a5a"/>
      <text x="345" y="225" font-family="Atkinson Hyperlegible, sans-serif" font-size="20" font-weight="700" fill="#17252f">Cypress Grove</text>
      <text x="250" y="205" font-family="Atkinson Hyperlegible, sans-serif" font-size="16" fill="#7a3b2f">Railroad</text>
      <g transform="translate(560 320)">
        <circle r="28" fill="#f6ecdb" stroke="#8b6b45" stroke-width="2"/>
        <path d="M0-18 8 6 0 0-8 6z" fill="#b84b36"/>
        <text y="42" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif" font-size="14" fill="#17252f">N</text>
      </g>
      <g transform="translate(60 60)">
        <rect width="100" height="10" fill="#f6ecdb" stroke="#8b6b45"/>
        <path d="M0 0v10M50 0v10M100 0v10" stroke="#8b6b45"/>
        <text x="0" y="-8" font-family="Atkinson Hyperlegible, sans-serif" font-size="14" fill="#17252f">0</text>
        <text x="100" y="-8" text-anchor="end" font-family="Atkinson Hyperlegible, sans-serif" font-size="14" fill="#17252f">20 miles</text>
      </g>
    </svg>`;

  const MINI_TRAIN_SVG = `
    <svg viewBox="0 0 120 80" role="img" aria-label="A steam train">
      <rect x="10" y="25" width="80" height="35" rx="6" fill="#2f3b45"/>
      <rect x="35" y="10" width="45" height="20" rx="4" fill="#3d4b56"/>
      <path d="M60 25V10h20v15" fill="#3d4b56"/>
      <circle cx="35" cy="65" r="12" fill="#1b252b"/>
      <circle cx="85" cy="65" r="12" fill="#1b252b"/>
    </svg>`;

  const SOURCES = [
    {
      type: 'Primary source • a letter',
      title: 'Lottie’s letter to the Chronical Post Office',
      media: `
        <div class="letter-paper source-letter">
          <p class="letter-meta">Cypress Grove, Florida • 1889</p>
          <div class="letter-body">${letterHtml()}</div>
        </div>`,
      caption: 'Written by Lottie, age 10, in Cypress Grove, Florida, 1889.',
      question: 'What does Lottie want the Post Office to help her do?',
      options: [
        { text: 'Write a letter to her cousin.', correct: true },
        { text: 'Buy a ticket to Jacksonville.', correct: false },
        { text: 'Move her family to Key West.', correct: false }
      ],
      insight: 'Lottie wants help writing to her cousin Minnie in Jacksonville. A letter like this is a primary source: a first-hand account from someone who was there.',
      speakText: 'Source 1. Lottie’s letter to the Chronical Post Office. Cypress Grove, Florida, 1889. ' + LETTER_TEXT + ' What does Lottie want the Post Office to help her do?'
    },
    {
      type: 'A source from the past • a photograph',
      title: 'A steam train at a rural depot',
      media: `<div class="source-art">${TRAIN_SVG}</div>`,
      caption: 'A steam train waits at a rural Florida depot. Illustration based on photographs and newspaper accounts from the 1880s.',
      question: 'What does the illustration show most clearly?',
      options: [
        { text: 'A train at a station depot.', correct: true },
        { text: 'A ship in a harbor.', correct: false },
        { text: 'A classroom full of students.', correct: false }
      ],
      insight: 'The train is at a depot. A depot is a station where trains stop and people can buy tickets or wait. This helps us picture how the railroad reached a small town like Cypress Grove.',
      speakText: 'Source 2. A steam train at a rural depot. A steam train waits at a rural Florida depot. Illustration based on photographs and newspaper accounts from the 1880s. What does the illustration show most clearly?'
    },
    {
      type: 'A source from the past • a map',
      title: 'A map of Florida and its railroad line',
      media: `<div class="source-art">${MAP_SVG}</div>`,
      caption: 'A map of Florida showing a railroad line and towns, 1889. Cypress Grove is a fictional town on the line.',
      question: 'What does the map show about Cypress Grove?',
      options: [
        { text: 'It is on a railroad line.', correct: true },
        { text: 'It is next to the ocean.', correct: false },
        { text: 'It has no railroad.', correct: false }
      ],
      insight: 'The dashed line is the railroad. It connects Cypress Grove to other towns, including Jacksonville. Railroads carried people and goods between places.',
      speakText: 'Source 3. A map of Florida and its railroad line. A map of Florida showing a railroad line and towns, 1889. Cypress Grove is a fictional town on the line. What does the map show about Cypress Grove?'
    }
  ];

  const defaultState = () => ({
    screen: 'title',
    sourceIndex: 0,
    answers: {},
    correct: {},
    letter: '',
    letterChecked: false,
    label: '',
    labelChecked: false,
    hintOpen: false,
    completed: false,
    updatedAt: 0
  });

  let state = loadState();

  const app = document.getElementById('app');

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        ...defaultState(),
        ...parsed,
        answers: parsed.answers || {},
        correct: parsed.correct || {}
      };
    } catch (error) {
      return defaultState();
    }
  }

  function saveState() {
    state.updatedAt = Date.now();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      // Storage can be unavailable in private browsing; the game still runs in memory.
    }
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[character]));
  }

  function letterHtml() {
    return LETTER_PARAGRAPHS.map((text, index) => {
      const isSignOff = index === LETTER_PARAGRAPHS.length - 1;
      return `<p${isSignOff ? ' class="sign-off"' : ''}>${escapeHtml(text)}</p>`;
    }).join('');
  }

  function lessonTop(step, label) {
    return `
      <div class="lesson-top">
        <p class="step-counter">Step ${step} of 4 · ${label}</p>
        <p class="job-meta">Cypress Grove, Florida • 1889</p>
      </div>
    `;
  }

  function render(focusSelector = null) {
    const screen = screens[state.screen] || screens.title;
    app.innerHTML = screen();
    saveState();

    if (focusSelector) {
      const focusElement = app.querySelector(focusSelector);
      if (focusElement) focusElement.focus();
      return;
    }

    const heading = app.querySelector('h1');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
  }

  const screens = {
    title: renderTitle,
    briefing: renderBriefing,
    letter: renderLetter,
    source: renderSource,
    write: renderWrite,
    deliver: renderDeliver,
    museum: renderMuseum,
    complete: renderComplete
  };

  if (!screens[state.screen]) state = defaultState();

  function renderTitle() {
    const hasResume = !state.completed && state.screen !== 'title' && state.updatedAt > 0;
    return `
      <section class="screen title-screen">
        <div class="title-art">${MAILBOX_SVG}</div>
        <div class="title-copy">
          <p class="kicker">A time-travel history game</p>
          <h1>The Chronical Post Office</h1>
          <p class="lede">Read a letter from the past. Investigate three sources. Help Lottie write to her cousin — then put the letter in a museum case.</p>
        </div>
        <div class="job-card">
          <div class="job-card-top"><span>Job 1</span><span>Florida, 1889</span></div>
          <h2>The Cypress Grove Letter</h2>
          <p>About 8 minutes · Grades 3–5 · Social studies, reading, and writing</p>
        </div>
        <div class="title-actions">
          ${hasResume
            ? `<button class="button button-brass button-large" type="button" data-action="resume">Resume job</button>
               <button class="button button-ghost button-large" type="button" data-action="restart">Start over</button>`
            : state.completed
              ? `<button class="button button-brass button-large" type="button" data-action="play-again">Play again</button>`
              : `<button class="button button-brass button-large" type="button" data-action="start">Start the job</button>`}
        </div>
        <details class="how-to">
          <summary>How to play</summary>
          <p>You are a junior courier for a secret mail service that runs between moments. Each job gives you a letter from the past, sources to investigate, and a short writing task. There are no timers and no permanent fails.</p>
          <ul>
            <li>Read the letter and the sources.</li>
            <li>Answer a short question for each source.</li>
            <li>Write a letter or a museum label using what you learned.</li>
          </ul>
        </details>
      </section>
    `;
  }

  function renderBriefing() {
    return `
      <section class="screen">
        ${lessonTop(1, 'Read the letter')}
        <div class="panel briefing-grid">
          <div>
            <p class="kicker">A new job</p>
            <h2>The letter from 1889</h2>
            <p>Pip found a letter stuck in the time sorter. It is from Lottie, a girl in Cypress Grove, Florida, in 1889. She wants to write to her cousin, but she is not sure what to say about her town.</p>
            <p>Your job: read the letter, investigate three sources, and help Lottie write a short letter to Minnie. Then add the letter to the museum.</p>
            <ul class="briefing-checklist">
              <li><span>Read Lottie’s letter.</span></li>
              <li><span>Investigate a letter, a photograph, and a map.</span></li>
              <li><span>Write a short letter and a museum label.</span></li>
            </ul>
            <p class="small muted"><strong>Historian’s note:</strong> Lottie is a fictional character. The letter is a story, and the photo and map are based on real kinds of sources from the era.</p>
            <button class="button button-primary button-large" type="button" data-action="open-letter">Read Lottie’s letter</button>
          </div>
          <aside class="pip-card">
            ${PIP_SVG}
            <p class="pip-name">Pip</p>
            <p class="pip-line">“I am a clockwork pocket watch and the Chronical Post Office’s courier coach. Today’s job is a little tricky, but you can do it.”</p>
          </aside>
        </div>
      </section>
    `;
  }

  function renderLetter() {
    return `
      <section class="screen">
        ${lessonTop(1, 'Read the letter')}
        <div class="letter-layout">
          <article class="letter-paper">
            <p class="letter-meta">Cypress Grove, Florida • 1889</p>
            <div class="letter-body">${letterHtml()}</div>
          </article>
          <aside class="side-note">
            <p class="kicker">A primary source</p>
            <h2>Why this letter matters</h2>
            <p>A primary source is a first-hand account from the past. A letter written by someone who was there can tell us what life was like — what people noticed, worried about, and wanted to say.</p>
            <button class="text-link" type="button" data-action="speak" data-text="${escapeHtml(LETTER_TEXT)}">Read the letter aloud</button>
            <button class="button button-brass" type="button" data-action="start-sources">Investigate 3 sources</button>
          </aside>
        </div>
      </section>
    `;
  }

  function renderSource() {
    const index = state.sourceIndex;
    const source = SOURCES[index];
    const isCorrect = state.correct[index] === true;
    const chosen = state.answers[index];

    const options = source.options.map((option, optionIndex) => {
      let classes = 'option';
      if (chosen === optionIndex && !isCorrect) classes += ' is-wrong';
      return `
        <button class="${classes}" type="button" data-action="answer" data-index="${index}" data-option="${optionIndex}">
          <span class="key">${String.fromCharCode(65 + optionIndex)}</span>
          <span>${escapeHtml(option.text)}</span>
        </button>
      `;
    }).join('');

    const feedback = isCorrect
      ? `
        <div class="feedback is-correct" role="status" tabindex="-1">
          <span class="stamp-badge is-correct">Verified</span>
          <strong>That’s right.</strong>
          <p>${source.insight}</p>
        </div>
        ${index === 2
          ? `<button class="button button-primary button-large" type="button" data-action="go-write" style="margin-top:1rem;">Write Lottie’s letter</button>`
          : `<button class="button button-primary button-large" type="button" data-action="next-source" style="margin-top:1rem;">Next source →</button>`}
      `
      : `
        <div class="options">${options}</div>
        ${chosen !== undefined ? `
          <div class="feedback is-wrong" role="status" tabindex="-1">
            <span class="stamp-badge is-wrong">Not quite</span>
            <strong>Try again.</strong>
            <p>Look again at the source. What is the most important thing it shows or says?</p>
          </div>
        ` : ''}
      `;

    return `
      <section class="screen">
        ${lessonTop(2, 'Investigate sources')}
        <div class="panel source-card">
          <div class="source-top">
            <span>Source ${index + 1} of 3</span>
            <span class="source-type">${source.type}</span>
          </div>
          <div class="source-body">
            ${source.media}
            <p class="source-caption">${source.caption}</p>
            <div class="question-block">
              <h2>${source.question}</h2>
              ${feedback}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderWrite() {
    const success = state.letterChecked === true;
    const feedback = success
      ? `<div class="feedback is-correct" role="status" tabindex="-1">
           <span class="stamp-badge is-correct">Posted</span>
           <strong>Your letter is ready.</strong>
           <p>You used a greeting, a fact from the sources, and a closing. You can deliver it now.</p>
         </div>`
      : '';

    return `
      <section class="screen">
        ${lessonTop(3, 'Write the letter')}
        <div class="write-layout">
          <aside class="panel">
            <h2>What the sources tell us</h2>
            <p class="small muted">Use at least one fact from your investigation. You do not need every detail.</p>
            <ul class="source-facts">
              <li><span class="fact-num">1</span><span><strong>Lottie wants to write to her cousin.</strong> She lives in Cypress Grove; Minnie lives in Jacksonville.</span></li>
              <li><span class="fact-num">2</span><span><strong>A train is at the depot.</strong> A depot is a station where trains stop.</span></li>
              <li><span class="fact-num">3</span><span><strong>The railroad connects towns.</strong> The line runs from Cypress Grove toward Jacksonville.</span></li>
            </ul>
            <div class="word-bank" aria-label="Word bank">
              <span>railroad</span><span>depot</span><span>train</span><span>tracks</span><span>people</span><span>goods</span><span>town</span><span>growing</span>
            </div>
            <button class="text-link" type="button" data-action="toggle-hint" aria-expanded="${state.hintOpen ? 'true' : 'false'}">Need a hint?</button>
            <div id="write-hint" class="hint-box" ${state.hintOpen ? '' : 'hidden'}>
              Try starting with “Dear Minnie,” then tell her what is happening in Cypress Grove. Include one fact you learned, such as the railroad, the depot, or the train. End with a closing like “Your friend, Lottie.”
            </div>
          </aside>
          <div class="panel write-paper">
            <h2>Help Lottie write to Minnie</h2>
            <p>Write a short letter. A good letter tells Minnie what is happening in Cypress Grove and uses one fact from your sources.</p>
            <label for="letter">Your letter</label>
            <textarea id="letter" name="letter" rows="9" placeholder="Dear Minnie,&#10;&#10;You will not believe what is happening in Cypress Grove.&#10;&#10;Your friend,&#10;Lottie">${escapeHtml(state.letter)}</textarea>
            <div id="write-feedback" class="feedback-area" aria-live="polite" tabindex="-1">${feedback}</div>
            <div class="row" style="margin-top:1rem;">
              <button class="button button-primary" type="button" data-action="check-letter">Check my letter</button>
              <button class="button button-ghost" type="button" data-action="clear-letter">Clear</button>
            </div>
            ${success ? `<button class="button button-brass button-large" type="button" data-action="deliver" style="margin-top:1rem;">Deliver the letter</button>` : ''}
          </div>
        </div>
      </section>
    `;
  }

  function renderDeliver() {
    return `
      <section class="screen">
        ${lessonTop(4, 'Build the exhibit')}
        <div class="panel deliver-card">
          <p class="kicker">Delivery complete</p>
          <h2>The letter is on its way</h2>
          <p class="lede">Lottie folds her letter, the train pulls out of the depot, and Minnie reads it in Jacksonville. The Post Office can add the letter to the museum.</p>
          <div class="deliver-scene" aria-hidden="true">
            <div class="deliver-track">
              <div class="deliver-train">${MINI_TRAIN_SVG}</div>
              <div class="deliver-letter">Dear Minnie,</div>
            </div>
          </div>
          <p>Once Minnie reads it, the letter becomes an artifact. You will write a museum label for it.</p>
          <button class="button button-primary button-large" type="button" data-action="to-museum">Add the letter to the museum</button>
        </div>
      </section>
    `;
  }

  function renderMuseum() {
    const success = state.labelChecked === true;
    const feedback = success
      ? `<div class="feedback is-correct" role="status" tabindex="-1">
           <span class="stamp-badge is-correct">Label accepted</span>
           <strong>Your label is ready.</strong>
           <p>A good label tells visitors what the artifact is and why it matters.</p>
         </div>`
      : '';

    return `
      <section class="screen">
        ${lessonTop(4, 'Build the exhibit')}
        <div class="museum-grid">
          <div class="museum-case">
            <div class="museum-glass"></div>
            <div class="artifact">
              <span class="artifact-stamp">Artifact 01</span>
              <p class="artifact-meta">Letter from Lottie • 1889</p>
              <div class="artifact-letter">${letterHtml()}</div>
            </div>
          </div>
          <div class="panel museum-label">
            <h2>Write a museum label</h2>
            <p>A museum label helps visitors understand what the artifact is and why it matters. Write one or two sentences.</p>
            <label for="label">Your label</label>
            <textarea id="label" rows="5" placeholder="This letter shows what the railroad changed in Cypress Grove. It tells us that people wrote to family to share news.">${escapeHtml(state.label)}</textarea>
            <div class="word-bank" aria-label="Word bank">
              <span>letter</span><span>shows</span><span>tells us</span><span>town</span><span>railroad</span>
            </div>
            <div id="label-feedback" class="feedback-area" aria-live="polite" tabindex="-1">${feedback}</div>
            <div class="row" style="margin-top:1rem;">
              <button class="button button-primary" type="button" data-action="check-label">Check my label</button>
              <button class="button button-ghost" type="button" data-action="clear-label">Clear</button>
            </div>
            ${success ? `<button class="button button-brass button-large" type="button" data-action="seal" style="margin-top:1rem;">Seal the exhibit</button>` : ''}
          </div>
        </div>
      </section>
    `;
  }

  function renderComplete() {
    return `
      <section class="screen">
        <div class="panel complete-card">
          <div class="complete-head">
            <p class="kicker">Exhibit sealed</p>
            <h2>The Cypress Grove Letter is ready</h2>
            <p class="lede">Lottie’s letter is in the museum case, with a label written by you. The Post Office has a new story to share.</p>
          </div>
          <div class="museum-case" style="margin-bottom:1.25rem;">
            <div class="museum-glass"></div>
            <div class="artifact">
              <span class="artifact-stamp">Artifact 01</span>
              <p class="artifact-meta">Letter from Lottie • 1889</p>
              <div class="artifact-letter">${letterHtml()}</div>
            </div>
          </div>
          <div class="label-card">
            <h3>Your museum label</h3>
            <p class="label-text">${escapeHtml(state.label)}</p>
          </div>
          <hr class="divider">
          <h3>What we learned</h3>
          <ul class="learned-list">
            <li>A <strong>primary source</strong> is a first-hand account from the past, like a letter written by someone who was there.</li>
            <li>A <strong>photograph</strong> and a <strong>map</strong> are sources that help us picture places and events. Good sources can be combined to build a clearer picture.</li>
            <li><strong>Railroads</strong> connected towns and carried people and goods. They changed how people traveled and how towns grew.</li>
            <li>Writers use <strong>letters</strong> to share news, ask for help, and stay in touch with people they care about.</li>
          </ul>
          <details class="teacher-details">
            <summary>Teacher notes and standards</summary>
            <ul>
              <li><strong>Social studies (Florida B.E.S.T.):</strong> SS.3.A.1.1, SS.4.A.1.1, and SS.5.A.1.1 ask students to analyze primary and secondary sources. This job also supports geography/transportation and Florida history.</li>
              <li><strong>ELA (Florida B.E.S.T.):</strong> reading informational text for key details and text-dependent questions; citing evidence; and writing a short friendly/informative letter. This job is written at grade 4 complexity, with supports for grade 3 and extension opportunities for grade 5.</li>
              <li><strong>Sensitive content:</strong> The job uses a fictional child in a railroad town. It does not portray slavery, Native removal, or other traumatic events. If you extend the game, review additional historical content with educators and use age-appropriate, multi-perspective framing.</li>
              <li><strong>Extension:</strong> Ask students to compare Lottie’s letter with a railroad photograph or a map, write a second letter from a different point of view, or add another artifact to the exhibit.</li>
            </ul>
          </details>
          <div class="complete-actions">
            <button class="button button-primary button-large" type="button" data-action="play-again">Play again</button>
            <button class="button button-ghost button-large" type="button" data-action="title">Back to the post office</button>
          </div>
        </div>
      </section>
    `;
  }

  function answerSource(index, optionIndex) {
    if (state.correct[index]) return;
    const option = SOURCES[index].options[optionIndex];
    if (!option) return;
    state.answers[index] = optionIndex;
    if (option.correct) state.correct[index] = true;
    saveState();
    render('.feedback.is-correct, .feedback.is-wrong');
  }

  function nextSource() {
    if (state.sourceIndex < 2) {
      state.sourceIndex += 1;
    }
    saveState();
    render();
  }

  function goWrite() {
    state.screen = 'write';
    saveState();
    render('#letter');
  }

  function startJob() {
    state = defaultState();
    state.screen = 'briefing';
    saveState();
    render();
  }

  function resumeJob() {
    if (state.completed) {
      state.screen = 'complete';
      saveState();
      render();
      return;
    }
    if (!screens[state.screen]) state.screen = 'briefing';
    saveState();
    render();
  }

  function resetJob() {
    state = defaultState();
    state.screen = 'briefing';
    saveState();
    render();
  }

  function checkLetter() {
    const textarea = document.getElementById('letter');
    const text = textarea ? textarea.value : state.letter;
    state.letter = text;
    const result = evaluateLetter(text);
    const feedback = document.getElementById('write-feedback');

    if (result.ok) {
      state.letterChecked = true;
      saveState();
      render('#letter');
      const deliver = document.querySelector('[data-action="deliver"]');
      if (deliver) deliver.focus();
      return;
    }

    state.letterChecked = false;
    saveState();
    if (feedback) {
      feedback.innerHTML = `
        <div class="feedback is-wrong" role="status" tabindex="-1">
          <span class="stamp-badge is-wrong">Not yet</span>
          <strong>Almost there.</strong>
          <p>${result.problems.map(escapeHtml).join(' ')}</p>
        </div>
      `;
      feedback.focus();
    }
  }

  function evaluateLetter(text) {
    const value = text.trim();
    if (!value) return { ok: false, problems: ['Write at least a sentence before you check.'] };

    const lower = value.toLowerCase();
    const problems = [];

    if (!lower.includes('dear minnie')) {
      problems.push('Start with “Dear Minnie,” so Lottie’s cousin knows who the letter is for.');
    }

    const factPatterns = ['railroad', 'train', 'depot', 'track', 'goods'];
    if (!factPatterns.some((word) => lower.includes(word))) {
      problems.push('Add one fact from the sources: the railroad, the depot, a train, or that trains carry people and goods.');
    }

    const hasClosing = lower.includes('your friend') || lower.includes('yours truly') || lower.includes('sincerely') || /\blottie\b/.test(lower);
    if (!hasClosing) {
      problems.push('Add a closing, such as “Your friend, Lottie.”');
    }

    return { ok: problems.length === 0, problems };
  }

  function deliverLetter() {
    state.screen = 'deliver';
    saveState();
    render();
  }

  function checkLabel() {
    const textarea = document.getElementById('label');
    const text = textarea ? textarea.value : state.label;
    state.label = text;
    const result = evaluateLabel(text);
    const feedback = document.getElementById('label-feedback');

    if (result.ok) {
      state.labelChecked = true;
      saveState();
      render();
      const seal = document.querySelector('[data-action="seal"]');
      if (seal) seal.focus();
      return;
    }

    state.labelChecked = false;
    saveState();
    if (feedback) {
      feedback.innerHTML = `
        <div class="feedback is-wrong" role="status" tabindex="-1">
          <span class="stamp-badge is-wrong">Not yet</span>
          <strong>Almost there.</strong>
          <p>${result.problems.map(escapeHtml).join(' ')}</p>
        </div>
      `;
      feedback.focus();
    }
  }

  function evaluateLabel(text) {
    const value = text.trim();
    if (!value) return { ok: false, problems: ['Write a label before you check.'] };
    if (value.length < 15) {
      return { ok: false, problems: ['Write a little more — a label should explain what the letter shows or tells us.'] };
    }
    const lower = value.toLowerCase();
    if (!/letter|artifact|shows|tells|source|railroad|cypress|town/.test(lower)) {
      return { ok: false, problems: ['Add a sentence about what the letter is or what it shows — for example, “This letter shows how the railroad changed the town.”'] };
    }
    return { ok: true, problems: [] };
  }

  function sealExhibit() {
    state.completed = true;
    state.screen = 'complete';
    saveState();
    render();
  }

  function speak(text) {
    if (!text) return;
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.92;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
  }

  app.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-action]');
    if (!trigger) return;

    const action = trigger.dataset.action;

    if (action === 'answer') {
      answerSource(Number(trigger.dataset.index), Number(trigger.dataset.option));
      return;
    }

    switch (action) {
      case 'start':
        startJob();
        break;
      case 'resume':
        resumeJob();
        break;
      case 'restart':
        if (state.screen === 'title') {
          startJob();
        } else if (window.confirm('Start over? This will erase your current job.')) {
          resetJob();
        }
        break;
      case 'open-letter':
        state.screen = 'letter';
        saveState();
        render();
        break;
      case 'start-sources':
        state.screen = 'source';
        state.sourceIndex = 0;
        saveState();
        render();
        break;
      case 'next-source':
        nextSource();
        break;
      case 'go-write':
        goWrite();
        break;
      case 'check-letter':
        checkLetter();
        break;
      case 'clear-letter':
        state.letter = '';
        state.letterChecked = false;
        saveState();
        render('#letter');
        break;
      case 'deliver':
        deliverLetter();
        break;
      case 'to-museum':
        state.screen = 'museum';
        state.labelChecked = false;
        saveState();
        render();
        break;
      case 'check-label':
        checkLabel();
        break;
      case 'clear-label':
        state.label = '';
        state.labelChecked = false;
        saveState();
        render('#label');
        break;
      case 'seal':
        sealExhibit();
        break;
      case 'play-again':
        startJob();
        break;
      case 'title':
        state.screen = 'title';
        saveState();
        render();
        break;
      case 'toggle-hint':
        state.hintOpen = !state.hintOpen;
        const hint = document.getElementById('write-hint');
        const hintButton = document.querySelector('[data-action="toggle-hint"]');
        if (hint) hint.hidden = !state.hintOpen;
        if (hintButton) hintButton.setAttribute('aria-expanded', String(state.hintOpen));
        saveState();
        break;
      case 'speak':
        speak(trigger.dataset.text || '');
        break;
      default:
        break;
    }
  });

  app.addEventListener('input', (event) => {
    if (event.target.id === 'letter') {
      state.letter = event.target.value;
      if (state.letterChecked) {
        state.letterChecked = false;
        saveState();
        render('#letter');
      }
    }

    if (event.target.id === 'label') {
      state.label = event.target.value;
      if (state.labelChecked) {
        state.labelChecked = false;
        saveState();
        render('#label');
      }
    }
  });

  const textSizeButton = document.getElementById('text-size');
  const sizeClasses = ['', 'text-large', 'text-xl'];
  let sizeIndex = 0;

  textSizeButton.addEventListener('click', () => {
    sizeIndex = (sizeIndex + 1) % sizeClasses.length;
    document.documentElement.classList.remove('text-large', 'text-xl');
    if (sizeClasses[sizeIndex]) {
      document.documentElement.classList.add(sizeClasses[sizeIndex]);
    }
    textSizeButton.setAttribute('aria-label', sizeIndex === 0 ? 'Increase text size' : 'Increase text size');
  });

  // Render the current screen once the app is ready.
  render();
})();
