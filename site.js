const menu = document.querySelector('.site-nav button');
const links = document.querySelector('#site-links');
const wideScreen = matchMedia('(min-width: 48rem)');

function syncNavigation() {
  menu.hidden = wideScreen.matches;
  links.hidden = !wideScreen.matches;
  menu.setAttribute('aria-expanded', 'false');
}

menu.addEventListener('click', () => {
  const willOpen = links.hidden;
  links.hidden = !willOpen;
  menu.setAttribute('aria-expanded', String(willOpen));
});

document.querySelector('.site-nav').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    links.hidden = true;
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});

wideScreen.addEventListener('change', syncNavigation);
syncNavigation();

// Local files cannot send the HTTP referrer YouTube requires for embeds.
const fashionVideo = document.querySelector('#fashion-video');
if (fashionVideo && ['http:', 'https:'].includes(location.protocol)) {
  document.querySelector('.video-preview').replaceWith(fashionVideo.content.cloneNode(true));
}
