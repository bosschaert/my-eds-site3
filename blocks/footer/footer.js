import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * Footer — template-slotted. Builds the source `.site-footer` band and MOVES the
 * authored `/footer` sections into it.
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  if (block.querySelector(':scope > .site-footer')) return;
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);

  block.textContent = '';
  const footer = document.createElement('div');
  footer.className = 'site-footer';
  if (fragment) {
    while (fragment.firstElementChild) footer.append(fragment.firstElementChild);
  }
  block.append(footer);
}
