(() => {
  if ('IntersectionObserver' in window) {
    const chart = document.querySelector('.kf-chart');
    const steps = document.querySelector('.kf-steps');
    const stepItems = [...steps.children];
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.intersectionRatio < 0.15) continue;
        entry.target.classList.add('kf-in-view');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.15 });

    stepItems.forEach((step, index) => {
      step.style.setProperty('--kf-step-delay', `${index * 160}ms`);
    });
    chart.classList.add('kf-observed');
    steps.classList.add('kf-observed');
    for (const element of [chart, steps, ...stepItems]) observer.observe(element);
  }

  for (const example of document.querySelectorAll('.kf-disclosure')) {
    let wasOpen = example.open;
    example.addEventListener('toggle', () => {
      if (example.open === wasOpen) return;
      wasOpen = example.open;
      example.classList.toggle('kf-opening', example.open);
    });
  }

  const helpSection = document.querySelector('#kf-help');
  const helpItems = helpSection
    ? [...helpSection.querySelectorAll('.kf-disclosure')]
    : [];
  const autoInterval = 5_000;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  if (helpItems.length > 1 && !reducedMotion.matches) {
    let activeIndex = Math.max(0, helpItems.findIndex((item) => item.open));
    let pauseUntil = 0;
    let timer;

    function advanceHelpDisclosure() {
      if (Date.now() < pauseUntil) return;
      activeIndex = (activeIndex + 1) % helpItems.length;
      helpItems[activeIndex].open = true;
    }

    function startHelpRotation() {
      if (timer) return;
      timer = setInterval(advanceHelpDisclosure, autoInterval);
    }

    function stopHelpRotation() {
      clearInterval(timer);
      timer = undefined;
    }

    helpSection.addEventListener('click', (event) => {
      if (!event.target.closest('.kf-disclosure summary')) return;
      pauseUntil = Date.now() + autoInterval * 3;
      queueMicrotask(() => {
        const openIndex = helpItems.findIndex((item) => item.open);
        if (openIndex >= 0) activeIndex = openIndex;
      });
    });

    reducedMotion.addEventListener('change', () => {
      if (reducedMotion.matches) stopHelpRotation();
      else if (helpSection.getBoundingClientRect().bottom > 0
        && helpSection.getBoundingClientRect().top < window.innerHeight) {
        startHelpRotation();
      }
    });

    if ('IntersectionObserver' in window) {
      const helpObserver = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) startHelpRotation();
          else stopHelpRotation();
        }
      }, { threshold: 0.25 });
      helpObserver.observe(helpSection);
    } else {
      startHelpRotation();
    }
  }
})();
