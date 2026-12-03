/**
 * Breadcrumb — the source's #breadcrumbTop / #breadcrumbBtm pair, template-slotted.
 *
 * Authored: one cell holding a list — links for the ancestors, the current page as plain
 * text in the last item. The cell's nodes MOVE into `nav.breadcrumb-nav`; a presentational
 * clone (editor instrumentation stripped) is placed after `<main>` as the bottom breadcrumb,
 * the way the source repeats it above the footer.
 */
const INSTRUMENTATION = /^data-(aue|richtext|prose-index|image-index)/;

function stripInstrumentation(root) {
  [root, ...root.querySelectorAll('*')].forEach((el) => {
    [...el.attributes]
      .filter(({ name }) => INSTRUMENTATION.test(name))
      .forEach(({ name }) => el.removeAttribute(name));
  });
  return root;
}

export default function decorate(block) {
  let nav = block.querySelector(':scope > .breadcrumb-nav');
  if (!nav) {
    nav = document.createElement('nav');
    nav.className = 'breadcrumb-nav';
    nav.setAttribute('aria-label', 'breadcrumb');
    [...block.children].forEach((row) => {
      [...row.children].forEach((cell) => nav.append(...cell.childNodes));
      row.remove();
    });
    block.append(nav);
  }

  const main = block.closest('main');
  if (main && !document.querySelector('.breadcrumb-bottom')) {
    const bottom = document.createElement('div');
    bottom.className = 'breadcrumb breadcrumb-bottom';
    bottom.append(stripInstrumentation(nav.cloneNode(true)));
    main.after(bottom);
  }
}
