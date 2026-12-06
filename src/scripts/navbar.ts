export function initNavbar(): void {
  const langBtn = document.getElementById('lang-btn');
  const langMenu = document.getElementById('lang-menu') as (HTMLElement & { inert: boolean }) | null;
  if (!langBtn || !langMenu) return;

  function setLangMenu(open: boolean): void {
    langMenu!.classList.toggle('open', open);
    langMenu!.inert = !open;
    langBtn!.setAttribute('aria-expanded', String(open));
  }

  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setLangMenu(!langMenu.classList.contains('open'));
  });

  document.addEventListener('click', () => {
    if (langMenu.classList.contains('open')) setLangMenu(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && langMenu.classList.contains('open')) {
      setLangMenu(false);
      langBtn.focus();
    }
  });
}
