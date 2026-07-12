const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.site-nav');
const dot = document.querySelector('.cursor-dot');
const ring = document.querySelector('.cursor-ring');

menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', open);
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

window.addEventListener('pointermove', (event) => {
  if (!dot || !ring) return;
  dot.style.left = `${event.clientX}px`;
  dot.style.top = `${event.clientY}px`;
  ring.style.left = `${event.clientX}px`;
  ring.style.top = `${event.clientY}px`;
});

document.querySelectorAll('a, button').forEach((element) => {
  element.addEventListener('pointerenter', () => ring?.classList.add('active'));
  element.addEventListener('pointerleave', () => ring?.classList.remove('active'));
});

document.querySelectorAll('[data-contact-form]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = `New portfolio enquiry from ${data.get('name')}`;
    const body = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Company / brand: ${data.get('company') || 'Not provided'}`,
      '',
      'Project details:',
      data.get('message'),
    ].join('\n');
    window.location.href = `mailto:hello@yourname.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
});
