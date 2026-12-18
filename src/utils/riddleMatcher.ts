/**
 * Κανονικοποιεί το κείμενο (αφαιρεί τόνους, περιττά κενά και μετατρέπει σε πεζά)
 * ώστε η σύγκριση κωδικών στα Ελληνικά και Αγγλικά να είναι φιλική προς τον χρήστη.
 */
export function normalizeAnswer(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ς/g, 'σ')
    .replace(/\s+/g, ' ');
}

export function isCodeValid(input: string, acceptedCodes: string[]): boolean {
  const normalizedInput = normalizeAnswer(input);
  if (!normalizedInput) {
    return false;
  }

  return acceptedCodes.some((code) => normalizeAnswer(code) === normalizedInput);
}

/**
 * Διακριτικός ακουστικός ήχος επιτυχίας με Web Audio API.
 */
export function playUnlockChime(): void {
  try {
    const AudioContextCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioContextCtor) {
      return;
    }

    const ctx = new AudioContextCtor();
    const notes = [523.25, 659.25, 783.99]; // C5 - E5 - G5 warm triad
    const now = ctx.currentTime;

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const startTime = now + idx * 0.09;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.exponentialRampToValueAtTime(0.06, startTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.55);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.6);
    });

    setTimeout(() => {
      void ctx.close();
    }, 1000);
  } catch {
    // Ignore audio errors if browser blocks autoplay/audio context
  }
}
