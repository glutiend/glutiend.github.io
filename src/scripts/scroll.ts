import type { AboutController } from './about';

function wrapWaveWords(node: Node): void {
  Array.from(node.childNodes).forEach((child) => {
    if (child.nodeType === 3) {
      const frag = document.createDocumentFragment();
      (child.textContent ?? '').split(/(\s+)/).forEach((p) => {
        if (!p) return;
        if (/^\s+$/.test(p)) {
          frag.appendChild(document.createTextNode(p));
        } else {
          const s = document.createElement('span');
          s.className = 'w-word';
          s.textContent = p;
          frag.appendChild(s);
        }
      });
      node.replaceChild(frag, child);
    } else if (child.nodeType === 1) {
      wrapWaveWords(child);
    }
  });
}

const clamp = (v: number, a = 0, b = 1): number => Math.min(b, Math.max(a, v));

export function initScroll(reduced: boolean, about: AboutController): void {
  const waveCopy = document.getElementById('wave-copy');
  if (waveCopy) wrapWaveWords(waveCopy);
  const waveWords = waveCopy ? Array.from(waveCopy.querySelectorAll<HTMLElement>('.w-word')) : [];

  const navbarEl = document.getElementById('navbar');
  const heroEl = document.getElementById('hero');
  const waveSec = document.getElementById('wave-section');
  const heroPhone = document.getElementById('hero-phone');
  const heroCopy = document.getElementById('hero-copy');
  const heroBloomStage = document.getElementById('hero-bloom-stage');

  const finaleSec = document.getElementById('download');
  const orb1 = document.getElementById('orb-1');
  const orb2 = document.getElementById('orb-2');
  const orb3 = document.getElementById('orb-3');

  let vh = window.innerHeight;
  let lockSy = 360;
  let ctaShowSy = 360;
  let finaleStartTop = vh * 0.6;
  let finaleEndTop = vh * 0.22;

  function measureLayout(): void {
    vh = window.innerHeight;
    if (heroEl && heroPhone) {
      const phoneTopDoc = heroEl.offsetTop + heroPhone.offsetTop;
      const phoneCenterDoc = phoneTopDoc + heroPhone.offsetHeight * 0.5;
      lockSy = Math.max(1, Math.min(400, phoneCenterDoc - vh * 0.5));
      ctaShowSy = Math.max(120, lockSy);
    }
    if (finaleSec) {
      const maxSy = Math.max(0, document.documentElement.scrollHeight - vh);
      const minFinaleTop = finaleSec.offsetTop - maxSy;
      finaleStartTop = Math.max(minFinaleTop + 120, vh * 0.6);
      finaleEndTop = Math.max(vh * 0.22, minFinaleTop + 20);
    }
  }

  let lastPhoneState = '';
  let lastHeroCopyState = '';
  let lastBloomHp = -1;
  let lastNavCtaVisible: boolean | null = null;
  let lastWaveP = -1;
  let lastFinaleP = -1;
  let lock = false;

  function onScroll(): void {
    lock = false;

    const sy = window.scrollY;

    if (about.isUnlocked() && Math.abs(sy - about.getUnlockScrollY()) > 6) {
      about.closeAboutEasterEgg();
    }

    const showNavCta = sy >= ctaShowSy;
    if (navbarEl && showNavCta !== lastNavCtaVisible) {
      lastNavCtaVisible = showNavCta;
      navbarEl.classList.toggle('show-cta', showNavCta);
    }

    if (reduced) return;

    const waveRect = waveSec && waveWords.length ? waveSec.getBoundingClientRect() : null;
    const finaleRect = finaleSec && orb1 && orb2 && orb3 ? finaleSec.getBoundingClientRect() : null;

    const hp = clamp(sy / lockSy);
    if (heroPhone) {
      const sc = 0.955 + hp * 0.045;
      const ty = (1 - hp) * 14;
      const stateKey = `${ty.toFixed(2)}|${sc.toFixed(4)}`;
      if (stateKey !== lastPhoneState) {
        lastPhoneState = stateKey;
        heroPhone.style.transform = `translate3d(0, ${ty.toFixed(2)}px, 0) scale(${sc.toFixed(4)})`;
      }
    }

    if (heroBloomStage && hp !== lastBloomHp) {
      lastBloomHp = hp;
      heroBloomStage.style.transform = `translate3d(0, 0, 0) scale(${(1 + hp * 0.08).toFixed(4)})`;
    }

    const copyTy = Math.min(sy, lockSy) * 0.1;
    const copyOp = clamp(1 - sy / Math.max(500, lockSy + 140), 0.25, 1);
    const copyKey = `${copyTy.toFixed(2)}|${copyOp.toFixed(3)}`;
    if (heroCopy && copyKey !== lastHeroCopyState) {
      lastHeroCopyState = copyKey;
      heroCopy.style.transform = `translate3d(0, ${copyTy.toFixed(2)}px, 0)`;
      heroCopy.style.opacity = copyOp.toFixed(3);
    }

    if (waveRect) {
      const p = clamp((vh * 0.8 - waveRect.top) / (waveRect.height * 0.72));
      if (p !== lastWaveP) {
        lastWaveP = p;
        const len = waveWords.length;
        for (let i = 0; i < len; i++) {
          const start = (i / len) * 0.78;
          const local = clamp((p - start) / 0.22);
          waveWords[i].style.opacity = (0.16 + local * 0.84).toFixed(2);
          waveWords[i].style.transform = `translateY(${((1 - local) * 3).toFixed(1)}px)`;
        }
      }
    }

    if (finaleRect && orb1 && orb2 && orb3) {
      const fp = clamp((finaleStartTop - finaleRect.top) / Math.max(1, finaleStartTop - finaleEndTop));
      if (fp !== lastFinaleP) {
        lastFinaleP = fp;
        orb1.style.transform = `translate3d(-50%, -50%, 0) scale(${(0.5 + fp * 0.92).toFixed(3)})`;
        orb1.style.opacity = (0.12 + fp * 0.72).toFixed(2);

        orb2.style.transform = `translate3d(${(-50 - fp * 30).toFixed(1)}%, ${(-50 - fp * 14).toFixed(1)}%, 0) scale(${(0.55 + fp * 0.82).toFixed(3)})`;
        orb2.style.opacity = (0.1 + fp * 0.74).toFixed(2);

        orb3.style.transform = `translate3d(${(-50 + fp * 30).toFixed(1)}%, ${(-50 + fp * 14).toFixed(1)}%, 0) scale(${(0.55 + fp * 0.85).toFixed(3)})`;
        orb3.style.opacity = (0.1 + fp * 0.74).toFixed(2);
      }
    }
  }

  function requestScrollUpdate(): void {
    if (!lock) {
      lock = true;
      requestAnimationFrame(onScroll);
    }
  }

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener(
    'resize',
    () => {
      measureLayout();
      requestScrollUpdate();
    },
    { passive: true },
  );
  window.addEventListener('load', () => {
    measureLayout();
    onScroll();
  });
  if (document.fonts && document.fonts.ready) {
    void document.fonts.ready.then(() => {
      measureLayout();
      onScroll();
    });
  }
  measureLayout();
  onScroll();
}
