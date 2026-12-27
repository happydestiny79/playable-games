(() => {
  'use strict';

  const STORAGE_KEY = 'chronical-post-office-launch-v1';

  const LETTER_PARAGRAPHS = [
    'Dear Chronical Post Office,',
    'My name is Nia. I am ten years old. I live in Titusville, Florida, near the Kennedy Space Center. On July 16, 1969, a giant rocket lifted off and went to the moon. My whole family watched from a viewing area. The sky lit up, and I was afraid for a second, then everyone cheered.',
    'I want to write to my cousin Eli in Ohio, but I do not know what to say about the launch. Can you help me?',
    'Nia'
  ];

  const LETTER_TEXT = LETTER_PARAGRAPHS.join(' ');

  const MAILBOX_SVG = `
    <svg viewBox="0 0 640 420" role="img" aria-labelledby="mailboxTitle mailboxDesc">
      <title id="mailboxTitle">A bright storybook mailbox with a clock face</title>
      <desc id="mailboxDesc">A red mailbox with a clock face stands on green hills under a blue sky with a sun and clouds. A paper letter rests in front of it.</desc>
      <rect width="640" height="420" fill="#9fe3f7"/>
      <circle cx="545" cy="95" r="82" fill="#ffd166" opacity="0.28"/>
      <circle cx="545" cy="95" r="56" fill="#ffd166"/>
      <g fill="#ffffff" opacity="0.96">
        <ellipse cx="120" cy="110" rx="64" ry="30"/>
        <ellipse cx="174" cy="100" rx="46" ry="26"/>
        <ellipse cx="76" cy="104" rx="40" ry="22"/>
        <ellipse cx="430" cy="165" rx="54" ry="24"/>
        <ellipse cx="474" cy="156" rx="36" ry="20"/>
      </g>
      <path d="M0 320q120-70 260 0t260-20v120H0z" fill="#8ed081"/>
      <path d="M0 355q160-55 340 0t300-10v105H0z" fill="#6cc47a"/>
      <path d="M0 382h640M0 398h640" stroke="#b9a58a" stroke-width="8"/>
      <g>
        <path d="M190 180h260l-34 160h-192z" fill="#ef476f" stroke="#102a43" stroke-width="6" stroke-linejoin="round"/>
        <path d="M160 180h320l-36 52H196z" fill="#c92f52" stroke="#102a43" stroke-width="6" stroke-linejoin="round"/>
        <circle cx="320" cy="265" r="52" fill="#fff7e6" stroke="#102a43" stroke-width="6"/>
        <circle cx="320" cy="265" r="38" fill="#ffffff" stroke="#8f6a2f" stroke-width="4"/>
        <path d="M320 265V232m0 33l30 16" fill="none" stroke="#102a43" stroke-width="6" stroke-linecap="round"/>
        <path d="M470 240v-70" stroke="#102a43" stroke-width="8" stroke-linecap="round"/>
        <path d="M470 176h66l20 22-20 22H470z" fill="#ffd166" stroke="#102a43" stroke-width="4" stroke-linejoin="round"/>
        <rect x="250" y="220" width="140" height="86" rx="6" fill="#fff7e6" transform="rotate(-4 320 263)"/>
        <path d="M262 228l78 58 78-58" fill="none" stroke="#102a43" stroke-width="5" stroke-linejoin="round"/>
      </g>
      <path d="M430 90q10-10 20 0t20 0" fill="none" stroke="#102a43" stroke-width="4" stroke-linecap="round"/>
      <circle cx="90" cy="340" r="9" fill="#ff8fa3"/>
      <circle cx="112" cy="350" r="6" fill="#ffd166"/>
      <circle cx="560" cy="350" r="9" fill="#ff8fa3"/>
      <circle cx="582" cy="360" r="6" fill="#ffd166"/>
    </svg>`;

  const ROCKET_SVG = `
    <svg viewBox="0 0 640 420" role="img" aria-labelledby="rocketTitle rocketDesc">
      <title id="rocketTitle">A bright Saturn V rocket at a launch pad</title>
      <desc id="rocketDesc">A tall white rocket with blue fins and a red nose cone stands on a launch pad beside a gray service tower under a blue sky with a sun, clouds, and green Florida hills.</desc>
      <rect width="640" height="420" fill="#9fe3f7"/>
      <circle cx="545" cy="95" r="82" fill="#ffd166" opacity="0.28"/>
      <circle cx="545" cy="95" r="56" fill="#ffd166"/>
      <g fill="#ffffff" opacity="0.96">
        <ellipse cx="120" cy="110" rx="64" ry="30"/>
        <ellipse cx="174" cy="100" rx="46" ry="26"/>
        <ellipse cx="76" cy="104" rx="40" ry="22"/>
        <ellipse cx="430" cy="165" rx="54" ry="24"/>
        <ellipse cx="474" cy="156" rx="36" ry="20"/>
      </g>
      <path d="M0 320q120-70 260 0t260-20v120H0z" fill="#8ed081"/>
      <path d="M0 355q160-55 340 0t300-10v105H0z" fill="#6cc47a"/>
      <path d="M0 382h640M0 398h640" stroke="#b9a58a" stroke-width="8"/>
      <path d="M470 330V150m-40 180V170m80 160V140" stroke="#6b7f8f" stroke-width="14" stroke-linecap="round"/>
      <path d="M455 180h90M455 240h90M455 300h90" stroke="#6b7f8f" stroke-width="8" stroke-linecap="round"/>
      <rect x="468" y="140" width="104" height="24" rx="6" fill="#8b9aa6" stroke="#102a43" stroke-width="4"/>
      <rect x="486" y="170" width="68" height="140" rx="8" fill="#b8c4cc" stroke="#102a43" stroke-width="4"/>
      <circle cx="520" cy="240" r="10" fill="#102a43"/>
      <path d="M520 170v80" stroke="#102a43" stroke-width="6"/>
      <rect x="240" y="180" width="90" height="160" rx="10" fill="#fff7e6" stroke="#102a43" stroke-width="6"/>
      <path d="M240 180h90L285 90z" fill="#ef476f" stroke="#102a43" stroke-width="6" stroke-linejoin="round"/>
      <rect x="240" y="230" width="90" height="18" rx="6" fill="#118ab2" stroke="#102a43" stroke-width="4"/>
      <rect x="240" y="275" width="90" height="18" rx="6" fill="#118ab2" stroke="#102a43" stroke-width="4"/>
      <path d="M240 250l-45 65h45z" fill="#118ab2" stroke="#102a43" stroke-width="5" stroke-linejoin="round"/>
      <path d="M330 250l45 65h-45z" fill="#118ab2" stroke="#102a43" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="262" cy="210" r="12" fill="#9fe3f7" stroke="#102a43" stroke-width="4"/>
      <circle cx="288" cy="210" r="12" fill="#9fe3f7" stroke="#102a43" stroke-width="4"/>
      <path d="M262 210v-12M288 210v-12" stroke="#102a43" stroke-width="3"/>
      <path d="M260 340q20 45 0 90q-20-45 0-90z" fill="#ffd166" stroke="#102a43" stroke-width="4"/>
      <path d="M270 340q12 30 0 60q-12-30 0-60z" fill="#ef476f"/>
      <path d="M40 330q30-20 60 0t60 0" fill="none" stroke="#3f8f4a" stroke-width="6" stroke-linecap="round" opacity="0.7"/>
      <circle cx="90" cy="350" r="9" fill="#ff8fa3"/>
      <circle cx="112" cy="360" r="6" fill="#ffd166"/>
      <circle cx="585" cy="350" r="9" fill="#ff8fa3"/>
      <circle cx="605" cy="362" r="6" fill="#ffd166"/>
      <path d="M120 120q10-10 20 0t20 0M160 110q10-10 20 0t20 0" fill="none" stroke="#102a43" stroke-width="4" stroke-linecap="round"/>
    </svg>`;

  const PIP_SVG = `
    <svg viewBox="0 0 240 260" role="img" aria-labelledby="pipTitle pipDesc">
      <title id="pipTitle">Pip, a clockwork pocket watch</title>
      <desc id="pipDesc">A teal pocket watch with a gold crown, cream face, friendly eyes and smile, and a small coral scarf.</desc>
      <path d="M120 52c0-24 26-24 26-10" fill="none" stroke="#102a43" stroke-width="6" stroke-linecap="round"/>
      <rect x="102" y="20" width="36" height="24" rx="8" fill="#ffd166" stroke="#102a43" stroke-width="5"/>
      <circle cx="120" cy="145" r="92" fill="#0b8f83" stroke="#102a43" stroke-width="8"/>
      <circle cx="120" cy="145" r="74" fill="#fff7e6"/>
      <circle cx="120" cy="145" r="66" fill="#ffffff" stroke="#8f6a2f" stroke-width="3"/>
      <path d="M120 145V104m0 41l34 18" fill="none" stroke="#102a43" stroke-width="7" stroke-linecap="round"/>
      <circle cx="120" cy="145" r="9" fill="#ef476f"/>
      <circle cx="94" cy="134" r="10" fill="#102a43"/>
      <circle cx="146" cy="134" r="10" fill="#102a43"/>
      <path d="M98 168c12 16 32 16 44 0" fill="none" stroke="#102a43" stroke-width="6" stroke-linecap="round"/>
      <path d="M70 205c6-18 20-26 34-26s28 8 34 26" fill="#ef476f" stroke="#102a43" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="78" cy="214" r="10" fill="#ffd166" stroke="#102a43" stroke-width="3"/>
      <circle cx="162" cy="214" r="10" fill="#ffd166" stroke="#102a43" stroke-width="3"/>
    </svg>`;

  const TRAIN_SVG = `
    <svg viewBox="0 0 640 400" role="img" aria-labelledby="trainTitle trainDesc">
      <title id="trainTitle">A colorful steam train at a wooden depot</title>
      <desc id="trainDesc">A red steam train and a blue passenger car wait at a wooden depot on a green hill under a bright sky.</desc>
      <rect width="640" height="400" fill="#9fe3f7"/>
      <circle cx="555" cy="85" r="72" fill="#ffd166" opacity="0.3"/>
      <circle cx="555" cy="85" r="46" fill="#ffd166"/>
      <g fill="#ffffff" opacity="0.96">
        <ellipse cx="120" cy="100" rx="64" ry="28"/>
        <ellipse cx="172" cy="92" rx="44" ry="24"/>
        <ellipse cx="76" cy="95" rx="38" ry="20"/>
        <ellipse cx="430" cy="140" rx="48" ry="20"/>
      </g>
      <path d="M0 285q140-75 320 0t320-5v120H0z" fill="#8ed081"/>
      <path d="M0 325q170-55 360 0t280-10v110H0z" fill="#6cc47a"/>
      <path d="M55 260V165h210v95z" fill="#8b5e3c" stroke="#102a43" stroke-width="5"/>
      <path d="M42 165h235l-35-55H77z" fill="#6b452c" stroke="#102a43" stroke-width="5" stroke-linejoin="round"/>
      <rect x="95" y="190" width="55" height="45" fill="#fff7e6" stroke="#102a43" stroke-width="3"/>
      <rect x="175" y="190" width="55" height="45" fill="#fff7e6" stroke="#102a43" stroke-width="3"/>
      <circle cx="225" cy="235" r="18" fill="#ffd166" stroke="#102a43" stroke-width="3"/>
      <path d="M225 235v-10m0 8l10 6" fill="none" stroke="#102a43" stroke-width="3" stroke-linecap="round"/>
      <rect x="55" y="250" width="310" height="16" fill="#c9a77c" stroke="#102a43" stroke-width="3"/>
      <circle cx="285" cy="225" r="14" fill="#d9a06b"/>
      <rect x="271" y="240" width="28" height="42" rx="10" fill="#118ab2" stroke="#102a43" stroke-width="3"/>
      <path d="M271 250h-18m40 0h18" stroke="#102a43" stroke-width="4" stroke-linecap="round"/>
      <rect x="285" y="210" width="165" height="75" rx="10" fill="#118ab2" stroke="#102a43" stroke-width="5"/>
      <rect x="305" y="228" width="32" height="28" rx="4" fill="#fff7e6" stroke="#102a43" stroke-width="3"/>
      <rect x="347" y="228" width="32" height="28" rx="4" fill="#fff7e6" stroke="#102a43" stroke-width="3"/>
      <rect x="389" y="228" width="32" height="28" rx="4" fill="#fff7e6" stroke="#102a43" stroke-width="3"/>
      <rect x="455" y="190" width="165" height="100" rx="12" fill="#ef476f" stroke="#102a43" stroke-width="5"/>
      <rect x="480" y="160" width="42" height="45" rx="6" fill="#c92f52" stroke="#102a43" stroke-width="4"/>
      <rect x="500" y="205" width="70" height="34" rx="6" fill="#fff7e6" stroke="#102a43" stroke-width="3"/>
      <rect x="575" y="205" width="30" height="34" rx="6" fill="#fff7e6" stroke="#102a43" stroke-width="3"/>
      <path d="M455 245h-35l-18 28h88z" fill="#c92f52" stroke="#102a43" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="330" cy="292" r="26" fill="#102a43"/>
      <circle cx="380" cy="292" r="26" fill="#102a43"/>
      <circle cx="500" cy="300" r="28" fill="#102a43"/>
      <circle cx="565" cy="300" r="28" fill="#102a43"/>
      <circle cx="330" cy="292" r="10" fill="#ffd166"/>
      <circle cx="380" cy="292" r="10" fill="#ffd166"/>
      <circle cx="500" cy="300" r="10" fill="#ffd166"/>
      <circle cx="565" cy="300" r="10" fill="#ffd166"/>
      <path d="M520 150q-22-38 0-72q22-34 0-68" fill="none" stroke="#ffffff" stroke-width="12" stroke-linecap="round" opacity="0.9"/>
      <path d="M555 150q-18-30 0-56q18-26 0-52" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round" opacity="0.75"/>
      <path d="M250 335h390M250 360h390" stroke="#6b5f4f" stroke-width="7"/>
      <path d="M420 90q10-10 20 0t20 0" fill="none" stroke="#102a43" stroke-width="4" stroke-linecap="round"/>
      <circle cx="90" cy="350" r="8" fill="#ff8fa3"/>
      <circle cx="112" cy="360" r="6" fill="#ffd166"/>
      <circle cx="600" cy="350" r="8" fill="#ff8fa3"/>
    </svg>`;

  const MAP_SVG = `
    <svg viewBox="0 0 640 420" role="img" aria-labelledby="mapTitle mapDesc">
      <title id="mapTitle">A bright map of Florida with a railroad line</title>
      <desc id="mapDesc">A stylized map of Florida with a dashed coral railroad line connecting Jacksonville in the north to Cypress Grove in the center.</desc>
      <rect width="640" height="420" fill="#8ed6f0"/>
      <path d="M150 90h320l50 70-10 70-40 60-50 40-70 20-100-30-60-65-35-100z" fill="#b8e0a8" stroke="#102a43" stroke-width="5" stroke-linejoin="round"/>
      <path d="M180 130h220" stroke="#8bc34a" stroke-width="8" stroke-linecap="round" opacity="0.6"/>
      <path d="M220 180q20 20 40 0M270 220q20 20 40 0" stroke="#6cc47a" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.8"/>
      <text x="260" y="145" font-family="Atkinson Hyperlegible, sans-serif" font-size="26" font-weight="700" fill="#102a43" text-anchor="middle">Florida</text>
      <text x="560" y="190" font-family="Atkinson Hyperlegible, sans-serif" font-size="17" fill="#102a43" transform="rotate(75 560 190)">Atlantic Ocean</text>
      <text x="70" y="270" font-family="Atkinson Hyperlegible, sans-serif" font-size="17" fill="#102a43" transform="rotate(-75 70 270)">Gulf of Mexico</text>
      <path d="M170 180l160 40 140-40" fill="none" stroke="#ef476f" stroke-width="8" stroke-dasharray="14 10" stroke-linecap="round"/>
      <circle cx="170" cy="180" r="11" fill="#ffd166" stroke="#102a43" stroke-width="4"/>
      <text x="188" y="185" font-family="Atkinson Hyperlegible, sans-serif" font-size="21" font-weight="700" fill="#102a43">Jacksonville</text>
      <circle cx="330" cy="220" r="11" fill="#ffd166" stroke="#102a43" stroke-width="4"/>
      <text x="348" y="225" font-family="Atkinson Hyperlegible, sans-serif" font-size="21" font-weight="700" fill="#102a43">Cypress Grove</text>
      <text x="250" y="207" font-family="Atkinson Hyperlegible, sans-serif" font-size="17" font-weight="700" fill="#a12a45">Railroad</text>
      <g transform="translate(560 330)">
        <circle r="30" fill="#fff7e6" stroke="#102a43" stroke-width="3"/>
        <path d="M0-20 10 8 0 0-10 8z" fill="#ef476f"/>
        <text y="45" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif" font-size="15" font-weight="700" fill="#102a43">N</text>
      </g>
      <g transform="translate(60 60)">
        <rect width="110" height="12" fill="#fff7e6" stroke="#102a43" stroke-width="2"/>
        <path d="M0 0v12M55 0v12M110 0v12" stroke="#102a43"/>
        <text x="0" y="-10" font-family="Atkinson Hyperlegible, sans-serif" font-size="15" fill="#102a43">0</text>
        <text x="110" y="-10" text-anchor="end" font-family="Atkinson Hyperlegible, sans-serif" font-size="15" fill="#102a43">20 miles</text>
      </g>
      <g transform="translate(470 60)">
        <rect x="0" y="0" width="120" height="62" rx="8" fill="#fff7e6" stroke="#102a43" stroke-width="3"/>
        <text x="12" y="22" font-family="Atkinson Hyperlegible, sans-serif" font-size="16" font-weight="700" fill="#102a43">Legend</text>
        <line x1="14" y1="42" x2="44" y2="42" stroke="#ef476f" stroke-width="6" stroke-dasharray="6 5"/>
        <circle cx="29" cy="58" r="6" fill="#ffd166" stroke="#102a43" stroke-width="2"/>
        <text x="54" y="47" font-family="Atkinson Hyperlegible, sans-serif" font-size="14" fill="#102a43">Railroad</text>
        <text x="54" y="63" font-family="Atkinson Hyperlegible, sans-serif" font-size="14" fill="#102a43">Town</text>
      </g>
    </svg>`;

  const SPACE_MAP_SVG = `
    <svg viewBox="0 0 640 420" role="img" aria-labelledby="spaceMapTitle spaceMapDesc">
      <title id="spaceMapTitle">A bright map of Florida showing Titusville and the Kennedy Space Center</title>
      <desc id="spaceMapDesc">A stylized map of Florida with Titusville on the east coast, Merritt Island and the Kennedy Space Center nearby, the Indian River and Atlantic Ocean to the east, and the Gulf of Mexico to the west.</desc>
      <rect width="640" height="420" fill="#8ed6f0"/>
      <path d="M120 140C180 110 300 100 400 120l80 40 20 60-30 50 30 50-70 40-150 20-210-30-70-60-40-90z" fill="#b8e0a8" stroke="#102a43" stroke-width="5" stroke-linejoin="round"/>
      <path d="M180 180h220" stroke="#8bc34a" stroke-width="8" stroke-linecap="round" opacity="0.6"/>
      <path d="M220 230q20 20 40 0M270 270q20 20 40 0" stroke="#6cc47a" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.8"/>
      <text x="260" y="160" font-family="Atkinson Hyperlegible, sans-serif" font-size="26" font-weight="700" fill="#102a43" text-anchor="middle">Florida</text>
      <text x="560" y="210" font-family="Atkinson Hyperlegible, sans-serif" font-size="17" fill="#102a43" transform="rotate(75 560 210)">Atlantic Ocean</text>
      <text x="70" y="290" font-family="Atkinson Hyperlegible, sans-serif" font-size="17" fill="#102a43" transform="rotate(-75 70 290)">Gulf of Mexico</text>
      <path d="M430 210q40 10 80 10" fill="none" stroke="#118ab2" stroke-width="10" stroke-linecap="round" opacity="0.8"/>
      <text x="438" y="205" font-family="Atkinson Hyperlegible, sans-serif" font-size="16" font-weight="700" fill="#102a43">Indian River</text>
      <circle cx="445" cy="225" r="12" fill="#ffd166" stroke="#102a43" stroke-width="4"/>
      <text x="465" y="230" font-family="Atkinson Hyperlegible, sans-serif" font-size="20" font-weight="700" fill="#102a43">Titusville</text>
      <path d="M445 225l18-18" stroke="#102a43" stroke-width="4"/>
      <circle cx="463" cy="207" r="8" fill="#ef476f" stroke="#102a43" stroke-width="3"/>
      <text x="478" y="202" font-family="Atkinson Hyperlegible, sans-serif" font-size="17" font-weight="700" fill="#102a43">Kennedy Space Center</text>
      <g transform="translate(560 330)">
        <circle r="30" fill="#fff7e6" stroke="#102a43" stroke-width="3"/>
        <path d="M0-20 10 8 0 0-10 8z" fill="#ef476f"/>
        <text y="45" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif" font-size="15" font-weight="700" fill="#102a43">N</text>
      </g>
      <g transform="translate(60 60)">
        <rect width="110" height="12" fill="#fff7e6" stroke="#102a43" stroke-width="2"/>
        <path d="M0 0v12M55 0v12M110 0v12" stroke="#102a43"/>
        <text x="0" y="-10" font-family="Atkinson Hyperlegible, sans-serif" font-size="15" fill="#102a43">0</text>
        <text x="110" y="-10" text-anchor="end" font-family="Atkinson Hyperlegible, sans-serif" font-size="15" fill="#102a43">20 miles</text>
      </g>
      <g transform="translate(440 60)">
        <rect x="0" y="0" width="150" height="72" rx="8" fill="#fff7e6" stroke="#102a43" stroke-width="3"/>
        <text x="12" y="22" font-family="Atkinson Hyperlegible, sans-serif" font-size="16" font-weight="700" fill="#102a43">Legend</text>
        <circle cx="22" cy="44" r="7" fill="#ffd166" stroke="#102a43" stroke-width="2"/>
        <text x="38" y="49" font-family="Atkinson Hyperlegible, sans-serif" font-size="14" fill="#102a43">Town</text>
        <circle cx="22" cy="64" r="6" fill="#ef476f"/>
        <text x="38" y="68" font-family="Atkinson Hyperlegible, sans-serif" font-size="14" fill="#102a43">Space center</text>
      </g>
    </svg>`;

  const MINI_TRAIN_SVG = `
    <svg viewBox="0 0 140 90" role="img" aria-label="A colorful steam train">
      <rect x="8" y="30" width="85" height="40" rx="8" fill="#118ab2" stroke="#102a43" stroke-width="4"/>
      <rect x="115" y="18" width="70" height="50" rx="8" fill="#ef476f" stroke="#102a43" stroke-width="4"/>
      <rect x="130" y="28" width="40" height="24" rx="4" fill="#fff7e6" stroke="#102a43" stroke-width="2"/>
      <path d="M115 30V12h28v18" fill="#c92f52" stroke="#102a43" stroke-width="3"/>
      <circle cx="42" cy="75" r="14" fill="#102a43"/>
      <circle cx="92" cy="75" r="14" fill="#102a43"/>
      <circle cx="145" cy="75" r="14" fill="#102a43"/>
      <circle cx="42" cy="75" r="5" fill="#ffd166"/>
      <circle cx="92" cy="75" r="5" fill="#ffd166"/>
      <circle cx="145" cy="75" r="5" fill="#ffd166"/>
    </svg>`;

  const MINI_PLANE_SVG = `
    <svg viewBox="0 0 140 90" role="img" aria-label="A small red and white postal plane">
      <path d="M8 62q40 8 90 2" fill="none" stroke="#102a43" stroke-width="3" stroke-dasharray="4 5" opacity="0.4"/>
      <rect x="12" y="32" width="96" height="34" rx="14" fill="#fff7e6" stroke="#102a43" stroke-width="4"/>
      <path d="M104 40l26-12v44z" fill="#118ab2" stroke="#102a43" stroke-width="4" stroke-linejoin="round"/>
      <rect x="10" y="20" width="28" height="22" rx="5" fill="#ef476f" stroke="#102a43" stroke-width="4"/>
      <path d="M38 40l-24 30h32z" fill="#118ab2" stroke="#102a43" stroke-width="4" stroke-linejoin="round"/>
      <path d="M100 40l24 30h-32z" fill="#118ab2" stroke="#102a43" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="70" cy="44" r="7" fill="#9fe3f7" stroke="#102a43" stroke-width="3"/>
      <circle cx="122" cy="52" r="12" fill="#ffd166" stroke="#102a43" stroke-width="3"/>
      <path d="M122 40v-10M122 74v-10" stroke="#102a43" stroke-width="3" stroke-linecap="round"/>
      <rect x="92" y="58" width="26" height="16" rx="4" fill="#ffd166" stroke="#102a43" stroke-width="3"/>
      <path d="M96 66h18" stroke="#102a43" stroke-width="2"/>
    </svg>`;

  const SOURCES = [
    {
      type: 'Primary source • a letter',
      title: 'Nia’s letter to the Chronical Post Office',
      media: `
        <div class="letter-paper source-letter">
          <p class="letter-meta">Titusville, Florida • 1969</p>
          <div class="letter-body">${letterHtml()}</div>
        </div>`,
      caption: 'Written by Nia, age 10, in Titusville, Florida, 1969.',
      question: 'What does Nia want the Post Office to help her do?',
      options: [
        { text: 'Write a letter to her cousin about the launch.', correct: true },
        { text: 'Visit the moon with a rocket.', correct: false },
        { text: 'Buy a ticket to the Kennedy Space Center.', correct: false }
      ],
      insight: 'Nia wants help writing to her cousin Eli in Ohio. A letter like this is a primary source: a first-hand account from someone who was there.',
      speakText: 'Source 1. Nia’s letter to the Chronical Post Office. Titusville, Florida, 1969. ' + LETTER_TEXT + ' What does Nia want the Post Office to help her do?'
    },
    {
      type: 'A source from the past • a drawing',
      title: 'A Saturn V rocket at a launch pad',
      media: `<div class="source-art">${ROCKET_SVG}</div>`,
      caption: 'A drawing based on 1969 photographs of the Saturn V rocket at Launch Pad 39A. The rocket was about 363 feet tall — taller than a 30-story building.',
      question: 'What does the rocket drawing show most clearly?',
      options: [
        { text: 'A giant rocket at a launch pad.', correct: true },
        { text: 'A ship at sea.', correct: false },
        { text: 'A train at a station.', correct: false }
      ],
      insight: 'The drawing shows the Saturn V rocket at a launch pad. A launch pad is a prepared area where a rocket is stacked and fueled before liftoff. The rocket had three stages and was about 363 feet tall.',
      speakText: 'Source 2. A Saturn V rocket at a launch pad. A drawing based on 1969 photographs of the Saturn V rocket at Launch Pad 39A. The rocket was about 363 feet tall, taller than a 30-story building. What does the rocket drawing show most clearly?'
    },
    {
      type: 'A source from the past • a map',
      title: 'A map of Florida and the Kennedy Space Center',
      media: `<div class="source-art">${SPACE_MAP_SVG}</div>`,
      caption: 'A map of Florida showing Titusville, Merritt Island, and the Kennedy Space Center. Apollo 11 launched on July 16, 1969.',
      question: 'What does the map show about Titusville?',
      options: [
        { text: 'It is near the Kennedy Space Center on Merritt Island.', correct: true },
        { text: 'It is in the mountains of north Florida.', correct: false },
        { text: 'It is in a desert far from the ocean.', correct: false }
      ],
      insight: 'Titusville is on Florida’s east coast, next to Merritt Island and the Kennedy Space Center. The space center is near the Indian River and the Atlantic Ocean. Rockets can launch east over the ocean.',
      speakText: 'Source 3. A map of Florida and the Kennedy Space Center. A map of Florida showing Titusville, Merritt Island, and the Kennedy Space Center. Apollo 11 launched on July 16, 1969. What does the map show about Titusville?'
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
        <p class="job-meta">Titusville, Florida • 1969</p>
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
        <div class="title-art">${ROCKET_SVG}</div>
        <div class="title-copy">
          <p class="kicker">A time-travel history game</p>
          <h1>The Chronical Post Office</h1>
          <p class="lede">Read a letter from the past. Investigate three sources. Help Nia write to her cousin — then put the letter in a museum case.</p>
        </div>
        <div class="job-card">
          <div class="job-card-top"><span>Job 2</span><span>Florida, 1969</span></div>
          <h2>The Launch Day Letter</h2>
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
            <h2>The letter from 1969</h2>
            <p>Pip found a letter stuck in the time sorter. It is from Nia, a girl in Titusville, Florida, in 1969. She watched a giant rocket launch and wants to write to her cousin, but she is not sure what to say.</p>
            <p>Your job: read the letter, investigate three sources, and help Nia write a short letter to Eli. Then add the letter to the museum.</p>
            <ul class="briefing-checklist">
              <li><span>Read Nia’s letter.</span></li>
              <li><span>Investigate a letter, a drawing, and a map.</span></li>
              <li><span>Write a short letter and a museum label.</span></li>
            </ul>
            <p class="small muted"><strong>Historian’s note:</strong> Nia is a fictional character. The letter is a story, and the drawing and map are based on real kinds of sources from the era. Apollo 11 launched on July 16, 1969.</p>
            <button class="button button-primary button-large" type="button" data-action="open-letter">Read Nia’s letter</button>
          </div>
          <aside class="pip-card">
            ${PIP_SVG}
            <p class="pip-name">Pip</p>
            <p class="pip-line">“I am a clockwork pocket watch and the Chronical Post Office’s courier coach. Today’s job is a launch. You can do it.”</p>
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
            <p class="letter-meta">Titusville, Florida • 1969</p>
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
          ? `<button class="button button-primary button-large" type="button" data-action="go-write" style="margin-top:1rem;">Write Nia’s letter</button>`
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
              <li><span class="fact-num">1</span><span><strong>Nia wants to write to her cousin.</strong> She lives in Titusville; Eli lives in Ohio.</span></li>
              <li><span class="fact-num">2</span><span><strong>A giant rocket lifted off.</strong> The Saturn V was about 363 feet tall and headed to the moon.</span></li>
              <li><span class="fact-num">3</span><span><strong>Titusville is near the Kennedy Space Center.</strong> The space center is on Merritt Island, beside the Indian River.</span></li>
            </ul>
            <div class="word-bank" aria-label="Word bank">
              <span>rocket</span><span>launch</span><span>moon</span><span>Titusville</span><span>Kennedy Space Center</span><span>sky</span><span>cheered</span><span>cousin</span>
            </div>
            <button class="text-link" type="button" data-action="toggle-hint" aria-expanded="${state.hintOpen ? 'true' : 'false'}">Need a hint?</button>
            <div id="write-hint" class="hint-box" ${state.hintOpen ? '' : 'hidden'}>
              Try starting with “Dear Eli,” then tell him what is happening in Titusville. Include one fact you learned, such as the rocket, the launch, or the moon. End with a closing like “Your friend, Nia.”
            </div>
          </aside>
          <div class="panel write-paper">
            <h2>Help Nia write to Eli</h2>
            <p>Write a short letter. A good letter tells Eli what is happening in Titusville and uses one fact from your sources.</p>
            <label for="letter">Your letter</label>
            <textarea id="letter" name="letter" rows="9" placeholder="Dear Eli,&#10;&#10;You will not believe what is happening in Titusville.&#10;&#10;Your friend,&#10;Nia">${escapeHtml(state.letter)}</textarea>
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
          <p class="lede">Nia folds her letter, a postal plane flies toward Ohio, and Eli reads it there. The Post Office can add the letter to the museum.</p>
          <div class="deliver-scene" aria-hidden="true">
            <div class="deliver-track">
              <div class="deliver-train">${MINI_PLANE_SVG}</div>
              <div class="deliver-letter">Dear Eli,</div>
            </div>
          </div>
          <p>Once Eli reads it, the letter becomes an artifact. You will write a museum label for it.</p>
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
              <p class="artifact-meta">Letter from Nia • 1969</p>
              <div class="artifact-letter">${letterHtml()}</div>
            </div>
          </div>
          <div class="panel museum-label">
            <h2>Write a museum label</h2>
            <p>A museum label helps visitors understand what the artifact is and why it matters. Write one or two sentences.</p>
            <label for="label">Your label</label>
            <textarea id="label" rows="5" placeholder="This letter tells us how children watched the Apollo 11 launch in 1969. It shows that space travel was a big event that brought families together.">${escapeHtml(state.label)}</textarea>
            <div class="word-bank" aria-label="Word bank">
              <span>letter</span><span>shows</span><span>tells us</span><span>rocket</span><span>moon</span><span>launch</span><span>space</span><span>Titusville</span>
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
            <h2>The Launch Day Letter is ready</h2>
            <p class="lede">Nia’s letter is in the museum case, with a label written by you. The Post Office has a new story about Florida’s space age.</p>
          </div>
          <div class="completion-seal" aria-hidden="true"><span>Exhibit<br>sealed</span></div>
          <div class="badge-row" aria-label="Skills practiced">
            <span class="badge">Primary source</span>
            <span class="badge badge-teal">Map + drawing</span>
            <span class="badge badge-coral">My letter</span>
            <span class="badge badge-purple">Museum label</span>
          </div>
          <div class="museum-case" style="margin-bottom:1.25rem;">
            <div class="museum-glass"></div>
            <div class="artifact">
              <span class="artifact-stamp">Artifact 01</span>
              <p class="artifact-meta">Letter from Nia • 1969</p>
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
            <li>A <strong>drawing</strong> and a <strong>map</strong> are sources that help us picture places and events. Good sources can be combined to build a clearer picture.</li>
            <li>The <strong>Saturn V rocket</strong> launched the Apollo 11 mission toward the moon in 1969. It was about 363 feet tall.</li>
            <li>Writers use <strong>letters</strong> to share news, ask for help, and stay in touch with people they care about.</li>
          </ul>
          <details class="teacher-details">
            <summary>Teacher notes and standards</summary>
            <ul>
              <li><strong>Social studies (Florida B.E.S.T.):</strong> SS.3.A.1.1, SS.4.A.1.1, and SS.5.A.1.1 ask students to analyze primary and secondary sources. This job also supports geography, space history, and Florida history.</li>
              <li><strong>ELA (Florida B.E.S.T.):</strong> reading informational text for key details and text-dependent questions; citing evidence; and writing a short friendly/informative letter. This job is written at grade 4 complexity, with supports for grade 3 and extension opportunities for grade 5.</li>
              <li><strong>Sensitive content:</strong> The job uses a fictional child at a space launch. It does not portray traumatic events. If you extend the game, review additional historical content with educators and use age-appropriate, multi-perspective framing.</li>
              <li><strong>Extension:</strong> Ask students to compare Nia’s letter with a launch drawing or a map, write a second letter from a different point of view (such as a mission control worker), or add another artifact to the exhibit.</li>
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

    if (!lower.includes('dear eli')) {
      problems.push('Start with “Dear Eli,” so Nia’s cousin knows who the letter is for.');
    }

    const factPatterns = ['rocket', 'launch', 'moon', 'titusville', 'kennedy space center', 'space', 'merritt island', 'indian river', 'saturn v'];
    if (!factPatterns.some((word) => lower.includes(word))) {
      problems.push('Add one fact from the sources: the rocket, the launch, the moon, Titusville, or the Kennedy Space Center.');
    }

    const hasClosing = lower.includes('your friend') || lower.includes('yours truly') || lower.includes('sincerely') || /\bnia\s*$/.test(lower);
    if (!hasClosing) {
      problems.push('Add a closing, such as “Your friend, Nia.”');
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
    if (!/letter|artifact|shows|tells|source|rocket|moon|launch|space|titusville|kennedy|merritt/.test(lower)) {
      return { ok: false, problems: ['Add a sentence about what the letter is or what it shows — for example, “This letter tells us how children watched the Apollo 11 launch in 1969.”'] };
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
