import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * Header — template-slotted. Builds the source chrome `<nav class="site-header">`
 * and MOVES the authored `/nav` sections (their link list) into it; the list
 * wrappers are flattened in CSS so each authored link is a flex item.
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  if (block.querySelector(':scope > nav.site-header')) return;
  const navMeta = getMetadata('nav');
  const navPath = navMeta ? new URL(navMeta, window.location).pathname : '/nav';
  const fragment = await loadFragment(navPath);

  block.textContent = '';
  const nav = document.createElement('nav');
  nav.className = 'site-header';
  nav.setAttribute('aria-label', 'Main');
  if (fragment) {
    while (fragment.firstElementChild) nav.append(fragment.firstElementChild);
  }
  block.append(nav);
}
