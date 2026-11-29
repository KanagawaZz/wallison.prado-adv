import { Header } from './components/Header.js';
import { Hero } from './components/Hero.js';
import { TrustBar } from './components/TrustBar.js';
import { About } from './components/About.js';
import { PracticeAreas } from './components/PracticeAreas.js';
import { HowItWorks } from './components/HowItWorks.js';
import { FAQ } from './components/FAQ.js';
import { FinalCTA } from './components/FinalCTA.js';
import { Footer } from './components/Footer.js';
import { WhatsAppButton } from './components/WhatsAppButton.js';

import { lawyer } from './data/lawyer.js';
import { siteConfig } from './data/siteConfig.js';
import { navigation } from './data/navigation.js';
import { trustBadges } from './data/trustBadges.js';
import { practiceAreas } from './data/practiceAreas.js';
import { steps } from './data/steps.js';
import { faq } from './data/faq.js';

import { applySeo } from './utils/seo.js';
import { initHeroTimeline } from './utils/heroTimeline.js';
import { initScrollAnimations, initAboutLight } from './utils/scrollAnimations.js';
import { init3DEffects } from './utils/tilt3d.js';
import { initConsent } from './utils/consent.js';

// Aplica SEO dinâmico
applySeo(siteConfig, lawyer);

const app = document.querySelector('#app');

// Ordem estrita: Hero → TrustBar → About → PracticeAreas → HowItWorks → FAQ → FinalCTA → Footer
app.innerHTML = `
  ${Header({ navigation, siteConfig, lawyer })}
  <main>
    ${Hero({ lawyer, siteConfig })}
    ${TrustBar({ trustBadges })}
    ${About({ lawyer, siteConfig })}
    ${PracticeAreas({ practiceAreas, siteConfig })}
    ${HowItWorks({ steps, siteConfig })}
    ${FAQ({ faq, siteConfig })}
    ${FinalCTA({ siteConfig, lawyer })}
  </main>
  ${Footer({ lawyer, siteConfig })}
  ${WhatsAppButton({ siteConfig })}
`;
// Apply losango option based on URL parameter
const losangoParam = new URLSearchParams(window.location.search).get('losango');
if (losangoParam === '2') {
  const losangoWrapper = document.getElementById('heroLosangoWrapper');
  losangoWrapper?.classList.add('option-2');
}

// O filme do hero sobe por trás do header: expõe a altura real dele (que muda com a
// largura da tela, quando o menu vai para uma segunda linha) como --header-h
const siteHeader = document.querySelector('.site-header');
if (siteHeader) {
  const syncHeaderHeight = () =>
    document.documentElement.style.setProperty('--header-h', `${siteHeader.offsetHeight}px`);
  syncHeaderHeight();
  if ('ResizeObserver' in window) new ResizeObserver(syncHeaderHeight).observe(siteHeader);
}

// Inicialização orquestrada
initHeroTimeline();
initScrollAnimations();
initAboutLight();
init3DEffects();
initConsent(siteConfig);
