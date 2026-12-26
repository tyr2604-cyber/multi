/* "Add to home screen". Chrome gives a prompt to replay later; iPhone needs written steps. */
import { acts, draw } from './ui.js';

let prompt = null;
addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  prompt = e;
  draw();
});

const canInstall = () => !!prompt;

acts.inst = async () => {
  if (!prompt) return;
  prompt.prompt();
  await prompt.userChoice;
  prompt = null;
};

export { canInstall };
