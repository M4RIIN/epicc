import { showConsentBanner } from './consent/banner';
import { readConsentChoice, saveConsentChoice } from './consent/choice';
import type { ConsentChoice } from './consent/choice';
import { applyConsent } from './consent/services';

let current = readConsentChoice();

function recordChoice(choice: ConsentChoice) {
  current = choice;
  saveConsentChoice(choice);
  applyConsent(choice);
}

function openBanner() {
  showConsentBanner({ current, onChoice: recordChoice });
}

if (current) applyConsent(current);
else openBanner();

for (const button of document.querySelectorAll<HTMLButtonElement>(
  '[data-consent-settings]',
)) {
  button.hidden = false;
  button.addEventListener('click', openBanner);
}
