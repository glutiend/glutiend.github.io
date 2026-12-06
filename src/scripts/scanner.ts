const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

export function initScanner(reduced: boolean): void {
  const heroEl = document.getElementById('hero');
  let hoverOutTimer: ReturnType<typeof setTimeout> | undefined;

  function enterHeroCta(): void {
    clearTimeout(hoverOutTimer);
    heroEl?.classList.add('cta-hover');
  }

  function leaveHeroCta(): void {
    hoverOutTimer = setTimeout(() => {
      heroEl?.classList.remove('cta-hover');
    }, 30);
  }

  document.querySelectorAll('#hero-cta-row a').forEach((btn) => {
    btn.addEventListener('mouseenter', enterHeroCta);
    btn.addEventListener('mouseleave', leaveHeroCta);
    btn.addEventListener('focus', enterHeroCta);
    btn.addEventListener('blur', leaveHeroCta);
  });

  const fullScannerContainer = document.getElementById('full-scanner-container');
  const frontUI = document.getElementById('front-ui');
  const successOverlay = document.getElementById('success-overlay');
  const scannerLaser = document.getElementById('scanner-laser') as HTMLElement | null;
  const barcodeWrapper = document.getElementById('dynamic-barcode-wrapper');
  const barcodeLinesContainer = document.getElementById('dynamic-barcode-lines');

  let isScannerVisible = false;
  let sequenceId = 0;

  function generateAestheticBarcode(): void {
    if (!barcodeLinesContainer) return;
    const pattern = [2, 1, 2, 3, 1, 4, 2, 2, 2, 1, 2, 4, 2, 1, 3, 2, 1, 2];
    let x = 0;
    const rects = pattern
      .map((w) => {
        const bw = w * 1.5;
        const rect = `<rect x="${x}" y="0" width="${bw}" height="28" rx="0.8" fill="#141923"/>`;
        x += bw + 2;
        return rect;
      })
      .join('');
    const totalW = x - 2;
    barcodeLinesContainer.innerHTML = `<svg width="${totalW}" height="28" viewBox="0 0 ${totalW} 28" aria-hidden="true">${rects}</svg>`;
  }

  async function runFullScannerSequence(): Promise<void> {
    if (!successOverlay || !frontUI || !scannerLaser || !barcodeWrapper) return;
    const currentSeq = ++sequenceId;
    let isFirstScan = true;

    while (isScannerVisible && currentSeq === sequenceId) {
      successOverlay.classList.remove('show-success-overlay');
      frontUI.classList.remove('dim-front-ui');
      scannerLaser.style.transition = 'none';
      scannerLaser.style.top = '12%';
      scannerLaser.style.opacity = '0';

      const waitTime = isFirstScan ? 500 : 1500;
      await sleep(waitTime);

      if (!isScannerVisible || currentSeq !== sequenceId) break;
      isFirstScan = false;

      generateAestheticBarcode();
      barcodeWrapper.classList.add('barcode-visible');

      await sleep(800);
      if (!isScannerVisible || currentSeq !== sequenceId) break;

      scannerLaser.style.transition = 'top 0.7s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.1s';
      scannerLaser.style.opacity = '1';
      scannerLaser.style.top = '86%';

      await sleep(700);
      if (!isScannerVisible || currentSeq !== sequenceId) break;

      scannerLaser.style.opacity = '0';
      frontUI.classList.add('dim-front-ui');
      successOverlay.classList.add('show-success-overlay');

      setTimeout(() => {
        if (currentSeq === sequenceId) barcodeWrapper.classList.remove('barcode-visible');
      }, 300);

      await sleep(3500);
      if (!isScannerVisible || currentSeq !== sequenceId) break;

      successOverlay.classList.remove('show-success-overlay');
      frontUI.classList.remove('dim-front-ui');
    }
  }

  const scannerObserver = new IntersectionObserver(
    (entries) => {
      if (reduced) return;
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          isScannerVisible = true;
          void runFullScannerSequence();
        } else {
          isScannerVisible = false;
          sequenceId++;
          successOverlay?.classList.remove('show-success-overlay');
          frontUI?.classList.remove('dim-front-ui');
          barcodeWrapper?.classList.remove('barcode-visible');
          if (scannerLaser) {
            scannerLaser.style.opacity = '0';
            scannerLaser.style.transition = 'none';
            scannerLaser.style.top = '12%';
          }
        }
      });
    },
    { threshold: 0.8 },
  );

  if (fullScannerContainer) {
    scannerObserver.observe(fullScannerContainer);
    generateAestheticBarcode();
  }
}
