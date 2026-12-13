// Third-party styles
import '@fortawesome/fontawesome-free/css/all.min.css';
import 'swiper/css';

// Application styles
import '../css/main.css';

// Components
import { renderHeader } from './components/header.js';
import { renderFooter } from './components/footer.js';
import { initNavigation } from './components/navigation.js';
import { initMegaMenu } from './components/mega-menu.js';
import { initAuthModal } from './components/auth-modal.js';
import { initHeroSlider } from './components/hero-slider.js';
import { initPlacementSlider } from './components/placement-slider.js';
// Theme
import { initTheme } from './components/theme.js';

function initApp() {
  // Initialize Components
  renderHeader();
  renderFooter();
  initNavigation();
  initMegaMenu();
  initAuthModal();
  initHeroSlider();
  initPlacementSlider();

  // Initialize Theme
  initTheme();
}

initApp();
