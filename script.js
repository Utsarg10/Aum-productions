// 1. Running timecode in the hero (hours:minutes:seconds:frames at 24 fps)
const tc = document.getElementById('timecode');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (tc && !reduceMotion) {
  const start = Date.now();
  const pad = n => String(n).padStart(2, '0');
  setInterval(() => {
    const ms = Date.now() - start;
    const frames = Math.floor((ms % 1000) / (1000 / 24));
    const s = Math.floor(ms / 1000);
    tc.textContent = [pad(Math.floor(s / 3600)), pad(Math.floor(s / 60) % 60), pad(s % 60), pad(frames)].join(':');
  }, 41);
}

// 2. Enquiry form: opens the visitor's email app with the message filled in.
const form = document.getElementById('enquiry');
const note = document.getElementById('form-note');
const BUSINESS_EMAIL = 'rpsingh666@gmail.com';

form.addEventListener('submit', function (e) {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  const subject = encodeURIComponent('Project enquiry from ' + name);
  const body = encodeURIComponent(message + '\n\nFrom: ' + name + '\nEmail: ' + email);
  note.textContent = 'Opening your email app...';
  window.location.href = 'mailto:' + BUSINESS_EMAIL + '?subject=' + subject + '&body=' + body;
});
