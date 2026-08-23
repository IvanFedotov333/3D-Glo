import { animate } from "./helpers";
const modal = () => {
  const popupBtn = document.querySelectorAll(".popup-btn");
  const popupMenu = document.querySelector(".popup");

  const isMobile = () => window.innerWidth < 768;

  const animatedModal = () => {
    popupMenu.style.display = "block";
    popupMenu.style.opacity = "0";
    if (isMobile()) {
      popupMenu.style.opacity = "1";
      return;
    }

    animate({
      duration: 200,
      timing(timeFraction) {
        return timeFraction;
      },
      draw(progress) {
        popupMenu.style.opacity = progress;
      },
    });
  };

  popupBtn.forEach((btn) => {
    btn.addEventListener("click", animatedModal);
  });

  popupMenu.addEventListener("click", (e) => {
    if (
      !e.target.closest(".popup-content") ||
      e.target.classList.contains("popup-close")
    ) {
      popupMenu.style.display = "none";
    }
  });
};

export default modal;
