function wrapCharacters(root: Node, firstIndex: number) {
  let index = firstIndex;
  for (const node of [...root.childNodes]) {
    if (node.nodeType === Node.ELEMENT_NODE) {
      index = wrapCharacters(node, index);
      continue;
    }
    const words = document.createDocumentFragment();
    for (const piece of node.textContent!.split(/(\s+)/)) {
      if (!piece.trim()) {
        words.append(piece);
        continue;
      }
      const word = document.createElement('span');
      word.className = 'vitrine-hand-word';
      for (const character of piece) {
        const ink = document.createElement('span');
        ink.style.setProperty('--ink-index', String(index++));
        ink.textContent = character;
        word.append(ink);
      }
      words.append(word);
    }
    node.replaceWith(words);
  }
  return index;
}

export function writeByHand(groups: HTMLElement[][]) {
  if (
    matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !('IntersectionObserver' in window)
  )
    return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        for (const paragraph of groupsByLeader.get(target)!)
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
    let characters = 0;
    for (const paragraph of group)
      characters = wrapCharacters(paragraph, characters);
    for (const paragraph of group) {
      paragraph.style.setProperty(
        '--ink-step',
        `${Math.min(18, 3000 / characters)}ms`,
      );
      paragraph.classList.add('vitrine-hand-ready');
    }
    groupsByLeader.set(leader, group);
    observer.observe(leader);
  }
}
