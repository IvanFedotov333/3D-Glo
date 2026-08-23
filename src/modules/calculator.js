import { animate } from "./helpers";
const calc = (price = 100) => {
  const calcBlock = document.querySelector(".calc-block");
  const calcType = document.querySelector(".calc-type");
  const calcSquare = document.querySelector(".calc-square");
  const calcCount = document.querySelector(".calc-count");
  const calcDays = document.querySelector(".calc-day");
  const calcTotal = document.getElementById("total");
  let animationId = null;

  const countCalc = () => {
    const calcTypeValue = +calcType.options[calcType.selectedIndex].value;
    const calcSquareValue = calcSquare.value;

    let totalValue = 0;
    let calcCountValue = 1;
    let calcDayValue = 1;

    if (calcCount.value > 1) {
      calcCountValue += +calcCount.value / 10;
    }

    if (calcDays.value && calcDays.value < 5) {
      calcDayValue = 2;
    } else if (calcDays.value && calcDays.value < 10) {
      calcDayValue = 1.5;
    }

    if (calcType.value && calcSquare.value) {
      totalValue =
        price * calcTypeValue * calcSquareValue * calcCountValue * calcDayValue;
    } else {
      totalValue = 0;
    }
    animateTotal(totalValue);
  };
  const animateTotal = (target) => {
    if (animationId !== null) {
      cancelAnimationFrame(animationId);
    }

    const targetValue = Math.round(target);
    const duration = 500;

    animationId = animate({
      duration,
      timing(timeFraction) {
        return timeFraction;
      },
      draw(progress) {
        const current = Math.round(targetValue * progress);
        calcTotal.textContent = current;
      },
    });
  };
  calcBlock.addEventListener("input", (e) => {
    if (
      e.target === calcType ||
      e.target === calcSquare ||
      e.target === calcCount ||
      e.target === calcDays
    ) {
      countCalc();
    }
  });
};
export default calc;
