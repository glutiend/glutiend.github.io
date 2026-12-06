import { initTheme } from './theme';
import { initNavbar } from './navbar';
import { initScanner } from './scanner';
import { initVerdicts } from './verdicts';
import { initChapters } from './chapters';
import { initFaq } from './faq';
import { initAbout } from './about';
import { initScroll } from './scroll';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

initTheme();
initNavbar();
initScanner(reduced);
initVerdicts();
initChapters(reduced);
initFaq();

const aboutController = initAbout(reduced);
initScroll(reduced, aboutController);
