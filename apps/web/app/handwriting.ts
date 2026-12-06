function wrapCharacters(root: Node) {
  for (const node of [...root.childNodes]) {
    if (node.nodeType === Node.ELEMENT_NODE) {
      wrapCharacters(node);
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
        ink.textContent = character;
        word.append(ink);
      }
      words.append(word);
    }
    node.replaceWith(words);
  }
}

function wordsByLine(paragraph: HTMLElement) {
  const lines = new Map<number, HTMLElement[]>();
  for (const word of paragraph.querySelectorAll<HTMLElement>(
    '.vitrine-hand-word',
  )) {
    const top = Math.round(word.getBoundingClientRect().top);
    lines.set(top, [...(lines.get(top) ?? []), word]);
  }
  return [...lines.values()];
}

function numberCharacters(line: HTMLElement[]) {
  let index = 0;
  for (const word of line)
    for (const ink of word.children)
      (ink as HTMLElement).style.setProperty('--ink-index', String(index++));
}

export function writeByHand(paragraphs: HTMLElement[]) {
  if (
    matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !('IntersectionObserver' in window)
  )
    return;

  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      for (const word of wordsOfLineLedBy.get(target)!)
        word.classList.add('vitrine-hand-writing');
      observer.unobserve(target);
    }
  });
  const wordsOfLineLedBy = new Map<Element, HTMLElement[]>();
  for (const paragraph of paragraphs) {
    wrapCharacters(paragraph);
    paragraph.classList.add('vitrine-hand-ready');
    for (const line of wordsByLine(paragraph)) {
      numberCharacters(line);
      wordsOfLineLedBy.set(line[0]!, line);
      observer.observe(line[0]!);
    }
  }
}
