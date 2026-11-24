/**
 * fineprint — offer small print with inline links. Schema: stardust/eds-schema/index.json
 * § fineprint. Decode tier: template-slotted. Authoring: one cell of paragraph(s).
 */

export default function decorate(block) {
  const text = document.createElement('div');
  text.className = 'fineprint-text';
  text.append(...block.querySelectorAll(':scope > div > div > *'));
  block.replaceChildren(text);
}
