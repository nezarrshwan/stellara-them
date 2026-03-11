(function () {
  const toggle = document.querySelector('[data-mobile-nav-toggle]');
  const mobileNav = document.querySelector('[data-mobile-nav]');
  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => mobileNav.classList.toggle('is-open'));
  }

  document.querySelectorAll('[data-rotate]').forEach((el) => {
    const children = Array.from(el.children);
    if (children.length < 2) return;
    let index = 0;
    children.forEach((child, i) => child.style.display = i === 0 ? 'inline' : 'none');
    setInterval(() => {
      children[index].style.display = 'none';
      index = (index + 1) % children.length;
      children[index].style.display = 'inline';
    }, 2800);
  });

  document.querySelectorAll('[data-countdown]').forEach((block) => {
    const output = block.querySelector('[data-countdown-output]');
    if (!output) return;
    const deadline = new Date(block.getAttribute('data-countdown')).getTime();
    const update = () => {
      const now = Date.now();
      const diff = deadline - now;
      if (diff <= 0) {
        output.textContent = 'انتهى العرض';
        return;
      }
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);
      output.textContent = [d, h, m, s].map(v => String(v).padStart(2, '0')).join(' : ');
    };
    update();
    setInterval(update, 1000);
  });
})();

(function(){document.querySelectorAll('.product-gallery').forEach(function(g){const main=g.querySelector('.product-gallery__main img');if(!main)return;g.querySelectorAll('[data-gallery-thumb] img').forEach(function(img){img.addEventListener('click',function(){main.src=img.src;});});});})();
