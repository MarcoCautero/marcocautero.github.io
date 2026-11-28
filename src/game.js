document.addEventListener('DOMContentLoaded', () => {
  const gameDialog = document.getElementById('game-dialog');
  const gameBoard = document.getElementById('game-board');
  const playerShape = document.getElementById('game-player');
  const targetShape = document.getElementById('game-target');
  const gameOverScreen = document.getElementById('game-over');
  const gameStatus = document.getElementById('game-status');
  const restartButton = document.getElementById('game-restart');
  const continueButton = document.getElementById('game-continue');
  const musicToggle = document.getElementById('music-toggle');
  const musicStatus = document.getElementById('music-status');

  if (!gameDialog || !gameBoard || !playerShape || !targetShape ||
      !gameOverScreen || !gameStatus || !restartButton || !continueButton ||
      !musicToggle || !musicStatus) {
    return;
  }

  const columns = 14;
  const rows = 9;
  const target = { x: 11, y: 7 };
  const notes = [440, 523.25, 659.25, 523.25, 587.33, 698.46, 659.25, 523.25];
  let player = { x: 1, y: 1 };
  let gameOver = false;
  let musicEnabled = true;
  let audioContext = null;
  let noteIndex = 0;
  let musicTimer = null;

  function draw() {
    playerShape.style.gridColumn = String(player.x + 1);
    playerShape.style.gridRow = String(player.y + 1);
    targetShape.style.gridColumn = String(target.x + 1);
    targetShape.style.gridRow = String(target.y + 1);
  }

  function reset() {
    player = { x: 1, y: 1 };
    gameOver = false;
    gameOverScreen.hidden = true;
    continueButton.hidden = true;
    gameStatus.textContent = 'Ready. Use W, A, S, D to move.';
    draw();
  }

  function playNote() {
    if (!audioContext || audioContext.state !== 'running' || !musicEnabled) return;

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const now = audioContext.currentTime;

    oscillator.type = 'square';
    oscillator.frequency.value = notes[noteIndex];
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.018, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.17);

    noteIndex = (noteIndex + 1) % notes.length;
    musicTimer = window.setTimeout(playNote, 210);
  }

  async function startMusic() {
    if (!musicEnabled) return;

    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) {
      musicStatus.textContent = 'Background music is not supported in this browser.';
      musicToggle.disabled = true;
      return;
    }

    try {
      audioContext ||= new AudioContext();
      await audioContext.resume();
      if (gameDialog.open && musicEnabled) {
        musicStatus.textContent = '8-bit loop playing.';
        playNote();
      }
    } catch (error) {
      musicStatus.textContent = 'Could not start background music. Try the music button again.';
      console.error('Unable to start game music:', error);
    }
  }

  function stopMusic() {
    window.clearTimeout(musicTimer);
    musicTimer = null;

    if (audioContext?.state === 'running') {
      audioContext.suspend().catch(error => {
        musicStatus.textContent = 'Background music could not be paused.';
        console.error('Unable to pause game music:', error);
      });
    }
  }

  function setMusicEnabled(enabled) {
    musicEnabled = enabled;
    musicToggle.setAttribute('aria-pressed', String(enabled));
    musicToggle.textContent = `Music: ${enabled ? 'On' : 'Off'}`;
    musicStatus.textContent = '';

    if (enabled && gameDialog.open) {
      startMusic();
    } else {
      stopMusic();
      if (!enabled && gameDialog.open) {
        musicStatus.textContent = 'Music paused.';
      }
    }
  }

  function openGame() {
    if (gameDialog.open) return;

    reset();
    gameDialog.showModal();
    gameBoard.focus({ preventScroll: true });
    startMusic();
  }

  document.addEventListener('keydown', event => {
    if (!gameDialog.open || gameOver) return;

    const directions = {
      w: { x: 0, y: -1 },
      a: { x: -1, y: 0 },
      s: { x: 0, y: 1 },
      d: { x: 1, y: 0 }
    };
    const direction = directions[event.key.toLowerCase()];
    if (!direction) return;

    event.preventDefault();
    player = {
      x: Math.max(0, Math.min(columns - 1, player.x + direction.x)),
      y: Math.max(0, Math.min(rows - 1, player.y + direction.y))
    };
    draw();

    if (player.x === target.x && player.y === target.y) {
      gameOver = true;
      gameOverScreen.hidden = false;
      continueButton.hidden = false;
      gameStatus.textContent = 'Game over. You touched the other shape.';
      stopMusic();
      if (musicEnabled) {
        musicStatus.textContent = 'Music paused for Game Over.';
      }
    }
  });

  musicToggle.addEventListener('click', () => setMusicEnabled(!musicEnabled));

  restartButton.addEventListener('click', () => {
    reset();
    gameBoard.focus({ preventScroll: true });
    if (musicEnabled) startMusic();
  });

  continueButton.addEventListener('click', () => gameDialog.close());

  gameDialog.addEventListener('cancel', event => {
    if (!gameOver) event.preventDefault();
  });

  gameDialog.addEventListener('close', () => {
    stopMusic();
    window.dispatchEvent(new Event('mim:game-closed'));
  });

  window.addEventListener('mim:temp-game-open', openGame);
  draw();
  setMusicEnabled(true);
});
