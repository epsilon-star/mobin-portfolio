// Web Audio API Sound Effects Library
// Implements subtle feedback sounds for hover, click, and system boot-up.
// Integrates with mutable state synced to localStorage.

let audioCtx: AudioContext | null = null;
let isMutedValue = false;

// Initialize mute state from localStorage
if (typeof window !== 'undefined') {
  const savedMuted = localStorage.getItem('baratian_portfolio_muted');
  isMutedValue = savedMuted === 'true';
}

export function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function isMuted(): boolean {
  return isMutedValue;
}

export function setMuted(muted: boolean) {
  isMutedValue = muted;
  if (typeof window !== 'undefined') {
    localStorage.setItem('baratian_portfolio_muted', muted ? 'true' : 'false');
  }
}

export function toggleMute(): boolean {
  const next = !isMutedValue;
  setMuted(next);
  return next;
}

// 1. Play terminal-like hover sound (very subtle high-pitch chirp)
export function playHoverSound() {
  if (isMutedValue) return;
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(1400, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1900, ctx.currentTime + 0.04);

    gain.gain.setValueAtTime(0.008, ctx.currentTime); // VERY subtle to not disturb
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.04);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.04);
  } catch (e) {
    // Fail silently
  }
}

// 2. Play click sound (mechanical/digital crisp pop)
export function playClickSound() {
  if (isMutedValue) return;
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(700, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(250, ctx.currentTime + 0.06);

    gain.gain.setValueAtTime(0.02, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.06);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.06);
  } catch (e) {
    // Fail silently
  }
}

// 3. Play boot-up system synthesizer chords
export function playBootUpSound() {
  if (isMutedValue) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // A rising, pleasant futuristic BIOS sequence
    const notes = [200, 300, 450, 675, 1012.5]; // Perfect fifths chord cascade
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.06);
      
      gain.gain.setValueAtTime(0, now + idx * 0.06);
      gain.gain.linearRampToValueAtTime(0.012, now + idx * 0.06 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.06 + 0.4);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 0.4);
    });
  } catch (e) {
    // Fail silently
  }
}
