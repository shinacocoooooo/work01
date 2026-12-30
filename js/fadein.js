const fadeinObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      const fadeinItem = entry.target;
      const delay = index * 300;
      setTimeout(() => {
        const fadeinAnimation = () => {
          const keyframes = {
            opacity: [0, 1],
            transform: [`translate(0, 30px)`, `translate(0, 0)`]
          };
          const options = {
            duration: 1000,
            easing: "ease",
            fill: "forwards"
          };
          fadeinItem.animate(keyframes, options);
        };
        fadeinAnimation();
      }, delay);
      observer.unobserve(fadeinItem);
    }
  });
});

document.querySelectorAll(".fadein-animation").forEach(fadeinItem => {
	fadeinItem.style.opacity = 0
  fadeinObserver.observe(fadeinItem);
});