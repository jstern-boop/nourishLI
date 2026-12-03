(function () {
  // Mobile menu
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('nav');
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  nav.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', false); }
  });

  // "Coming soon" pages
  const toast = document.querySelector('.toast');
  let timer;
  const soon = (name) => {
    toast.textContent = name + ' is coming soon.';
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('show'), 2600);
  };
  document.querySelectorAll('[data-soon]').forEach((a) => {
    a.addEventListener('click', (e) => { e.preventDefault(); soon(a.dataset.soon); });
  });

  // Donation box
  const box = document.querySelector('.give-box');
  if (!box) return;
  const input = box.querySelector('input');
  const sum = box.querySelector('.sum');
  const freq = box.querySelector('.freq');
  let monthly = false;
  const update = () => {
    const v = Math.max(0, Math.round(Number(input.value) || 0));
    sum.textContent = '$' + v + (monthly ? '/mo' : '');
  };
  box.querySelectorAll('.toggle button').forEach((b) => b.addEventListener('click', () => {
    box.querySelectorAll('.toggle button').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); });
    monthly = b.dataset.freq === 'monthly';
    freq.textContent = monthly ? 'every month' : 'one time';
    update();
  }));
  box.querySelectorAll('.amounts button').forEach((b) => b.addEventListener('click', () => {
    box.querySelectorAll('.amounts button').forEach((x) => x.classList.toggle('on', x === b));
    input.value = b.dataset.amt;
    update();
  }));
  input.addEventListener('input', () => {
    box.querySelectorAll('.amounts button').forEach((x) => x.classList.toggle('on', x.dataset.amt === input.value));
    update();
  });
})();
