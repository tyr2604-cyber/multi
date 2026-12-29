/* Showcase page: the film, which waits for a decent connection, and the evening on four phones. */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const visible = (element, onChange, threshold = 0.35) =>
  new IntersectionObserver(([entry]) => onChange(entry.isIntersecting), { threshold }).observe(element);

/* Film */
const film = $('#film');
const toggle = $('#toggle');
const sound = $('#sound');
const { saveData, effectiveType, downlink = 10 } = navigator.connection || {};
const slow = saveData || /2g|3g/.test(effectiveType) || downlink < 1.5;

const loadFilm = () => {
  if (film.src) return;
  film.src = `${film.dataset.src}${slow || innerWidth * devicePixelRatio < 800 ? '-480' : ''}.mp4`;
};
const playFilm = () => {
  loadFilm();
  film.play().catch(() => {});
};
const showState = () => {
  toggle.parentElement.classList.toggle('paused', film.paused);
  toggle.setAttribute('aria-label', film.paused ? toggle.dataset.play : toggle.dataset.pause);
};
let stopped = calm.matches || saveData;
['play', 'pause'].forEach(type => film.addEventListener(type, showState));
showState();
toggle.addEventListener('click', () => {
  stopped = !film.paused;
  if (stopped) film.pause();
  else playFilm();
});
sound.addEventListener('click', () => {
  film.muted = !film.muted;
  sound.textContent = film.muted ? sound.dataset.off : sound.dataset.on;
  if (film.muted) return;
  stopped = false;
  film.currentTime = 0;
  playFilm();
});
// The first screen is painted before a single byte of video is requested
const whenIdle = globalThis.requestIdleCallback || (run => setTimeout(run, 200));
addEventListener('load', () =>
  whenIdle(() =>
    visible(film, seen => {
      if (!seen) film.pause();
      else if (!stopped) playFilm();
    }),
  ),
);

/* Story */
const BEAT = 4600;
const story = $('#story');
const stage = $('.stage');
const phones = $$('.ph');
const captions = $$('.cap');
const marks = $$('.ctl li');
const play = $('#play');
const fly = $('.fly');
const steps = captions.length;
// Where the order travels when a step begins: from phone to phone
const FLIGHTS = { 1: [0, 1], 2: [1, 2], 4: [1, 2], 5: [2, 0], 7: [0, 3] };

let step = 0;
let playing = false;
let timer;
let movers = [];

const has = (element, key = 'on') => element.dataset[key].split(' ').includes(String(step));

const place = (mover, share) => {
  const path = document.getElementById(mover.dataset.path);
  const { x, y } = path.getPointAtLength(path.getTotalLength() * share);
  mover.setAttribute('transform', `translate(${x} ${y})`);
};

const ease = t => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
const drive = started => now => {
  if (!movers.length) return;
  const t = Math.min(1, (now - started) / (BEAT * 1.6));
  movers.forEach(mover => place(mover, 0.06 + 0.8 * ease(t)));
  if (t < 1) requestAnimationFrame(frame);
};
let frame = () => {};

const sendTicket = () => {
  const flight = FLIGHTS[step];
  if (!flight || calm.matches || getComputedStyle(fly).display === 'none') return;
  const home = stage.getBoundingClientRect();
  const [from, to] = flight.map(i => {
    const box = $('.dev', phones[i]).getBoundingClientRect();
    return [box.left - home.left + box.width / 2 - 27, box.top - home.top + box.height * 0.42];
  });
  const middle = [(from[0] + to[0]) / 2, Math.min(from[1], to[1]) - 150];
  const at = ([x, y], turn, size) => `translate(${x}px, ${y}px) rotate(${turn}deg) scale(${size})`;
  const tilt = Math.sign(to[0] - from[0]) * 14;
  fly.animate(
    [
      { transform: at(from, 0, 0.5), opacity: 0, easing: 'ease-out' },
      { opacity: 1, offset: 0.15 },
      { transform: at(middle, tilt, 1.15), opacity: 1, easing: 'ease-in' },
      { opacity: 1, offset: 0.85 },
      { transform: at(to, 0, 0.5), opacity: 0 },
    ],
    { duration: 950 },
  );
};

const center = phone => {
  if (stage.scrollWidth <= stage.clientWidth) return;
  const left = phone.offsetLeft - (stage.clientWidth - phone.offsetWidth) / 2;
  stage.scrollTo({ left, behavior: calm.matches ? 'auto' : 'smooth' });
};

const schedule = () => {
  clearTimeout(timer);
  if (playing) timer = setTimeout(() => show((step + 1) % steps), BEAT);
};

// The phone a small screen should look at during each step
const FOCUS = [0, 1, 2, 2, 0, 0, 0, 3, 0];

function show(next) {
  step = next;
  story.dataset.step = step;
  captions.forEach(c => c.classList.toggle('on', has(c)));
  marks.forEach((mark, i) => {
    mark.classList.toggle('did', i < step);
    mark.classList.toggle('now', i === step);
    if (i === step) mark.firstChild.setAttribute('aria-current', 'step');
    else mark.firstChild.removeAttribute('aria-current');
  });
  const [time] = $('time', captions[step]).textContent.split(' ');
  phones.forEach(phone => {
    const screens = $$('.scr', phone);
    // The old picture stays on the glass while the lock screen slides over it
    const awake = screens.some(s => has(s));
    if (awake) screens.forEach(s => s.classList.toggle('on', has(s)));
    phone.classList.toggle('awake', awake);
    $('[data-clock]', phone).textContent = time;
  });
  $$('[data-tap]').forEach(b => b.classList.remove('tap'));
  setTimeout(() => $$('[data-tap]').forEach(b => b.classList.toggle('tap', has(b, 'tap'))), BEAT - 700);
  movers = $$('.mover').filter(m => has(m, 'steps'));
  if (calm.matches) movers.forEach(m => place(m, 0.5));
  else if (movers.length) {
    frame = drive(performance.now());
    requestAnimationFrame(frame);
  }
  sendTicket();
  center(phones[FOCUS[step]]);
  schedule();
}

const setPlaying = on => {
  playing = on;
  story.classList.toggle('playing', on);
  play.textContent = on ? play.dataset.pause : play.dataset.play;
  schedule();
};

$$('.mover').forEach(mover => place(mover, 0));
story.style.setProperty('--beat', BEAT + 'ms');
let chosen = !calm.matches;
play.addEventListener('click', () => {
  chosen = !playing;
  setPlaying(chosen);
});
$$('[data-go]').forEach(button =>
  button.addEventListener('click', () => {
    chosen = false;
    setPlaying(false);
    show(+button.dataset.go);
  }),
);
show(0);
setPlaying(false);
visible(stage, seen => setPlaying(seen && chosen), 0.3);
