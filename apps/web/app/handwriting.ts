const MAX_WRITING_MS = 3000;
const MAX_CHARACTER_STEP_MS = 18;

function wrapCharacters(root: Node, firstIndex: number) {
  let index = firstIndex;
  for (const node of [...root.childNodes]) {
    if (node.nodeType === Node.ELEMENT_NODE) {
      index = wrapCharacters(node, index);
      continue;
    }
    if (node.nodeType !== Node.TEXT_NODE) continue;
    const words = document.createDocumentFragment();
    for (const piece of (node.textContent ?? '').split(/(\s+)/)) {
      if (!piece) continue;
      if (/^\s+$/.test(piece)) {
        words.append(piece);
        continue;
      }
      const word = document.createElement('span');
      word.className = 'vitrine-hand-word';
      for (const character of piece) {
        const ink = document.createElement('span');
        ink.className = 'vitrine-hand-ink';
        ink.style.setProperty('--ink-index', String(index++));
        ink.textContent = character;
        word.append(ink);
      }
      words.append(word);
    }
    node.parentNode?.replaceChild(words, node);
  }
  return index;
}

function prepareGroup(paragraphs: HTMLElement[]) {
  let totalCharacters = 0;
  for (const paragraph of paragraphs)
    totalCharacters = wrapCharacters(paragraph, totalCharacters);
  const stepMs = Math.min(
    MAX_CHARACTER_STEP_MS,
    MAX_WRITING_MS / Math.max(totalCharacters, 1),
  );
  for (const paragraph of paragraphs) {
    paragraph.style.setProperty('--ink-step', `${stepMs}ms`);
    paragraph.classList.add('vitrine-hand-ready');
  }
}

export function writeByHand(groups: HTMLElement[][]) {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        const group = groupsByLeader.get(target)!;
        for (const paragraph of group)
          paragraph.classList.add('vitrine-hand-writing');
        observer.unobserve(target);
      }
    },
    { threshold: 0.3 },
  );
  const groupsByLeader = new Map<Element, HTMLElement[]>();
  for (const group of groups) {
    const [leader] = group;
    if (!leader) continue;
    prepareGroup(group);
    groupsByLeader.set(leader, group);
    observer.observe(leader);
  }
}
