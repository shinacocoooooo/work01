// JavaScript Document
const openObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      const openItem = entry.target;
      const delay = index * 200; 
      setTimeout(() => {
        const fadeinAnimation = () => {
          const keyframes = [
            {
              opacity: 0,
              transform: "scale(0)" 
            },
            {
              opacity: 1,
              transform: "scale(1)"
            }
          ];
          const options = {
            duration: 1000,
            easing: "ease",
            fill: "forwards"
          };
          openItem.animate(keyframes, options);
        };
        fadeinAnimation();
      }, delay);
      observer.unobserve(openItem);
    }
  });
}, {
  threshold: 0.5 // 50%の表示が交差したときに発火
});

document.querySelectorAll(".open-animation").forEach(openItem => {
	openItem.style.opacity = 0
  openObserver.observe(openItem);
});