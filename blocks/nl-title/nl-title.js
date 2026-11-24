/**
 * nl-title — the standalone Email Subscription Center head: logo + phone bar above the
 * page title. Schema: stardust/eds-schema/newsletter-signup.json § nl-title.
 * Decode tier: template-slotted (fixed composition, node-slotting — authored nodes are moved).
 *
 * Authoring (classified by content, never by index):
 *   - logo: a paragraph holding a linked image (link = the brand home)
 *   - phone: a paragraph holding a tel: link
 *   - title: the h1
 *
 * The source page (cloud.comms.dat.com) carries its own logo/phone bar and no dat.com
 * header/footer: the page-level ground and the chrome suppression live in nl-title.css.
 */

const isMedia = (el) => !!el.querySelector('picture, img');
const isPhone = (el) => !!el.querySelector('a[href^="tel:"]');

export default function decorate(block) {
  const bar = document.createElement('div');
  bar.className = 'nl-title-bar';
  const brand = document.createElement('div');
  brand.className = 'nl-title-brand';
  const phone = document.createElement('div');
  phone.className = 'nl-title-phone';
  const title = document.createElement('div');
  title.className = 'nl-title-heading';

  const nodes = [...block.querySelectorAll(':scope > div > div > *')];
  nodes.forEach((el) => {
    if (/^H[1-6]$/.test(el.tagName)) title.append(el);
    else if (isMedia(el)) brand.append(el);
    else if (isPhone(el)) phone.append(el);
    else title.append(el);
  });

  bar.append(brand, phone);
  block.replaceChildren(bar, title);
}
