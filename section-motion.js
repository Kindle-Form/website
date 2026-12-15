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
})();
