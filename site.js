const checks = [...document.querySelectorAll('.note input')];
function tally() {
  document.getElementById('count').textContent = checks.filter(input => input.checked).length + ' / ' + checks.length;
}
document.querySelector('.note').addEventListener('change', tally);
window.addEventListener('pageshow', tally);
const warning = document.getElementById('signing');
function reveal() {
  if (location.hash === '#signing') warning.open = true;
}
window.addEventListener('hashchange', reveal);
document.querySelector('a[href="#signing"]').addEventListener('click', () => warning.open = true);
reveal();

const panels = [...document.querySelectorAll('#tour details')];
const slides = [...document.querySelector('.gallery').children];
const video = document.querySelector('.gallery video');
panels.forEach((panel, index) => {
  panel.addEventListener('toggle', () => {
    if (!panel.open) return;
    panels.forEach(other => { if (other !== panel) other.open = false; });
    slides.forEach((slide, i) => slide.hidden = i !== index);
    if (video.hidden) video.pause();
    else if (!matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(() => {});
  });
});
