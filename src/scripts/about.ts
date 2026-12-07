export interface AboutController {
  isUnlocked: () => boolean;
  getUnlockScrollY: () => number;
  closeAboutEasterEgg: () => void;
}

export function initAbout(reduced: boolean): AboutController {
  const aboutShell = document.getElementById('about-shell');
  const circleE = document.getElementById('circle-e');
  const wavingIcon = document.getElementById('waving-icon');

  let unlockScrollY = 0;
  let suppressWaveUntil = 0;
  let isWaving = false;
  let justClosedFromClick = false;

  function stopWave(): void {
    wavingIcon?.classList.remove('animate-hand-once');
    isWaving = false;
  }

  function closeAboutEasterEgg(): void {
    if (!aboutShell || !aboutShell.classList.contains('unlocked')) return;
    suppressWaveUntil = performance.now() + 750;
    aboutShell.classList.remove('unlocked');
    if (circleE) circleE.setAttribute('aria-expanded', 'false');
  }

  function triggerWave(): void {
    if (
      !wavingIcon ||
      isWaving ||
      !aboutShell ||
      aboutShell.classList.contains('unlocked') ||
      performance.now() < suppressWaveUntil
    ) {
      return;
    }
    isWaving = true;
    wavingIcon.classList.add('animate-hand-once');
  }

  wavingIcon?.addEventListener('animationend', stopWave);

  if (aboutShell && circleE) {
    circleE.addEventListener('mouseenter', triggerWave);

    const aboutSpawnObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          aboutShell.classList.add('in');
          setTimeout(() => {
            if (!reduced) triggerWave();
          }, 850);
          aboutSpawnObs.unobserve(entry.target);
        });
      },
      { threshold: 0.2 },
    );
    aboutSpawnObs.observe(aboutShell);

    circleE.addEventListener('click', () => {
      if (justClosedFromClick || aboutShell.classList.contains('unlocked')) return;
      stopWave();

      unlockScrollY = window.scrollY;
      aboutShell.classList.add('unlocked');
      circleE.setAttribute('aria-expanded', 'true');
    });

    document.addEventListener(
      'click',
      () => {
        if (!aboutShell.classList.contains('unlocked')) return;
        justClosedFromClick = true;
        closeAboutEasterEgg();
        setTimeout(() => {
          justClosedFromClick = false;
        }, 0);
      },
      true,
    );

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && aboutShell.classList.contains('unlocked')) {
        closeAboutEasterEgg();
      }
    });
  }

  return {
    isUnlocked: () => Boolean(aboutShell?.classList.contains('unlocked')),
    getUnlockScrollY: () => unlockScrollY,
    closeAboutEasterEgg,
  };
}
