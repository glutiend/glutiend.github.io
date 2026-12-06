import type { VerdictKey, VerdictMap } from '../i18n/schema';

export function initVerdicts(): void {
  const section = document.getElementById('verdicts');
  const rawJson = section?.dataset.verdicts;
  if (!rawJson) return;

  let verdictData: VerdictMap;
  try {
    verdictData = JSON.parse(rawJson) as VerdictMap;
  } catch {
    return;
  }

  const pvBody = document.getElementById('pv-body');
  const pvCircle = document.getElementById('pv-circle');
  const pvStatus = document.getElementById('pv-status');
  const pvProduct = document.getElementById('pv-product');
  const pvVerdict = document.getElementById('pv-verdict');
  const pvIngredients = document.getElementById('pv-ingredients');
  const pvLactoseCard = document.getElementById('pv-lactose');
  const pvLactoseText = document.getElementById('pv-lactose-text');
  const previewAura = document.getElementById('preview-aura');

  if (
    !pvBody ||
    !pvCircle ||
    !pvStatus ||
    !pvProduct ||
    !pvVerdict ||
    !pvIngredients ||
    !pvLactoseCard ||
    !pvLactoseText ||
    !previewAura
  ) {
    return;
  }

  let currentVerdict: VerdictKey = 'safe';
  let switchTimer: ReturnType<typeof setTimeout> | undefined;
  const trafficRows = document.querySelectorAll<HTMLButtonElement>('.traffic-row[data-verdict]');

  trafficRows.forEach((row) => {
    row.addEventListener('click', () => {
      const key = row.dataset.verdict as VerdictKey | undefined;
      if (!key || key === currentVerdict) return;

      const d = verdictData[key];
      if (!d) return;

      currentVerdict = key;
      trafficRows.forEach((r) => {
        const isActive = r === row;
        r.classList.toggle('active', isActive);
        r.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });

      clearTimeout(switchTimer);
      pvBody.classList.add('switching');
      previewAura.style.background = d.bg;

      switchTimer = setTimeout(() => {
        pvCircle.style.background = d.bg;
        pvCircle.style.color = d.solid;
        pvCircle.innerHTML = `<span translate="no" style="--icon: url('${d.iconPath}'); font-size: 36px;" class="svg-icon" aria-hidden="true"></span>`;
        pvStatus.style.color = d.solid;
        pvStatus.textContent = d.status;
        pvProduct.textContent = d.product;
        pvVerdict.textContent = d.verdict;
        pvIngredients.innerHTML = d.ingredientsHtml;

        if (d.lactose) {
          pvLactoseText.textContent = d.lactose;
          pvLactoseCard.classList.remove('is-hidden');
        } else {
          pvLactoseCard.classList.add('is-hidden');
        }

        requestAnimationFrame(() => {
          pvBody.classList.remove('switching');
        });
      }, 165);
    });
  });
}
