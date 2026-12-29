/* Small helpers with no knowledge of the application. */
const E = (code, msg) => Object.assign(Error(msg), { code });
const enc = new TextEncoder(),
  hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const sha = async s => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));
const rid = n => hex(crypto.getRandomValues(new Uint8Array(n)));
const b64u = b =>
  btoa(String.fromCharCode(...new Uint8Array(b)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
const DAY = 864e5;
// Compares every character, whatever the first difference is
const sameText = (a, b) => {
  let diff = a.length ^ b.length;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
};

export { E, DAY, enc, hex, rid, b64u, sameText, sha };
