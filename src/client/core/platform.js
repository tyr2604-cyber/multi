/* Where the app runs: it decides how installing and notifications are explained. */
const ua = navigator.userAgent,
  os =
    /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
      ? 'ios'
      : /Android/.test(ua)
        ? 'android'
        : 'desktop';
const inapp = /Instagram|FBAN|FBAV|Telegram|Viber|Line\//.test(ua),
  standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
Object.assign(document.documentElement.dataset, { os, app: standalone ? '1' : '0' });

export { os, inapp, standalone };
