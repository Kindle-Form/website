(() => {
  const diagram = document.querySelector('#kf-workflow-diagram');
  const canvas = diagram?.querySelector('canvas');
  const context = canvas?.getContext('2d');
  if (!context) return;

  const inputs = [...diagram.querySelectorAll('.kf-flow-inputs li')];
  const outcomes = [...diagram.querySelectorAll('.kf-flow-outcomes li')];
  const brand = diagram.querySelector('.kf-flow-brand');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  const totalDuration = 6_000;
  const inputTravel = 930;
  const outputTravel = 900;
  const outcomeHighlight = 750;
  const inputStarts = inputs.map((_, index) => 210 + index * 270);
  const outputStarts = outcomes.map((_, index) => (
    totalDuration - outputTravel - outcomeHighlight - (outcomes.length - 1 - index) * 450
  ));

  let routes = [];
  let elapsed = totalDuration;
  let frame;
  let highlights = [];

  function anchor(element, right, offset = 0) {
    return {
      x: element.offsetLeft + (right ? element.offsetWidth : 0),
      y: element.offsetTop + element.offsetHeight / 2 + offset,
    };
  }

  function measure() {
    const scale = devicePixelRatio || 1;
    canvas.width = Math.round(diagram.clientWidth * scale);
    canvas.height = Math.round(diagram.clientHeight * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
    context.lineCap = 'round';

    routes = [
      ...inputs.map((node, index) => ({
        from: anchor(node, true),
        to: anchor(brand, false, (index - (inputs.length - 1) / 2) * 8),
        color: '#497358',
        start: inputStarts[index],
        duration: inputTravel,
      })),
      ...outcomes.map((node, index) => ({
        from: anchor(brand, true, (index - (outcomes.length - 1) / 2) * 10),
        to: anchor(node, false),
        color: '#bd581e',
        start: outputStarts[index],
        duration: outputTravel,
      })),
    ];
    draw();
  }

  function routePoint({ from, to }, progress) {
    const eased = progress * progress * (3 - 2 * progress);
    return {
      x: from.x + (to.x - from.x) * progress,
      y: from.y + (to.y - from.y) * eased,
    };
  }

  function stroke(route, progress, opacity) {
    const segments = Math.ceil(progress * 24);
    context.beginPath();
    context.moveTo(route.from.x, route.from.y);
    for (let index = 1; index <= segments; index++) {
      const point = routePoint(route, progress * index / segments);
      context.lineTo(point.x, point.y);
    }
    context.globalAlpha = opacity;
    context.strokeStyle = route.color;
    context.stroke();
    context.globalAlpha = 1;
  }

  function draw() {
    context.clearRect(0, 0, diagram.clientWidth, diagram.clientHeight);
    context.lineWidth = 1.5;
    for (const route of routes) {
      const progress = Math.min(1, (elapsed - route.start) / route.duration);
      if (progress < 1) stroke(route, 1, 0.22);
      if (progress <= 0) continue;
      stroke(route, progress, 1);
      if (progress < 1) {
        const tip = routePoint(route, progress);
        context.beginPath();
        context.arc(tip.x, tip.y, 3.5, 0, Math.PI * 2);
        context.fillStyle = route.color;
        context.fill();
      }
    }
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = undefined;
    highlights.forEach((animation) => animation.cancel());
    highlights = [];
  }

  function restart() {
    stop();
    if (reducedMotion.matches) return;

    highlights = [
      ...inputs.map((node, index) => node.animate(
        [{ boxShadow: '0 0 0 3px #49735855' }, { boxShadow: '0 2px 4px #173b2510' }],
        { delay: inputStarts[index], duration: 450, easing: 'ease-out' },
      )),
      brand.animate(
        [
          { transform: 'scale(1)', boxShadow: '0 0 0 .42rem #f5c89835' },
          { transform: 'scale(1.07)', boxShadow: '0 0 0 .72rem #f5c89885' },
          { transform: 'scale(1)', boxShadow: '0 0 0 .42rem #f5c89835' },
        ],
        { delay: 2_040, duration: 1_080, easing: 'ease-in-out' },
      ),
      ...outcomes.map((node, index) => node.animate(
        [{ boxShadow: '0 0 0 4px #bd581e66' }, { boxShadow: '0 2px 4px #173b2510' }],
        { delay: outputStarts[index] + outputTravel, duration: outcomeHighlight, easing: 'ease-out' },
      )),
    ];

    elapsed = 0;
    draw();
    const startedAt = performance.now();

    function tick(timestamp) {
      elapsed = Math.min(totalDuration, Math.max(0, timestamp - startedAt));
      if (elapsed === totalDuration) {
        restart();
        return;
      }
      draw();
      frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
  }

  function syncMotion() {
    if (reducedMotion.matches) {
      stop();
      elapsed = totalDuration;
      draw();
    } else {
      restart();
    }
  }

  new ResizeObserver(measure).observe(diagram);
  measure();
  syncMotion();
  reducedMotion.addEventListener('change', syncMotion);
})();
