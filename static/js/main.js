const algorithmSelect = document.querySelector('#algorithmSelect');
const keyGroups = document.querySelectorAll('.key-group');
const themeToggle = document.querySelector('#themeToggle');
const html = document.documentElement;
const algorithmNote = document.querySelector('#algorithmNote');

const algorithmDescriptions = {
  caesar: 'Caesar memakai pergeseran huruf berdasarkan nilai shift.',
  vigenere: 'Vigenère memakai keyword berulang sebagai kunci setiap huruf.',
  affine: 'Affine memakai rumus linear dengan nilai a dan b modulo 26.',
  hill: 'Hill memakai matriks kunci untuk memproses huruf per blok.',
  playfair: 'Playfair memakai tabel 5x5 dan pasangan huruf.'
};

function showKeyGroup() {
  const selected = algorithmSelect?.value || 'caesar';

  keyGroups.forEach(group => {
    group.classList.toggle('active', group.dataset.key === selected);
  });

  if (algorithmNote) {
    algorithmNote.textContent = algorithmDescriptions[selected] || 'Pilih algoritma untuk melihat kunci yang sesuai.';
  }
}

function applyTheme(theme) {
  html.setAttribute('data-bs-theme', theme);
  localStorage.setItem('cryptomatrix-theme', theme);

  if (themeToggle) {
    themeToggle.textContent = theme === 'dark' ? '◐' : '◑';
    themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Ubah ke mode terang' : 'Ubah ke mode gelap');
  }
}

algorithmSelect?.addEventListener('change', showKeyGroup);
showKeyGroup();

const savedTheme = localStorage.getItem('cryptomatrix-theme') || 'dark';
applyTheme(savedTheme);

themeToggle?.addEventListener('click', () => {
  const nextTheme = html.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
});

document.querySelectorAll('[data-copy]').forEach(button => {
  button.addEventListener('click', async () => {
    const value = button.dataset.copy || '';

    try {
      await navigator.clipboard.writeText(value);
      const oldText = button.textContent;
      button.textContent = 'Copied';
      setTimeout(() => button.textContent = oldText, 1200);
    } catch (error) {
      button.textContent = 'Gagal';
      setTimeout(() => button.textContent = 'Copy', 1200);
    }
  });
});

const clearHistoryBtn = document.querySelector('#clearHistory');
clearHistoryBtn?.addEventListener('click', async () => {
  await fetch('/clear-history', { method: 'POST' });
  window.location.reload();
});

(() => {
  'use strict';
  const forms = document.querySelectorAll('.needs-validation');

  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }
      form.classList.add('was-validated');
    }, false);
  });
})();
