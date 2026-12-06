const sendingMessage = 'Envoi en cours…';
const sentMessage = 'Merci, demande envoyée. Je vous réponds très vite.';
const failedMessage = 'Échec de l’envoi. Réessayez dans un instant.';

async function isAcceptedByWeb3Forms(form: HTMLFormElement) {
  const response = await fetch(form.action, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: new FormData(form),
  });
  const { success } = (await response.json()) as { success?: boolean };
  return success === true;
}

export function sendContactRequests(form: HTMLFormElement) {
  const status = form.querySelector('[role="status"]')!;
  const button = form.querySelector('button')!;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    button.disabled = true;
    status.textContent = sendingMessage;
    const accepted = await isAcceptedByWeb3Forms(form).catch(() => false);
    if (accepted) form.reset();
    status.textContent = accepted ? sentMessage : failedMessage;
    button.disabled = false;
  });
}
