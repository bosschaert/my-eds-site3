/**
 * ctaband — white CTA box on the ink ground, two buttons straddling its lower edge.
 * Schema: stardust/eds-schema/fleet-compliance.json § ctaband. Decode tier: template-slotted.
 *
 * Authoring: h2; lede paragraph; CTA paragraphs (bold link = primary, italic link = ghost) —
 * the first CTA sits in the left column, the rest in the right.
 */
function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

const isCta = (el) => !!el.querySelector('a.button, strong > a, em > a');

export default function decorate(block) {
  const els = [...block.querySelectorAll(':scope > div > div > *')];
  const box = document.createElement('div');
  box.className = 'ctaband-box';
  const btns = document.createElement('div');
  btns.className = 'ctaband-btns';
  const left = document.createElement('div');
  left.className = 'ctaband-col left';
  const right = document.createElement('div');
  right.className = 'ctaband-col right';
  els.forEach((el) => {
    if (isCta(el)) {
      (left.children.length ? right : left).append(el);
    } else if (/^H[1-6]$/.test(el.tagName)) {
      box.append(wrapNode(el, 'ctaband-title'));
    } else {
      box.append(wrapNode(el, 'ctaband-text'));
    }
  });
  btns.append(left, right);
  block.replaceChildren(box, btns);
}
