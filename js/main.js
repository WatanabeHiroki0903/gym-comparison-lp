/**
 * 横浜不用品回収ガイド — 比較LP
 */

document.addEventListener('DOMContentLoaded', () => {
  initFAQ();
  initStickyCTA();
  initSmoothScroll();
  initFadeIn();
  initCountUp();
});

/**
 * FAQ アコーディオン
 */
function initFAQ() {
  const items = document.querySelectorAll('.faq__item');
  items.forEach(item => {
    const btn = item.querySelector('.faq__q');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      // 他を閉じる
      items.forEach(i => {
        i.classList.remove('is-open');
        const b = i.querySelector('.faq__q');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
      // クリックしたものを開閉
      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/**
 * 追従CTA（モバイル）
 * FVを過ぎたら表示、フッターCTA付近で非表示
 */
function initStickyCTA() {
  const stickyCta = document.getElementById('stickyCta');
  if (!stickyCta) return;

  const hero = document.querySelector('.hero');
  const finalCta = document.querySelector('.final-cta');
  if (!hero) return;

  let heroVisible = true;
  let finalVisible = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.target === hero) {
        heroVisible = entry.isIntersecting;
      }
      if (entry.target === finalCta) {
        finalVisible = entry.isIntersecting;
      }
    });

    if (!heroVisible && !finalVisible) {
      stickyCta.classList.add('is-visible');
    } else {
      stickyCta.classList.remove('is-visible');
    }
  }, { threshold: 0.1 });

  observer.observe(hero);
  if (finalCta) observer.observe(finalCta);
}

/**
 * スムーズスクロール（アンカーリンク）
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/**
 * スクロール フェードインアニメーション
 */
function initFadeIn() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fadeEls = document.querySelectorAll('.fade-in');
  if (fadeEls.length === 0) return;

  if (prefersReduced) {
    fadeEls.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  fadeEls.forEach(el => fadeObserver.observe(el));
}

/**
 * カウントアップアニメーション（数字を0から目標値まで増加）
 */
function initCountUp() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length === 0) return;

  if (prefersReduced) {
    counters.forEach(el => {
      el.textContent = el.dataset.count;
    });
    return;
  }

  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        countObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  counters.forEach(el => countObserver.observe(el));
}

function animateCount(el) {
  const target = parseInt(el.dataset.count, 10);
  const duration = 1200;
  let start = null;

  function update(now) {
    if (start === null) start = now;
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.max(0, Math.round(eased * target));

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = target;
    }
  }

  requestAnimationFrame(update);
}
