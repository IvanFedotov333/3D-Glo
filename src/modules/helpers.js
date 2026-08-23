export const animate = ({ timing, draw, duration }) => {
  let start = performance.now();
  let animationId;

  function frame(time) {
    let timeFraction = (time - start) / duration;
    if (timeFraction > 1) timeFraction = 1;

    let progress = timing(timeFraction);
    draw(progress);

    if (timeFraction < 1) {
      animationId = requestAnimationFrame(frame);
    }
  }
  animationId = requestAnimationFrame(frame);
  return animationId;
};
