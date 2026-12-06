export function initChapters(reduced: boolean): void {
  // Subtle Specular Sheen on Cards
  document.querySelectorAll<HTMLElement>('.sheen-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  // Smooth Reveals
  const revObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          revObs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.14 },
  );
  document.querySelectorAll('.reveal').forEach((el) => revObs.observe(el));

  // Chapter 1: Sequential Ingredient Sweep
  const sweepCard = document.getElementById('sweep-card');
  if (sweepCard) {
    const sweepObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          sweepCard.querySelectorAll<HTMLElement>('.sweep-tok').forEach((tok) => {
            const delay = Number(tok.dataset.delay || 0);
            setTimeout(() => {
              tok.classList.add(tok.dataset.kind === 'safe' ? 'safe-lit' : 'bad-lit');
            }, 280 + delay);
          });
          sweepObs.unobserve(e.target);
        });
      },
      { rootMargin: '0px 0px -18% 0px', threshold: 0.55 },
    );
    sweepObs.observe(sweepCard);
  }

  // Chapter 2: Scroll-Gliding M3 Switches
  const settingsCard = document.getElementById('settings-card');
  if (settingsCard) {
    const swObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          setTimeout(() => document.getElementById('ch-sw-1')?.classList.add('on'), 280);
          setTimeout(() => document.getElementById('ch-sw-2')?.classList.add('on'), 560);
          swObs.unobserve(e.target);
        });
      },
      { rootMargin: '0px 0px -18% 0px', threshold: 0.55 },
    );
    swObs.observe(settingsCard);
  }

  // Chapter 3: Deliberate Late Scroll Trigger
  const contribCard = document.getElementById('contrib-card');
  if (contribCard) {
    const contribObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const rail = document.getElementById('contrib-rail-fill') as HTMLElement | null;
          const badge = document.getElementById('contrib-badge');
          setTimeout(() => document.getElementById('cs-1')?.classList.add('done'), 460);
          setTimeout(() => {
            if (rail) rail.style.transform = 'scaleY(0.5)';
          }, 560);
          setTimeout(() => document.getElementById('cs-2')?.classList.add('done'), 940);
          setTimeout(() => {
            if (rail) rail.style.transform = 'scaleY(1)';
          }, 1040);
          setTimeout(() => document.getElementById('cs-3')?.classList.add('done'), 1420);
          setTimeout(() => {
            if (badge) {
              badge.className = 'pill p-safe contrib-badge';
              badge.textContent = badge.dataset.badgeDone || 'Analyzed';
            }
          }, 1720);
          contribObs.unobserve(e.target);
        });
      },
      { rootMargin: '0px 0px -24% 0px', threshold: 0.72 },
    );
    contribObs.observe(contribCard);
  }

  // Privacy Icons Stroke-Draw Reveal
  const privGrid = document.getElementById('privacy-grid');
  if (privGrid) {
    const privObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          privGrid.querySelectorAll('.priv-col').forEach((col, i) => {
            setTimeout(() => col.classList.add('drawn'), 180 + i * 160);
          });
          privObs.unobserve(e.target);
        });
      },
      { rootMargin: '0px 0px -16% 0px', threshold: 0.4 },
    );
    privObs.observe(privGrid);
  }

  // Offline Bento — Silk Cascade + Decompressed Size Count-Up
  const offlineGrid = document.getElementById('offline-grid');
  if (offlineGrid) {
    const offPills = Array.from(offlineGrid.querySelectorAll<HTMLElement>('.off-size'));
    const easeOutCubic = (t: number): number => 1 - Math.pow(1 - t, 3);

    if (reduced) {
      offlineGrid.classList.add('play');
    } else {
      offPills.forEach((pill) => {
        pill.textContent = `~${pill.dataset.start} MB`;
      });

      const offObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            offlineGrid.classList.add('play');

            const delays = [140, 230, 320, 410];
            offPills.forEach((pill, i) => {
              const startVal = Number(pill.dataset.start);
              const endVal = Number(pill.dataset.end);
              const duration = 1000;
              const delay = delays[i] ?? 140;

              setTimeout(() => {
                const t0 = performance.now();
                function tick(now: number): void {
                  const raw = Math.min(1, (now - t0) / duration);
                  const cur = Math.round(startVal + (endVal - startVal) * easeOutCubic(raw));
                  pill.textContent = `~${cur} MB`;
                  if (raw < 1) {
                    requestAnimationFrame(tick);
                  } else {
                    pill.textContent = `~${endVal} MB`;
                  }
                }
                requestAnimationFrame(tick);
              }, delay);
            });

            offObs.unobserve(entry.target);
          });
        },
        { threshold: 0.25 },
      );

      offObs.observe(offlineGrid);
    }
  }
}
