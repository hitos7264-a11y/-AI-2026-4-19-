// === Main script (touch-first) ===
document.addEventListener('DOMContentLoaded', () => {
  // TOC rows tappable
  document.querySelectorAll('.toc-item[data-href]').forEach(el => {
    el.addEventListener('click', () => {
      window.location.href = el.getAttribute('data-href');
    });
    el.style.cursor = 'pointer';
  });

  // Back button behaviour
  document.querySelectorAll('[data-back]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.history.length > 1) {
        window.history.back();
      } else {
        window.location.href = el.getAttribute('data-back') || '../index.html';
      }
    });
  });

  // Glossary search
  const gInput = document.getElementById('glossary-input');
  if (gInput) {
    gInput.addEventListener('input', () => {
      const q = gInput.value.trim().toLowerCase();
      document.querySelectorAll('.glossary-entry').forEach(el => {
        const txt = el.textContent.toLowerCase();
        if (!q || txt.includes(q)) el.classList.remove('hide');
        else el.classList.add('hide');
      });
    });
  }

  // Chip filter (players/models)
  const chips = document.querySelectorAll('.chip[data-filter]');
  if (chips.length) {
    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        chips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        const f = chip.getAttribute('data-filter');
        document.querySelectorAll('[data-category]').forEach(card => {
          const cats = (card.getAttribute('data-category') || '').split(',');
          if (f === 'all' || cats.includes(f)) card.style.display = '';
          else card.style.display = 'none';
        });
      });
    });
  }
});
