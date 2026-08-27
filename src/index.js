import timer from "./modules/timer";
import toggleMenu from "./modules/menu";
import modal from "./modules/modal";
import smoothScroll from "./modules/scroll";
import inputValidation from "./modules/validation";
import tabs from "./modules/tabs";
import slider from "./modules/slider";
import swiperCarousel from "./modules/swiper";
import calc from "./modules/calculator";
import sendForm from "./modules/sendForm";

timer("21 december 2026");
toggleMenu();
modal();
inputValidation();
tabs();
slider({
  sliderBlock: ".portfolio-content",
  slides: ".portfolio-item",
  dotsContainer: ".portfolio-dots",
  activeSlideClass: "portfolio-item-active",
  activeDotClass: "dot-active",
  dotClass: "dot",
});
swiperCarousel();
const scrollButton = document.querySelector('a[href="#service-block"]');
scrollButton.addEventListener("click", (e) => {
  e.preventDefault();
  const target = document.getElementById("service-block");
  if (target) smoothScroll(target);
});
calc(100);
sendForm({
  formId: "form1",
  someElem: [
    {
      type: "block",
      id: "total",
    },
  ],
});
sendForm({ formId: "modalForm" });
sendForm({ formId: "contactForm" });
