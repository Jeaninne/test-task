import { initNavPanel } from "./components/nav-panel";
import { initProductsAccordion } from "./components/products";
import { initFeaturesToggle } from "./components/features";
import { initUseCasesCarousel } from "./components/use-cases";
import { initPartners } from "./components/partners";

document.addEventListener("DOMContentLoaded", function () {
  initProductsAccordion();
  initNavPanel();
  initFeaturesToggle();
  initUseCasesCarousel();
  initPartners();
});
