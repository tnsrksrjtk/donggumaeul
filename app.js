// 동구마을 포트폴리오 — 작품 크게 보기
(function () {
  const box = document.getElementById('lightbox');
  const img = document.getElementById('lbImg');
  const cap = document.getElementById('lbCap');
  const close = document.getElementById('lbClose');

  function open(src, title) {
    img.src = src;
    img.alt = title.replace(/<[^>]+>/g, '');
    cap.textContent = img.alt;
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    close.focus();
  }

  function shut() {
    box.hidden = true;
    img.src = '';
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.card').forEach(function (card) {
    card.addEventListener('click', function () {
      open(card.dataset.img, card.dataset.title || '');
    });
  });

  close.addEventListener('click', shut);
  box.addEventListener('click', function (e) {
    if (e.target === box) shut();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !box.hidden) shut();
  });
})();
