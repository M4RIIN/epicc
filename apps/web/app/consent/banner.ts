import type { ConsentChoice } from './choice';
import { acceptAll, rejectAll } from './choice';

type BannerOptions = {
  current: ConsentChoice | undefined;
  onChoice: (choice: ConsentChoice) => void;
};

function requireElement<T extends Element>(root: ParentNode, selector: string) {
  const element = root.querySelector<T>(selector);
  if (!element) throw new Error(`Élément du bandeau introuvable : ${selector}`);
  return element;
}

function closeExistingBanner() {
  document.querySelector('.consent-banner')?.remove();
}

function showDetails(banner: HTMLElement, current: ConsentChoice | undefined) {
  const details = requireElement<HTMLFormElement>(banner, '.consent-details');
  const toggle = requireElement<HTMLButtonElement>(
    banner,
    '[data-consent-action="customize"]',
  );
  details.hidden = false;
  toggle.setAttribute('aria-expanded', 'true');
  requireElement<HTMLInputElement>(details, '[name="analytics"]').checked =
    current?.analytics ?? false;
  requireElement<HTMLInputElement>(details, '[name="media"]').checked =
    current?.media ?? false;
}

function bindActions(
  banner: HTMLElement,
  { current, onChoice }: BannerOptions,
) {
  const choose = (choice: ConsentChoice) => {
    closeExistingBanner();
    onChoice(choice);
  };
  const actions: Record<string, () => void> = {
    accept: () => choose(acceptAll),
    refuse: () => choose(rejectAll),
    customize: () => showDetails(banner, current),
  };
  for (const button of banner.querySelectorAll<HTMLButtonElement>(
    '[data-consent-action]',
  ))
    button.addEventListener('click', () =>
      actions[button.dataset.consentAction!]!(),
    );
  requireElement<HTMLFormElement>(banner, '.consent-details').addEventListener(
    'submit',
    (event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget as HTMLFormElement);
      choose({ analytics: data.has('analytics'), media: data.has('media') });
    },
  );
}

export function showConsentBanner(options: BannerOptions) {
  const template =
    document.querySelector<HTMLTemplateElement>('#consent-template');
  if (!template) return;
  closeExistingBanner();
  const banner = requireElement<HTMLElement>(
    template.content.cloneNode(true) as DocumentFragment,
    '.consent-banner',
  );
  bindActions(banner, options);
  if (options.current) showDetails(banner, options.current);
  document.body.append(banner);
  if (options.current) banner.focus();
}
