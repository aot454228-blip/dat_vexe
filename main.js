// ─── TAB SWITCHING ───
function setTab(el) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
}

// ─── SWAP LOCATIONS ───
function swapLocations() {
  const from = document.querySelector('.search-fields .field-input');
  const to = document.getElementById('dest');
  [from.value, to.value] = [to.value, from.value];
}

// ─── SET DEFAULT DATE TO TODAY ───
const today = new Date().toISOString().split('T')[0];
document.getElementById('depart').value = today;

// ─── SCROLL ANIMATIONS ───
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// ─── ONE-WAY / ROUND-TRIP TOGGLE ───
document.querySelectorAll('input[name="trip"]').forEach(r => {
  r.addEventListener('change', () => {
    const returnField = document.getElementById('return').closest('.field-wrap');
    returnField.style.opacity = r.value === 'round' ? '1' : '0.4';
    document.getElementById('return').disabled = r.value !== 'round';
  });
});

// Init: disable return date on load
document.getElementById('return').disabled = true;
document.getElementById('return').closest('.field-wrap').style.opacity = '0.4';