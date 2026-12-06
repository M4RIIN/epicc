import { writeByHand } from './handwriting';

const pointerLogo = document.querySelector<HTMLElement>('.epicc-pointer-logo');
if (pointerLogo) {
  const hidePointerLogo = () => pointerLogo.removeAttribute('data-visible');
  const edgeMargin = 56;

  window.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') {
      hidePointerLogo();
      return;
    }

    const { clientX, clientY } = event;
    pointerLogo.style.transform = `translate(${clientX}px, ${clientY}px)`;
    pointerLogo.toggleAttribute(
      'data-flip-x',
      clientX > innerWidth - edgeMargin,
    );
    pointerLogo.toggleAttribute(
      'data-flip-y',
      clientY > innerHeight - edgeMargin,
    );
    pointerLogo.setAttribute('data-visible', '');
  });
  window.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse') hidePointerLogo();
  });
  document.documentElement.addEventListener('pointerleave', hidePointerLogo);
  window.addEventListener('pointercancel', hidePointerLogo);
  window.addEventListener('blur', hidePointerLogo);
}

const manifesto = document.querySelector('#epicc');
const manifestoDefinition = manifesto?.querySelector(
  '.vitrine-manifesto-definition',
);
if (manifesto && manifestoDefinition && 'IntersectionObserver' in window) {
  manifestoDefinition.classList.add('vitrine-manifesto-rotation');
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add(
          target === manifestoDefinition
            ? 'vitrine-manifesto-rotating'
            : 'vitrine-manifesto-animated',
        );
        observer.unobserve(target);
      }
    },
    { threshold: 0.1 },
  );
  observer.observe(manifesto);
  observer.observe(manifestoDefinition);
}

const previewMinimumSpaceAbove = 420;

const gallery = document.querySelector<HTMLElement>(
  '.vitrine-projects-collage',
);
if (gallery) {
  gallery.addEventListener(
    'pointermove',
    ({ clientX, clientY, pointerType }) => {
      if (pointerType !== 'mouse') return;
      gallery.style.setProperty('--preview-x', `${clientX}px`);
      gallery.style.setProperty('--preview-y', `${clientY}px`);
      gallery.setAttribute(
        'data-preview-pointer',
        clientY < previewMinimumSpaceAbove ? 'below' : 'above',
      );
    },
  );
}

const contact = document.querySelector<HTMLFormElement>(
  '.vitrine-contact-form[action^="mailto:"]',
);
contact?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(contact);
  const subject = `Une collaboration avec ${data.get('prenom')} ${data.get('nom')}`;
  const body = `Nom : ${data.get('nom')}\nPrénom : ${data.get('prenom')}\n\n${data.get('demande')}`;
  window.location.href = `${contact.action}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

const paragraphsOf = (selector: string) => [
  ...document.querySelectorAll<HTMLElement>(selector),
];
writeByHand([
  paragraphsOf('.vitrine-biography-story > p'),
  ...paragraphsOf('.vitrine-chapters > p').map((paragraph) => [paragraph]),
]);

const menu = document.querySelector<HTMLDetailsElement>('.vitrine-menu');
menu?.addEventListener('click', (event) => {
  if ((event.target as Element).closest('a')) menu.open = false;
});
menu?.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') menu.open = false;
});

const openExpertise = () =>
  document.querySelector<HTMLElement>('.vitrine-service-tooltip:popover-open');

document.addEventListener(
  'click',
  (event) => {
    const expertise = openExpertise();
    if (!expertise) return;
    event.preventDefault();
    event.stopPropagation();
    expertise.hidePopover();
  },
  true,
);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') openExpertise()?.hidePopover();
});
