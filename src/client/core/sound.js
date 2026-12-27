// Sound is synthesised in place, there are no files
let ac, node;
const sound = kind => {
  if (node) {
    node.stop();
    node = null;
    return false;
  }
  ac = ac || new (globalThis.AudioContext || globalThis.webkitAudioContext)();
  ac.resume();
  const len = ac.sampleRate * 4,
    buf = ac.createBuffer(1, len, ac.sampleRate),
    d = buf.getChannelData(0);
  let b = 0;
  for (let i = 0; i < len; i++) {
    b = (b + 0.02 * (Math.random() * 2 - 1)) / 1.02;
    d[i] = kind === 'fire' ? b * 1.6 + (Math.random() > 0.9994 ? 0.7 * (Math.random() - 0.5) : 0) : b * 3.2;
  }
  node = ac.createBufferSource();
  node.buffer = buf;
  node.loop = true;
  const f = ac.createBiquadFilter();
  f.type = kind === 'fire' ? 'highpass' : 'lowpass';
  f.frequency.value = kind === 'fire' ? 300 : 700;
  const v = ac.createGain();
  v.gain.value = 0.35;
  if (kind !== 'fire') {
    const o = ac.createOscillator(),
      og = ac.createGain();
    o.frequency.value = 0.25;
    og.gain.value = 0.18;
    o.connect(og).connect(v.gain);
    o.start();
    node.onended = () => o.stop();
  }
  node.connect(f).connect(v).connect(ac.destination);
  node.start();
  return true;
};
const stop = () => {
  if (node) {
    node.stop();
    node = null;
  }
};
const ding = () => {
  if (!ac) return;
  [660, 880].forEach((h, i) => {
    const o = ac.createOscillator(),
      v = ac.createGain();
    o.frequency.value = h;
    v.gain.setValueAtTime(0.12, ac.currentTime + i * 0.14);
    v.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + i * 0.14 + 0.3);
    o.connect(v).connect(ac.destination);
    o.start(ac.currentTime + i * 0.14);
    o.stop(ac.currentTime + i * 0.14 + 0.32);
  });
};
const wake = () => {
  try {
    ac = ac || new (globalThis.AudioContext || globalThis.webkitAudioContext)();
    ac.resume();
  } catch {}
};

export { ding, sound, stop, wake };
