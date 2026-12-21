document.addEventListener('DOMContentLoaded', () => {
  const dialog = document.getElementById('platformer-dialog');
  const canvas = document.getElementById('platformer-canvas');
  const context = canvas?.getContext('2d');
  const gameBoard = document.querySelector('.platformer-board');
  const overlay = document.getElementById('platformer-overlay');
  const dialogue = document.getElementById('platformer-dialogue');
  const dialogueLabel = document.getElementById('platformer-dialogue-label');
  const dialogueText = document.getElementById('platformer-dialogue-text');
  const dialogueProgress = document.getElementById('platformer-dialogue-progress');
  const dialogueAdvance = document.getElementById('platformer-dialogue-advance');
  const touchControlsPanel = document.querySelector('.platformer-touch-controls');
  const result = document.getElementById('platformer-result');
  const status = document.getElementById('platformer-status');
  const hudStatus = document.getElementById('platformer-hud-status');
  const distance = document.getElementById('platformer-distance');
  const deathCounter = document.getElementById('platformer-deaths');
  const restartButton = document.getElementById('platformer-restart');
  const continueButton = document.getElementById('platformer-continue');
  const musicToggle = document.getElementById('platformer-music-toggle');
  const musicStatus = document.getElementById('platformer-music-status');

  if (!dialog || !canvas || !context || !gameBoard || !overlay || !dialogue || !dialogueLabel ||
      !dialogueText || !dialogueProgress || !dialogueAdvance || !touchControlsPanel ||
      !result || !status || !hudStatus || !distance || !deathCounter || !restartButton || !continueButton ||
      !musicToggle || !musicStatus) {
    return;
  }

  const gameCopy = {
    it: {
      story: {
        intro: [
          'M: Oh che bella giornata tra le montagne...',
          'M: Il sole splende e c\'è proprio una bella arietta rinfrescante.',
          'M: Penso che potrei proprio andare a lavoro a piedi... cosa mai potrebbe succedere...'
        ],
        outro: [
          'M: Irene?!!! Che ci fai tu qui??',
          'I: Beh ormai sono tornata da Firenze, e ho pensato di farti una sorpresa!',
          'M: Ah giusto, non mi sono ancora abituato all\'idea che tu sia tornata... Ti va di fare una passeggiata insieme?',
          'I: Ma certo... :)'
        ],
        secondOutro: [
          'M: Aspetta... ',
          'I: ...',
          'M: ... mi vuoi sposare?',
          'M: ...',
          'I: Ahaha, ma sciocchino, me lo hai già chiesto...',
          'M: Ah giusto, non mi sono abituato neanche a questo! ;)'
        ]
      },
      deathMessages: [
        'No aspetta, non si va di qua...',
        'Mhhh... non è andata così...',
        'Proprio non hai voglia di mandarmi a lavorare oggi, eh?!',
        'Vedo che ci hai preso gusto...',
        'Ok stopp!!!',
        'Lo hai voluto tu...'
      ],
      musicUnsupported: 'La musica non è supportata da questo browser.',
      musicResume: 'Tocca il pulsante Musica per riattivare l’audio.',
      musicTap: 'Tocca il pulsante Musica per attivare l’audio.',
      musicActive: 'Musica 8-bit attiva.',
      musicStartError: 'Impossibile avviare la musica. Riprova con il pulsante.',
      musicPauseError: 'Impossibile mettere in pausa la musica.',
      musicOn: '♫ Musica: attiva',
      musicOff: '♫ Musica: spenta',
      musicDisabled: 'Musica disattivata.',
      map: 'MAPPA',
      fallCounter: count => `CADUTE ${count}`,
      introLabel: 'PRIMO LIVELLO',
      outroLabel: 'ALLA FINE DELLA GIORNATA',
      secondOutroLabel: 'PIÙ LONTANO, INSIEME',
      introProgress: 'inizio',
      outroProgress: 'conclusione',
      secondOutroProgress: 'secondo finale',
      advance: 'Premi un tasto',
      startGame: 'Inizia gioco',
      continueWalk: 'Continua la passeggiata',
      finishStory: 'Completa storia',
      foundIrene: 'Hai trovato Irene',
      middleOfStory: 'Quando sei nel mezzo di una bella storia...',
      controlsHint: 'Muoviti con A/D o le frecce direzionali; salta con W, ↑, o Spazio.',
      storyEnding: '... che ormai è giunta al termine...',
      newBeginning: '... è tempo di cominciare di nuove e più belle!',
      timeMachineEnding: 'Finale 3 - VIAGGIO NEL TEMPO!',
      storyContinues: 'E la storia continua altrove...',
      aloneEnding: 'Finale 2 - Marco sei solo',
      leftIrene: 'Hai lasciato Irene indietro.',
      noMoreHoles: 'Niente più buche, ora non hai scuse!',
      retry: 'Di nuovo in pista. Ritenta!',
      retryButton: 'Riprova',
      filledCraterStatus: count => `Scivolo ${count}. I crateri sono riempiti ora.`,
      retryStatus: count => `Scivolo ${count}. Premi un tasto per riprovare.`,
      timeMachineActivating: 'Il TARDIS si sta attivando...',
      timeTravel: 'VIAGGIO NEL TEMPO'
    },
    en: {
      story: {
        intro: [
          'M: What a beautiful day in the mountains...',
          'M: The sun is shining, and there is such a lovely, refreshing breeze.',
          'M: I think I might walk to work... what could possibly happen...'
        ],
        outro: [
          'M: Irene?!!! What are you doing here??',
          'I: Well, I am back from Florence, and I wanted to surprise you!',
          'M: Oh right, I still haven’t got used to you being back... Would you like to go for a walk together?',
          'I: Of course... :)'
        ],
        secondOutro: [
          'M: Wait...',
          'I: ...',
          'M: ... will you marry me?',
          'M: ...',
          'I: Haha, silly, you already asked me...',
          'M: Oh right, I haven’t got used to that either! ;)'
        ]
      },
      deathMessages: [
        'Wait, not this way...',
        'Hmm... that is not how it happened...',
        'You really don’t want me to go to work today, do you?!',
        'Looks like you’re getting the hang of falling...',
        'Okay, stop!!!',
        'You asked for it...'
      ],
      musicUnsupported: 'Music is not supported by this browser.',
      musicResume: 'Tap the Music button to resume audio.',
      musicTap: 'Tap the Music button to enable audio.',
      musicActive: '8-bit music is on.',
      musicStartError: 'Could not start the music. Try the button again.',
      musicPauseError: 'Could not pause the music.',
      musicOn: '♫ Music: on',
      musicOff: '♫ Music: off',
      musicDisabled: 'Music is off.',
      map: 'MAP',
      fallCounter: count => `FALLS ${count}`,
      introLabel: 'FIRST LEVEL',
      outroLabel: 'AT THE END OF THE DAY',
      secondOutroLabel: 'FURTHER, TOGETHER',
      introProgress: 'intro',
      outroProgress: 'ending',
      secondOutroProgress: 'second ending',
      advance: 'Press any key',
      startGame: 'Start game',
      continueWalk: 'Continue the walk',
      finishStory: 'Finish the story',
      foundIrene: 'You found Irene',
      middleOfStory: 'When you are in the middle of a beautiful story...',
      controlsHint: 'Move with A/D or the arrow keys; jump with W, ↑, or Space.',
      storyEnding: '... which has now come to an end...',
      newBeginning: '... it is time to begin something new and even more beautiful!',
      timeMachineEnding: 'Ending 3 - TIME TRAVEL!',
      storyContinues: 'And the story continues elsewhere...',
      aloneEnding: 'Ending 2 - Marco is alone',
      leftIrene: 'You left Irene behind.',
      noMoreHoles: 'No more craters. Now you have no excuses!',
      retry: 'Back on your feet. Try again!',
      retryButton: 'Try again',
      filledCraterStatus: count => `Fall ${count}. The craters are filled in now.`,
      retryStatus: count => `Fall ${count}. Press a key to try again.`,
      timeMachineActivating: 'The TARDIS is powering up...',
      timeTravel: 'TIME TRAVEL'
    }
  };
  let language = document.documentElement.lang === 'en' ? 'en' : 'it';

  function gameText(key, ...args) {
    const value = gameCopy[language][key];
    return typeof value === 'function' ? value(...args) : value;
  }
  const viewWidth = canvas.width;
  const viewHeight = canvas.height;
  const worldWidth = 1450;
  const playerSize = { width: 12, height: 18 };
  const timeMachineX = 265;
  const platforms = [
    { x: 0, y: 210, width: 155, height: 30 },
    { x: 260, y: 210, width: 155, height: 30 },
    { x: 530, y: 210, width: 155, height: 30 },
    { x: 950, y: 210, width: 500, height: 30 },
    { x: 180, y: 166, width: 48, height: 8 },
    { x: 450, y: 162, width: 50, height: 8 },
    { x: 700, y: 174, width: 52, height: 8 },
    { x: 795, y: 148, width: 52, height: 8 },
    { x: 1015, y: 174, width: 55, height: 8 }
  ];
  const startingPlatformCount = platforms.length;
  const rocks = [
    { x: 333, y: 198, width: 15, height: 12 },
    { x: 567, y: 198, width: 16, height: 12 },
    { x: 912, y: 198, width: 17, height: 12 },
    { x: 1068, y: 198, width: 15, height: 12 }
  ];
  const girl = { x: 1166, y: 192, width: 12, height: 18, facing: -1 };
  const farMountains = [
    [-90, 163], [-25, 129], [30, 150], [96, 91], [155, 145], [222, 107],
    [288, 150], [352, 98], [421, 146], [489, 80], [552, 139], [622, 103],
    [688, 149], [755, 89], [821, 144], [889, 104], [955, 150], [1025, 82],
    [1092, 141], [1160, 97], [1235, 154], [1300, 106]
  ];
  const nearHills = [
    [-80, 179], [0, 154], [72, 171], [150, 137], [230, 173], [312, 151],
    [390, 173], [468, 136], [550, 171], [630, 147], [710, 173], [792, 137],
    [874, 170], [952, 146], [1030, 172], [1110, 139], [1190, 170], [1280, 150]
  ];
  const trees = [
    { x: 205, height: 36 },
    { x: 465, height: 40 },
    { x: 742, height: 34 },
    { x: 1084, height: 38 },
    { x: 1200, height: 35 },
    { x: 1390, height: 42 }
  ];
  const road = [
    [0, 186], [180, 186], [180, 180], [420, 180], [420, 187], [660, 187],
    [660, 181], [920, 181], [920, 188], [1180, 188], [1180, 182], [1450, 182]
  ];
  const cars = [
    { x: 90, speed: 20, color: '#b95e4e' },
    { x: 475, speed: 27, color: '#497f9d' },
    { x: 870, speed: 23, color: '#d2a33e' },
    { x: 1260, speed: 30, color: '#648000' }
  ];
  const houses = [
    { x: 28, width: 32, height: 25, wall: '#f1d59a', roof: '#bd6352', door: '#815248' },
    { x: 90, width: 27, height: 22, wall: '#e8d4a3', roof: '#80594c', door: '#69483e' },
    { x: 143, width: 34, height: 25, wall: '#f2e3bf', roof: '#9b5b4c', door: '#704b3e' },
    { x: 260, width: 39, height: 30, wall: '#f4e4b7', roof: '#b95e4e', door: '#765344' },
    { x: 320, width: 31, height: 24, wall: '#e8d4a3', roof: '#80594c', door: '#69483e' },
    { x: 365, width: 36, height: 27, wall: '#f0d7a1', roof: '#a65b48', door: '#684c3d' },
    { x: 500, width: 34, height: 24, wall: '#e9c98d', roof: '#9e5948', door: '#684c3d' },
    { x: 558, width: 30, height: 23, wall: '#f3e5bf', roof: '#b96753', door: '#795440' },
    { x: 614, width: 37, height: 28, wall: '#ead7a6', roof: '#775047', door: '#60463d' },
    { x: 658, width: 32, height: 24, wall: '#f1dfb6', roof: '#b95e4e', door: '#765344' },
    { x: 710, width: 35, height: 26, wall: '#ead5a2', roof: '#80594c', door: '#69483e' },
    { x: 790, width: 42, height: 31, wall: '#f5e6bf', roof: '#c86e54', door: '#795440' },
    { x: 850, width: 30, height: 23, wall: '#ebd6a5', roof: '#835347', door: '#60463d' },
    { x: 916, width: 38, height: 28, wall: '#f4dfaa', roof: '#a95348', door: '#684c3d' },
    { x: 985, width: 32, height: 24, wall: '#f3e5bf', roof: '#b96753', door: '#795440' },
    { x: 1040, width: 36, height: 26, wall: '#efdaa8', roof: '#a95348', door: '#684c3d' },
    { x: 1100, width: 30, height: 22, wall: '#e9d8ae', roof: '#80594c', door: '#69483e' },
    { x: 1150, width: 34, height: 25, wall: '#f2e3bf', roof: '#9b5b4c', door: '#704b3e' },
    { x: 1265, width: 33, height: 24, wall: '#ead5a2', roof: '#80594c', door: '#69483e' },
    { x: 1320, width: 38, height: 29, wall: '#f4e4b7', roof: '#b95e4e', door: '#765344' },
    { x: 1215, width: 40, height: 30, wall: '#f1dfb6', roof: '#b95e4e', door: '#765344' }
  ];
  const cows = [
    { x: 135, y: 181 },
    { x: 382, y: 174 },
    { x: 754, y: 179 },
    { x: 975, y: 173 },
    { x: 1260, y: 178 }
  ];
  const deer = { x: 643, y: 168 };
  const keys = new Set();
  const touchControls = new Set();
  const player = { x: 24, y: 192, vx: 0, vy: 0, grounded: false, facing: 1 };
  let cameraX = 0;
  let phase = 'intro';
  let storyIndex = 0;
  let deathCount = 0;
  let reachedMapThree = false;
  let timeMachineRevealTime = null;
  let timeMachineEndingStartTime = null;
  let timeMachineEndingStartX = 0;
  let timeMachineEndingStartY = 0;
  let timeMachineEndingProgress = 0;
  let sunsetProgress = 0;
  let sunsetStartTime = null;
  let sunsetStartPlayerX = 0;
  let sunsetStartGirlX = 0;
  let exitStartTime = null;
  let exitStartPlayerX = 0;
  let exitStartGirlX = 0;
  let running = false;
  let jumpRequested = false;
  let lastFrameTime = 0;
  let animationFrame = 0;
  let audioContext = null;
  let musicEnabled = true;
  let musicPlaying = false;
  let musicTimer = null;
  let musicNoteIndex = 0;
  let musicGeneration = 0;
  let completedEnding = null;
  const musicNotes = [
    659.25, 0, 783.99, 0, 987.77, 783.99, 659.25, 523.25,
    587.33, 0, 698.46, 0, 880, 698.46, 587.33, 493.88,
    523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880, 698.46,
    659.25, 783.99, 987.77, 783.99, 1046.5, 987.77, 783.99, 659.25
  ];

  function playMusicStep() {
    if (!audioContext || audioContext.state !== 'running' || !musicEnabled || !musicPlaying || !dialog.open) return;

    const now = audioContext.currentTime;
    const frequency = musicNotes[musicNoteIndex];
    if (frequency > 0) {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = 'square';
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.32, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(now);
      oscillator.stop(now + 0.15);
    }

    if (musicNoteIndex % 4 === 0) {
      const bass = audioContext.createOscillator();
      const bassGain = audioContext.createGain();
      bass.type = 'triangle';
      bass.frequency.value = [130.81, 146.83, 164.81, 146.83][Math.floor(musicNoteIndex / 8) % 4];
      bassGain.gain.setValueAtTime(0.0001, now);
      bassGain.gain.exponentialRampToValueAtTime(0.12, now + 0.01);
      bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      bass.connect(bassGain);
      bassGain.connect(audioContext.destination);
      bass.start(now);
      bass.stop(now + 0.17);
    }

    musicNoteIndex = (musicNoteIndex + 1) % musicNotes.length;
    musicTimer = window.setTimeout(() => {
      musicTimer = null;
      playMusicStep();
    }, 170);
  }

  async function startMusic() {
    if (!musicEnabled) return;

    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) {
      musicToggle.disabled = true;
      musicStatus.textContent = gameText('musicUnsupported');
      return;
    }

    const generation = musicGeneration;
    try {
      audioContext ||= new AudioContext();
      audioContext.onstatechange = () => {
        if (audioContext?.state !== 'running' && dialog.open && musicEnabled && phase !== 'complete') {
          musicPlaying = false;
          window.clearTimeout(musicTimer);
          musicTimer = null;
          musicStatus.textContent = gameText('musicResume');
        }
      };
      await audioContext.resume();
      if (generation !== musicGeneration || !dialog.open || !musicEnabled || musicTimer !== null) return;
      if (audioContext.state !== 'running') {
        musicPlaying = false;
        musicStatus.textContent = gameText('musicTap');
        return;
      }
      musicPlaying = true;
      musicStatus.textContent = gameText('musicActive');
      playMusicStep();
    } catch (error) {
      musicStatus.textContent = gameText('musicStartError');
      console.error('Unable to start platformer music:', error);
    }
  }

  function stopMusic() {
    musicGeneration += 1;
    musicPlaying = false;
    window.clearTimeout(musicTimer);
    musicTimer = null;

    if (audioContext?.state === 'running') {
      audioContext.suspend().catch(error => {
        musicStatus.textContent = gameText('musicPauseError');
        console.error('Unable to pause platformer music:', error);
      });
    }
  }

  function setMusicEnabled(enabled) {
    musicEnabled = enabled;
    musicToggle.setAttribute('aria-pressed', String(enabled));
    musicToggle.textContent = enabled ? gameText('musicOn') : gameText('musicOff');
    if (enabled && dialog.open) {
      startMusic();
    } else {
      stopMusic();
      musicStatus.textContent = enabled ? '' : gameText('musicDisabled');
    }
  }

  function lerpColor(start, end, amount) {
    const channel = index => {
      const startValue = Number.parseInt(start.slice(index, index + 2), 16);
      const endValue = Number.parseInt(end.slice(index, index + 2), 16);
      return Math.round(startValue + (endValue - startValue) * amount)
        .toString(16)
        .padStart(2, '0');
    };
    return `#${channel(1)}${channel(3)}${channel(5)}`;
  }

  function intersects(a, b) {
    return a.x < b.x + b.width && a.x + a.width > b.x &&
      a.y < b.y + b.height && a.y + a.height > b.y;
  }

  function isDialoguePhase() {
    return phase === 'intro' || phase === 'outro' || phase === 'secondOutro' || phase === 'fall';
  }

  function updateTouchControls() {
    touchControlsPanel.hidden = false;
    const disabled = phase !== 'playing';
    touchControlsPanel.querySelectorAll('[data-platformer-control]').forEach(button => {
      button.setAttribute('aria-disabled', String(disabled));
      button.classList.toggle('is-disabled', disabled);
    });
  }

  function reset() {
    platforms.splice(startingPlatformCount);
    player.x = 24;
    player.y = 192;
    player.vx = 0;
    player.vy = 0;
    player.grounded = false;
    player.facing = 1;
    girl.x = 1166;
    girl.y = 192;
    girl.facing = -1;
    cameraX = 0;
    phase = 'intro';
    storyIndex = 0;
    deathCount = 0;
    completedEnding = null;
    reachedMapThree = false;
    timeMachineRevealTime = null;
    timeMachineEndingStartTime = null;
    timeMachineEndingProgress = 0;
    sunsetProgress = 0;
    sunsetStartTime = null;
    exitStartTime = null;
    keys.clear();
    touchControls.clear();
    jumpRequested = false;
    overlay.hidden = true;
    updateTouchControls();
    showStoryLine('intro');
    hudStatus.textContent = '';
    distance.textContent = `${gameText('map')} 01`;
    deathCounter.textContent = gameText('fallCounter', 0);
    status.textContent = '!';
    draw();
  }

  function finishLevel() {
    player.vx = 0;
    player.vy = 0;
    player.grounded = true;
    player.x = girl.x - playerSize.width - 6;
    phase = 'outro';
    storyIndex = 0;
    overlay.hidden = true;
    updateTouchControls();
    showStoryLine('outro');
    hudStatus.textContent = gameText('foundIrene');
    status.textContent = gameText('middleOfStory');
    draw();
  }

  function showStoryLine(section) {
    const lines = gameCopy[language].story[section];
    dialogue.hidden = false;
    dialogueLabel.textContent = section === 'intro'
      ? gameText('introLabel')
      : section === 'secondOutro' ? gameText('secondOutroLabel') : gameText('outroLabel');
    dialogueText.textContent = lines[storyIndex];
    const sectionLabel = section === 'intro'
      ? gameText('introProgress')
      : section === 'secondOutro' ? gameText('secondOutroProgress') : gameText('outroProgress');
    dialogueProgress.textContent = `${storyIndex + 1} / ${lines.length} · ${sectionLabel}`;
    dialogueAdvance.textContent = storyIndex === lines.length - 1
      ? section === 'intro' ? gameText('startGame') : section === 'secondOutro' ? gameText('continueWalk') : gameText('finishStory')
      : gameText('advance');
  }

  function advanceStory() {
    const section = phase;
    if (section === 'fall') {
      respawn();
      return;
    }
    if (section !== 'intro' && section !== 'outro' && section !== 'secondOutro') return;

    storyIndex += 1;
    if (storyIndex < gameCopy[language].story[section].length) {
      showStoryLine(section);
      return;
    }

    dialogue.hidden = true;
    if (section === 'intro') {
      phase = 'playing';
      updateTouchControls();
      status.textContent = gameText('controlsHint');
      canvas.focus({ preventScroll: true });
      lastFrameTime = 0;
      animationFrame = window.requestAnimationFrame(frame);
      return;
    }

    if (section === 'outro') {
      phase = 'sunset';
      sunsetStartTime = null;
      sunsetStartPlayerX = player.x;
      sunsetStartGirlX = girl.x;
      player.vx = 2.35;
      player.facing = 1;
      girl.facing = 1;
      status.textContent = gameText('storyEnding');
    } else {
      phase = 'sunset-final';
      exitStartTime = null;
      exitStartPlayerX = player.x;
      exitStartGirlX = girl.x;
    }
    lastFrameTime = 0;
    animationFrame = window.requestAnimationFrame(frame);
  }

  function beginSecondOutro() {
    phase = 'secondOutro';
    updateTouchControls();
    storyIndex = 0;
    player.vx = 0;
    girl.facing = 1;
    showStoryLine('secondOutro');
  }

  function finishSunset() {
    stopMusic();
    phase = 'complete';
    completedEnding = 'sunset';
    updateTouchControls();
    result.textContent = '<3 THE END <3';
    overlay.hidden = false;
    status.textContent = gameText('newBeginning');
    continueButton.focus({ preventScroll: true });
  }

  function finishTimeMachineEnding() {
    stopMusic();
    phase = 'complete';
    completedEnding = 'timeMachine';
    updateTouchControls();
    result.textContent = gameText('timeMachineEnding');
    overlay.hidden = false;
    status.textContent = gameText('storyContinues');
    continueButton.focus({ preventScroll: true });
  }

  function finishAtRightBoundary() {
    stopMusic();
    player.x = worldWidth - playerSize.width;
    player.vx = 0;
    player.vy = 0;
    phase = 'complete';
    completedEnding = 'alone';
    updateTouchControls();
    keys.clear();
    touchControls.clear();
    dialogue.hidden = true;
    touchControlsPanel.hidden = true;
    result.textContent = gameText('aloneEnding');
    overlay.hidden = false;
    status.textContent = gameText('leftIrene');
    draw();
    continueButton.focus({ preventScroll: true });
  }

  function respawn() {
    player.x = 24;
    player.y = 192;
    player.vx = 0;
    player.vy = 0;
    player.grounded = false;
    cameraX = 0;
    reachedMapThree = false;
    phase = 'playing';
    updateTouchControls();
    dialogue.hidden = true;
    keys.clear();
    touchControls.clear();
    jumpRequested = false;
    status.textContent = deathCount >= gameCopy[language].deathMessages.length
      ? gameText('noMoreHoles')
      : gameText('retry');
    lastFrameTime = 0;
    canvas.focus({ preventScroll: true });
    animationFrame = window.requestAnimationFrame(frame);
  }

  function showFallDialogue() {
    deathCount += 1;
    deathCounter.textContent = gameText('fallCounter', deathCount);
    if (deathCount === gameCopy[language].deathMessages.length) {
      platforms.push(
        { x: 155, y: 210, width: 105, height: 30 },
        { x: 415, y: 210, width: 115, height: 30 },
        { x: 685, y: 210, width: 265, height: 30 }
      );
    }
    player.vx = 0;
    player.vy = 0;
    phase = 'fall';
    updateTouchControls();
    keys.clear();
    touchControls.clear();
    jumpRequested = false;
    dialogue.hidden = false;
    renderFallDialogue(true);
  }

  function renderFallDialogue(focusAdvance = false) {
    const messageIndex = Math.min(deathCount - 1, gameCopy[language].deathMessages.length - 1);
    dialogueLabel.textContent = gameText('fallCounter', deathCount);
    dialogueText.textContent = gameCopy[language].deathMessages[messageIndex];
    dialogueProgress.textContent = gameText('fallCounter', deathCount);
    dialogueAdvance.textContent = gameText('retryButton');
    if (focusAdvance) dialogueAdvance.focus({ preventScroll: true });
    status.textContent = deathCount === gameCopy[language].deathMessages.length
      ? gameText('filledCraterStatus', deathCount)
      : gameText('retryStatus', deathCount);
  }

  function drawRoads() {
    const roadY = worldX => {
      for (let i = 1; i < road.length; i += 1) {
        const [endX, endY] = road[i];
        const [startX, startY] = road[i - 1];
        if (worldX <= endX) {
          const progress = (worldX - startX) / (endX - startX);
          return Math.round((startY + (endY - startY) * progress) / 2) * 2;
        }
      }
      return road[road.length - 1][1];
    };
    const offset = cameraX * 0.72;
    const drawRoadPath = () => {
      context.beginPath();
      context.moveTo(road[0][0] - offset, road[0][1]);
      for (let i = 1; i < road.length; i += 1) {
        context.lineTo(road[i][0] - offset, road[i][1]);
      }
    };

    drawRoadPath();
    context.lineWidth = 10;
    context.lineJoin = 'bevel';
    context.strokeStyle = '#66804c';
    context.stroke();
    drawRoadPath();
    context.lineWidth = 7;
    context.strokeStyle = '#8b8981';
    context.stroke();
    context.lineWidth = 1;
    context.strokeStyle = '#e6d9a8';
    context.fillStyle = '#e6d9a8';
    for (let x = 14; x < worldWidth; x += 34) {
      const screenX = x - offset;
      if (screenX < -5 || screenX > viewWidth + 5) continue;
      context.fillRect(screenX, roadY(x) - 0.5, 9, 1);
    }

    const elapsed = performance.now() / 1000;
    for (const car of cars) {
      const worldX = ((car.x + elapsed * car.speed) % (worldWidth + 24)) - 12;
      const x = Math.round(worldX - offset);
      if (x + 16 < 0 || x > viewWidth) continue;
      const y = roadY(worldX);
      context.fillStyle = '#342f3b';
      context.fillRect(x + 2, y - 4, 12, 5);
      context.fillStyle = car.color;
      context.fillRect(x + 1, y - 6, 12, 4);
      context.fillRect(x + 4, y - 8, 6, 3);
      context.fillStyle = '#d7eff0';
      context.fillRect(x + 5, y - 7, 4, 2);
      context.fillStyle = '#292b36';
      context.fillRect(x + 3, y - 1, 3, 2);
      context.fillRect(x + 11, y - 1, 3, 2);
    }
  }

  function drawTrees() {
    for (const tree of trees) {
      const x = Math.round(tree.x - cameraX * 0.65);
      if (x + 12 < 0 || x - 12 > viewWidth) continue;
      const base = 195;
      const top = base - tree.height;
      context.fillStyle = '#72513c';
      context.fillRect(x - 1, base - 7, 3, 7);
      context.fillStyle = '#486b43';
      context.fillRect(x - 3, top + 8, 7, 4);
      context.fillRect(x - 6, top + 12, 13, 4);
      context.fillRect(x - 9, top + 16, 19, 4);
      context.fillRect(x - 12, top + 20, 25, Math.max(3, tree.height - 20));
      context.fillStyle = '#648000';
      context.fillRect(x - 1, top + 5, 3, 8);
      context.fillRect(x - 4, top + 10, 4, 3);
      context.fillRect(x + 2, top + 14, 4, 3);
    }
  }

  function update(delta) {
    const movingLeft = keys.has('a') || keys.has('arrowleft') || touchControls.has('left');
    const movingRight = keys.has('d') || keys.has('arrowright') || touchControls.has('right');
    const step = Math.min(delta / 16.67, 2);
    const previousX = player.x;

    if (jumpRequested && player.grounded) {
      player.vy = -7.2;
      player.grounded = false;
    }
    jumpRequested = false;

    if (movingLeft !== movingRight) {
      player.vx = movingLeft ? -2.35 : 2.35;
      player.facing = movingLeft ? -1 : 1;
    } else {
      player.vx = 0;
    }

    player.x += player.vx * step;
    if (player.vx > 0 && player.x >= worldWidth - playerSize.width) {
      finishAtRightBoundary();
      return;
    }
    player.x = Math.max(0, Math.min(worldWidth - playerSize.width, player.x));
    for (const platform of platforms) {
      if (!intersects({ ...player, width: playerSize.width, height: playerSize.height }, platform)) continue;
      if (player.vx > 0) player.x = platform.x - playerSize.width;
      if (player.vx < 0) player.x = platform.x + platform.width;
    }

    const previousY = player.y;
    player.vy = Math.min(player.vy + 0.34 * step, 7);
    player.y += player.vy * step;
    player.grounded = false;
    for (const platform of platforms) {
      const playerBox = { x: player.x, y: player.y, ...playerSize };
      if (!intersects(playerBox, platform)) continue;

      if (player.vy >= 0 && previousY + playerSize.height <= platform.y + 2) {
        player.y = platform.y - playerSize.height;
        player.vy = 0;
        player.grounded = true;
      } else if (player.vy < 0 && previousY >= platform.y + platform.height - 2) {
        player.y = platform.y + platform.height;
        player.vy = 0;
      }
    }

    if (player.y > viewHeight + 20) {
      showFallDialogue();
      return;
    }

    cameraX = Math.max(0, Math.min(worldWidth - viewWidth, player.x - viewWidth * 0.38));
    if (player.x >= 860) reachedMapThree = true;
    if (reachedMapThree && movingLeft && player.x < previousX && player.x <= 120) {
      timeMachineRevealTime ??= performance.now();
    }
    const mapNumber = player.x < 400 ? 1 : player.x < 860 ? 2 : 3;
    distance.textContent = `${gameText('map')} ${String(mapNumber).padStart(2, '0')}`;
    if (timeMachineRevealTime !== null &&
        intersects({ x: player.x, y: player.y, ...playerSize }, { x: timeMachineX, y: 175, width: 22, height: 30 })) {
      timeMachineEndingStartTime = performance.now();
      timeMachineEndingStartX = player.x;
      timeMachineEndingStartY = player.y;
      phase = 'time-machine-ending';
      player.vx = 0;
      player.vy = 0;
      keys.clear();
      touchControls.clear();
      status.textContent = gameText('timeMachineActivating');
      hudStatus.textContent = gameText('timeTravel');
      return;
    }
    const goalArea = { x: girl.x - 10, y: girl.y - 8, width: girl.width + 20, height: girl.height + 16 };
    if (intersects({ x: player.x, y: player.y, ...playerSize }, goalArea)) {
      finishLevel();
    }
  }

  function drawBackground() {
    const t = sunsetProgress;
    const blend = (dayColor, eveningColor) => lerpColor(dayColor, eveningColor, t);
    const sky = context.createLinearGradient(0, 0, 0, viewHeight);
    sky.addColorStop(0, blend('#6fc6ed', '#9d8dbb'));
    sky.addColorStop(0.52, blend('#91d7db', '#f2ad8a'));
    sky.addColorStop(1, blend('#e6efb0', '#f7d39a'));
    context.fillStyle = sky;
    context.fillRect(0, 0, viewWidth, viewHeight);

    const sunX = 350 + (390 - 350) * t;
    const sunY = 35 + (100 - 35) * t;
    const sunSize = 24 + (34 - 24) * t;
    context.globalAlpha = 0.2 + t * 0.08;
    context.fillStyle = blend('#fff8be', '#ffb45f');
    context.fillRect(sunX - 10, sunY - 10, sunSize + 20, sunSize + 20);
    context.globalAlpha = 1;
    context.fillStyle = blend('#fff3a6', '#ffb35f');
    context.fillRect(sunX, sunY, sunSize, sunSize);
    context.fillStyle = blend('#fffbd0', '#ffe19a');
    context.fillRect(sunX + 5, sunY + 4, sunSize - 12, 5);

    context.fillStyle = blend('#e8f7e9', '#f5c69c');
    const cloudTime = performance.now() / 1000;
    for (const [index, [cloudX, cloudY]] of [[35, 44], [193, 63], [324, 30], [440, 62]].entries()) {
      const x = ((cloudX - cameraX * 0.08) % (viewWidth + 70) + viewWidth + 70) % (viewWidth + 70) - 35;
      const yOffset = Math.floor(cloudTime * 0.6 + index * 0.5) % 2 === 0 ? -1 : 1;
      const y = cloudY + yOffset;
      context.fillRect(x + 6, y, 20, 5);
      context.fillRect(x, y + 5, 35, 6);
      context.fillRect(x + 11, y - 4, 13, 5);
    }

    function drawMountainRange(points, color, parallax) {
      context.beginPath();
      context.moveTo(points[0][0] - cameraX * parallax, viewHeight);
      context.lineTo(points[0][0] - cameraX * parallax, points[0][1]);
      for (let i = 1; i < points.length; i += 1) {
        const [endX, endY] = points[i];
        const [startX, startY] = points[i - 1];
        const step = 8;
        let previousY = startY;
        for (let x = startX + step; x < endX; x += step) {
          const progress = (x - startX) / (endX - startX);
          const y = Math.round((startY + (endY - startY) * progress) / 4) * 4;
          const screenX = x - cameraX * parallax;
          context.lineTo(screenX, previousY);
          context.lineTo(screenX, y);
          previousY = y;
        }
        context.lineTo(endX - cameraX * parallax, previousY);
        context.lineTo(endX - cameraX * parallax, endY);
      }
      const lastPoint = points[points.length - 1];
      context.lineTo(lastPoint[0] - cameraX * parallax, viewHeight);
      context.closePath();
      context.fillStyle = color;
      context.fill();
    }

    drawMountainRange(farMountains, blend('#c5c9cc', '#aaa4ad'), 0.13);
    context.fillStyle = blend('#f5fff0', '#ffe1c1');
    for (const [x, y] of [[96, 91], [222, 107], [352, 98], [489, 80], [622, 103], [755, 89], [889, 104], [1025, 82]]) {
      const peakX = x - cameraX * 0.13;
      context.fillRect(peakX - 3, y + 5, 6, 3);
      context.fillRect(peakX - 7, y + 8, 14, 3);
      context.fillRect(peakX - 11, y + 11, 22, 3);
      context.fillRect(peakX - 15, y + 14, 30, 3);
      context.fillRect(peakX - 9, y + 17, 18, 2);
    }
    drawMountainRange(nearHills, blend('#78ad72', '#a48677'), 0.3);

    context.fillStyle = blend('#a9cf7f', '#d79564');
    context.fillRect(0, 194, viewWidth, 16);
    drawTrees();
    drawRoads();
    for (const cow of cows) {
      const x = Math.round(cow.x - cameraX * 0.48);
      if (x + 14 < 0 || x > viewWidth) continue;
      context.fillStyle = '#f4f0dc';
      context.fillRect(x + 2, cow.y + 2, 9, 5);
      context.fillRect(x, cow.y + 3, 3, 3);
      context.fillRect(x + 10, cow.y + 1, 3, 4);
      context.fillStyle = '#65564c';
      context.fillRect(x + 5, cow.y + 2, 3, 2);
      context.fillRect(x + 10, cow.y + 4, 2, 2);
      context.fillRect(x + 3, cow.y + 7, 1, 3);
      context.fillRect(x + 9, cow.y + 7, 1, 3);
      context.fillStyle = '#e8c7a2';
      context.fillRect(x + 12, cow.y + 2, 2, 2);
    }

    const deerX = Math.round(deer.x - cameraX * 0.42);
    if (deerX > -15 && deerX < viewWidth + 15) {
      context.fillStyle = '#956344';
      context.fillRect(deerX + 2, deer.y + 5, 9, 4);
      context.fillRect(deerX + 8, deer.y + 2, 4, 5);
      context.fillRect(deerX + 10, deer.y, 1, 3);
      context.fillRect(deerX + 12, deer.y - 1, 1, 4);
      context.fillRect(deerX + 3, deer.y + 9, 1, 4);
      context.fillRect(deerX + 9, deer.y + 9, 1, 4);
      context.fillStyle = '#f2d5a5';
      context.fillRect(deerX + 10, deer.y + 4, 1, 1);
    }

    for (const house of houses) {
      const x = Math.round(house.x - cameraX * 0.72);
      if (x + house.width + 10 < 0 || x - 5 > viewWidth) continue;
      const base = 205;
      const roofHeight = 6;
      context.fillStyle = house.roof;
      context.fillRect(x - 5, base - house.height - roofHeight + 4, house.width + 10, 5);
      context.fillRect(x, base - house.height - roofHeight, house.width, 5);
      context.fillRect(x + 5, base - house.height - roofHeight - 4, house.width - 10, 5);
      context.fillRect(x + 11, base - house.height - roofHeight - 8, house.width - 22, 5);
      context.fillStyle = house.wall;
      context.fillRect(x, base - house.height, house.width, house.height);
      context.fillStyle = '#f6edce';
      context.fillRect(x + 5, base - house.height + 5, 6, 6);
      context.fillRect(x + house.width - 11, base - house.height + 5, 6, 6);
      context.fillStyle = '#8ab9bf';
      context.fillRect(x + 6, base - house.height + 6, 4, 4);
      context.fillRect(x + house.width - 10, base - house.height + 6, 4, 4);
      context.fillStyle = house.door;
      context.fillRect(x + Math.floor(house.width / 2) - 4, base - 12, 8, 12);
      context.fillStyle = '#f2cb73';
      context.fillRect(x + Math.floor(house.width / 2) + 1, base - 7, 1, 1);
      context.fillStyle = house.roof;
      context.fillRect(x + house.width - 9, base - house.height - roofHeight - 5, 4, 9);
    }

    if (timeMachineRevealTime !== null) {
      const opacity = Math.min((performance.now() - timeMachineRevealTime) / 1800, 1);
      context.save();
      context.globalAlpha = opacity * (1 - timeMachineEndingProgress);
      drawTimeMachineBooth(timeMachineX - Math.round(cameraX));
      context.restore();
    }

  }

  function drawTimeMachineBooth(x) {
    const y = 175;
    context.fillStyle = '#17334d';
    context.fillRect(x - 2, y + 3, 26, 27);
    context.fillStyle = '#245b83';
    context.fillRect(x, y, 22, 30);
    context.fillStyle = '#6ab8d5';
    context.fillRect(x + 2, y + 2, 18, 2);
    context.fillRect(x + 2, y + 5, 18, 1);
    context.fillStyle = '#c9eff2';
    context.fillRect(x + 5, y + 9, 5, 6);
    context.fillRect(x + 12, y + 9, 5, 6);
    context.fillStyle = '#347da4';
    context.fillRect(x + 6, y + 10, 3, 4);
    context.fillRect(x + 13, y + 10, 3, 4);
    context.fillStyle = '#112a42';
    context.fillRect(x + 8, y + 19, 7, 11);
    context.fillStyle = '#eccb74';
    context.fillRect(x + 14, y + 23, 1, 2);
    context.fillStyle = '#d9f4f3';
    context.fillRect(x + 9, y - 3, 4, 3);
    context.fillStyle = '#94d8dd';
    context.fillRect(x + 7, y - 4, 8, 1);
  }

  function drawPlatform(platform) {
    const x = Math.round(platform.x - cameraX);
    if (x + platform.width < 0 || x > viewWidth) return;
    context.fillStyle = '#382c49';
    context.fillRect(x, platform.y, platform.width, platform.height);
    context.fillStyle = '#b7e06e';
    context.fillRect(x, platform.y, platform.width, 4);
    context.fillStyle = '#76546f';
    for (let tile = 8; tile < platform.width; tile += 16) {
      context.fillRect(x + tile, platform.y + 7, 1, Math.max(0, platform.height - 8));
    }
    context.fillStyle = '#a9799a';
    context.fillRect(x, platform.y + 4, platform.width, 1);
    if (platform.height > 8) {
      for (let tile = 0; tile < platform.width; tile += 16) {
        context.fillRect(x + tile + 4, platform.y + 14, 5, 1);
      }
    }
  }

  function drawRocks() {
    for (const rock of rocks) {
      const x = Math.round(rock.x - cameraX);
      if (x + rock.width < 0 || x > viewWidth) continue;
      context.fillStyle = '#756e68';
      context.fillRect(x + 2, rock.y + 4, rock.width - 4, rock.height - 4);
      context.fillRect(x + 5, rock.y + 1, rock.width - 10, 4);
      context.fillStyle = '#a49a88';
      context.fillRect(x + 5, rock.y + 3, 4, 2);
      context.fillRect(x + 2, rock.y + 6, 2, 2);
      context.fillStyle = '#4d5148';
      context.fillRect(x + rock.width - 5, rock.y + 7, 3, 2);
    }
  }

  function drawSurpriseEgg() {
    const x = Math.round(1037 - cameraX);
    const y = 158;
    if (x + 12 < 0 || x > viewWidth) return;
    context.fillStyle = '#6f1524';
    context.fillRect(x + 4, y, 4, 2);
    context.fillRect(x + 2, y + 2, 8, 3);
    context.fillRect(x + 1, y + 5, 10, 4);
    context.fillRect(x + 2, y + 9, 8, 3);
    context.fillRect(x + 4, y + 12, 4, 2);
    context.fillStyle = '#ffffff';
    context.fillRect(x + 4, y + 2, 4, 2);
    context.fillRect(x + 3, y + 4, 6, 3);
    context.fillRect(x + 2, y + 7, 8, 1);
    context.fillStyle = '#c51630';
    context.fillRect(x + 2, y + 8, 8, 3);
    context.fillRect(x + 3, y + 11, 6, 2);
    context.fillRect(x + 5, y + 13, 2, 1);
  }

  function drawPlayer() {
    const x = Math.round(player.x - cameraX);
    const stepping = player.grounded && Math.abs(player.vx) > 0.2;
    const step = stepping && Math.floor(performance.now() / 120) % 2;
    const y = Math.round(player.y) - (step ? 3 : 0);
    const legLeft = step ? 0 : 1;
    const legRight = step ? 2 : 1;

    context.save();
    if (player.facing < 0) {
      context.translate(x + playerSize.width, 0);
      context.scale(-1, 1);
    } else {
      context.translate(x, 0);
    }
    context.fillStyle = '#171422';
    context.fillRect(2, y + 1, 8, 4);
    context.fillRect(1, y + 4, 3, 4);
    context.fillStyle = '#d9a77f';
    context.fillRect(3, y + 4, 7, 5);
    context.fillStyle = '#332439';
    context.fillRect(4, y + 5, 1, 1);
    context.fillRect(8, y + 5, 1, 1);
    context.fillStyle = '#800020';
    context.fillRect(2, y + 9, 9, 5);
    context.fillStyle = '#e0f0d0';
    context.fillRect(5, y + 10, 2, 2);
    context.fillStyle = '#648000';
    context.fillRect(3, y + 14, 7, 3);
    context.fillStyle = '#342a30';
    context.fillRect(2 + legLeft, y + 17, 4, 1);
    context.fillRect(6 + legRight, y + 17, 4, 1);
    context.restore();
  }

  function drawGirl() {
    const x = Math.round(girl.x - cameraX);
    const y = Math.round(girl.y);
    const step = phase === 'sunset' && Math.floor(performance.now() / 120) % 2;
    const legLeft = step ? 0 : 1;
    const legRight = step ? 2 : 1;

    context.save();
    if (girl.facing < 0) {
      context.translate(x + girl.width, 0);
      context.scale(-1, 1);
    } else {
      context.translate(x, 0);
    }
    context.fillStyle = '#49344b';
    context.fillRect(2, y + 1, 8, 6);
    context.fillRect(1, y + 4, 2, 8);
    context.fillRect(9, y + 5, 2, 8);
    context.fillStyle = '#f0bf9d';
    context.fillRect(3, y + 4, 6, 5);
    context.fillStyle = '#322839';
    context.fillRect(4, y + 5, 1, 1);
    context.fillRect(8, y + 5, 1, 1);
    context.fillStyle = '#f3bd9e';
    context.fillRect(2, y + 9, 2, 3);
    context.fillRect(9, y + 9, 2, 3);
    context.fillStyle = '#d65374';
    context.fillRect(3, y + 9, 7, 5);
    context.fillRect(2, y + 13, 9, 2);
    context.fillStyle = '#f0bf9d';
    context.fillRect(4 + legLeft, y + 15, 2, 2);
    context.fillRect(7 + legRight, y + 15, 2, 2);
    context.fillStyle = '#49344b';
    context.fillRect(3 + legLeft, y + 17, 3, 1);
    context.fillRect(7 + legRight, y + 17, 3, 1);
    context.fillStyle = '#ffd36e';
    context.fillRect(2, y + 2, 2, 2);
    context.restore();
  }

  function draw() {
    drawBackground();
    for (const platform of platforms) drawPlatform(platform);
    drawRocks();
    drawSurpriseEgg();
    drawGirl();
    context.save();
    context.globalAlpha = 1 - timeMachineEndingProgress;
    drawPlayer();
    context.restore();
  }

  function frame(timestamp) {
    if (!running || !dialog.open) return;
    const delta = lastFrameTime ? timestamp - lastFrameTime : 16.67;
    lastFrameTime = timestamp;
    if (phase === 'playing') update(delta);
    if (phase === 'sunset') {
      sunsetStartTime ??= timestamp;
      sunsetProgress = Math.min((timestamp - sunsetStartTime) / 3200, 1);
      const walkDistance = 240 * sunsetProgress;
      player.x = sunsetStartPlayerX + walkDistance;
      girl.x = sunsetStartGirlX + walkDistance;
    }
    if (phase === 'sunset-final') {
      exitStartTime ??= timestamp;
      const exitProgress = Math.min((timestamp - exitStartTime) / 1500, 1);
      const walkDistance = 100 * exitProgress;
      player.x = exitStartPlayerX + walkDistance;
      girl.x = exitStartGirlX + walkDistance;
      if (exitProgress === 1) finishSunset();
    }
    if (phase === 'time-machine-ending') {
      const progress = Math.min((timestamp - timeMachineEndingStartTime) / 1800, 1);
      const enterProgress = Math.min(progress / 0.35, 1);
      timeMachineEndingProgress = Math.max(0, (progress - 0.35) / 0.65);
      player.x = timeMachineEndingStartX + (timeMachineX + 5 - timeMachineEndingStartX) * enterProgress;
      player.y = timeMachineEndingStartY + (181 - timeMachineEndingStartY) * enterProgress;
    }
    if (phase === 'sunset' && sunsetProgress === 1) beginSecondOutro();
    draw();
    if (phase === 'time-machine-ending' && timeMachineEndingProgress === 1) finishTimeMachineEnding();
    if (running && (phase === 'playing' || phase === 'sunset' || phase === 'sunset-final' || phase === 'time-machine-ending')) {
      animationFrame = window.requestAnimationFrame(frame);
    }
  }

  function start() {
    if (dialog.open) return;
    reset();
    dialog.showModal();
    startMusic();
    canvas.focus({ preventScroll: true });
    running = true;
    lastFrameTime = 0;
    animationFrame = window.requestAnimationFrame(frame);
  }

  function end() {
    running = false;
    stopMusic();
    window.cancelAnimationFrame(animationFrame);
    keys.clear();
    touchControls.clear();
    window.dispatchEvent(new Event('mim:game-closed'));
  }

  document.addEventListener('keydown', event => {
    if (!dialog.open) return;
    if (phase === 'intro' || phase === 'outro' || phase === 'secondOutro') {
      event.preventDefault();
      if (!event.repeat) advanceStory();
      return;
    }
    if (phase === 'fall') {
      event.preventDefault();
      if (!event.repeat) advanceStory();
      return;
    }
    if (phase !== 'playing') return;
    const key = event.key.toLowerCase();
    if (!['a', 'd', 'w', 'arrowleft', 'arrowright', 'arrowup', ' '].includes(key)) return;
    event.preventDefault();
    if (!keys.has(key) && ['w', 'arrowup', ' '].includes(key)) jumpRequested = true;
    keys.add(key);
  });

  document.addEventListener('keyup', event => {
    keys.delete(event.key.toLowerCase());
  });

  window.addEventListener('blur', () => {
    keys.clear();
    touchControls.clear();
  });

  gameBoard.addEventListener('pointerdown', event => {
    if (!dialog.open || !isDialoguePhase() || event.target.closest('button')) return;
    event.preventDefault();
    advanceStory();
  });

  document.querySelectorAll('[data-platformer-control]').forEach(button => {
    const control = button.dataset.platformerControl;
    button.addEventListener('pointerdown', event => {
      if (!dialog.open) return;
      event.preventDefault();
      if (isDialoguePhase()) {
        advanceStory();
        return;
      }
      if (phase !== 'playing') return;
      button.setPointerCapture(event.pointerId);
      if (control === 'jump') jumpRequested = true;
      else touchControls.add(control);
    });
    const release = () => touchControls.delete(control);
    button.addEventListener('pointerup', release);
    button.addEventListener('pointercancel', release);
    button.addEventListener('lostpointercapture', release);
  });

  restartButton.addEventListener('click', () => {
    reset();
    lastFrameTime = 0;
    if (musicEnabled) startMusic();
  });

  musicToggle.addEventListener('click', () => {
    setMusicEnabled(musicEnabled && musicPlaying ? false : true);
  });
  dialogueAdvance.addEventListener('click', advanceStory);
  continueButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('cancel', event => {
    if (phase !== 'complete') event.preventDefault();
  });
  dialog.addEventListener('close', end);
  window.addEventListener('mim:language-change', event => {
    language = event.detail.language === 'en' ? 'en' : 'it';
    musicToggle.textContent = musicEnabled ? gameText('musicOn') : gameText('musicOff');
    musicStatus.textContent = !musicEnabled
      ? gameText('musicDisabled')
      : musicPlaying ? gameText('musicActive')
        : audioContext ? gameText('musicResume') : '';
    distance.textContent = `${gameText('map')} ${String(
      player.x < 400 ? 1 : player.x < 860 ? 2 : 3
    ).padStart(2, '0')}`;
    deathCounter.textContent = gameText('fallCounter', deathCount);

    if (phase === 'intro' || phase === 'outro' || phase === 'secondOutro') {
      showStoryLine(phase);
      hudStatus.textContent = phase === 'outro' || phase === 'secondOutro'
        ? gameText('foundIrene')
        : '';
      status.textContent = phase === 'intro' ? '!' : gameText('middleOfStory');
    } else if (phase === 'fall') {
      renderFallDialogue();
    } else if (phase === 'playing') {
      status.textContent = gameText('controlsHint');
    } else if (phase === 'sunset') {
      status.textContent = gameText('storyEnding');
    } else if (phase === 'sunset-final') {
      status.textContent = gameText('newBeginning');
    } else if (phase === 'time-machine-ending') {
      status.textContent = gameText('timeMachineActivating');
      hudStatus.textContent = gameText('timeTravel');
    } else if (phase === 'complete') {
      if (completedEnding === 'sunset') {
        result.textContent = '<3 THE END <3';
        status.textContent = gameText('newBeginning');
      } else if (completedEnding === 'timeMachine') {
        result.textContent = gameText('timeMachineEnding');
        status.textContent = gameText('storyContinues');
      } else if (completedEnding === 'alone') {
        result.textContent = gameText('aloneEnding');
        status.textContent = gameText('leftIrene');
      }
    }
  });
  window.addEventListener('mim:game-open', start);
  setMusicEnabled(true);
});
