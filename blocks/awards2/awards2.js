/**
 * awards2 — award badge band laid over the bottom of the preceding testimonial.
 * Schema: stardust/eds-schema/fleet-compliance.json § awards2. Decode tier: template-slotted.
 *
 * Authoring: heading (h3); one or more paragraphs holding a linked badge image.
 */
function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

export default function decorate(block) {
  const heading = block.querySelector('h1, h2, h3, h4, h5, h6');
  const rest = [...block.querySelectorAll(':scope > div > div > *')].filter((el) => el !== heading);
  const out = [];
  if (heading) out.push(wrapNode(heading, 'awards2-title'));
  rest.forEach((el) => out.push(wrapNode(el, 'awards2-badge')));
  block.replaceChildren(...out);
}
