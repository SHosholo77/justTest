function createSpirals(p) {
  for (const spiral of spirals) {
    gsap.killTweensOf(spiral);
  }

  spirals = [];
  attempts = 0;

  const maxAttempts = 300;

  while (attempts < maxAttempts) {
    attempts++;

    const availableRadius = p.max(
      1,
      p.min(maxRadius, p.width / 2 - 1, p.height / 2 - 1)
    );

    const radius = p.random(p.min(minRadius, availableRadius), availableRadius);
    const x = p.random(radius, p.width - radius);
    const y = p.random(radius, p.height - radius);

    const overlaps = spirals.some((spiral) => {
      const dx = x - spiral.x;
      const dy = y - spiral.y;
      return Math.hypot(dx, dy) < radius + spiral.radius + padding;
    });

    if (overlaps) continue;

    const duration = p.random(4, 12);

    const spiral = {
      x,
      y,
      radius,
      rotation: p.random(p.TWO_PI),
      duration,
      baseX: x,
      baseY: y,
      drawX: x,
      drawY: y,
      followStrength,
      followSmoothness,
      rotationSpeed: p.TWO_PI / duration,
    };

    spirals.push(spiral);
  }

  for (const spiral of spirals) {
    gsap.to(spiral, {
      rotation: spiral.rotation + p.TWO_PI,
      duration: spiral.duration,
      repeat: -1,
      ease: "none",
    });
  }
}

function drawSpiral(spiral,p) {
  const { x, y, radius, rotation } = spiral;

  const turns = 3;
  const maxTheta = turns * p.TWO_PI;
  const effectiveRadius = radius * spiralSizeMultiplier;
  const b = effectiveRadius / maxTheta;
  const safeRounds = p.max(0.01, Number(rounds) || 0.04);

  const magicColor = p.color(`hsl(${Math.round(rgb.hue) % 360}, 100%, 60%)`);
  const spiralColor = rgbEnabled ? magicColor : p.color(spColor);

  const shadowCol = rgbEnabled
    ? magicColor
    : spShadowColor
    ? p.color(spShadowColor)
    : spiralColor;

  p.push();
  p.translate(x, y);
  p.rotate(rotation);

  p.noFill();
  p.stroke(spiralColor);
  p.strokeWeight(2);

  p.drawingContext.shadowColor = shadowCol.toString();
  p.drawingContext.shadowBlur = 3;

  p.beginShape();

  for (let t = 0; t <= maxTheta; t += safeRounds) {
    const r = b * t;
    const px = r * p.cos(t);
    const py = r * p.sin(t);
    p.vertex(px, py);
  }

  const endR = b * maxTheta;
  p.vertex(endR * p.cos(maxTheta), endR * p.sin(maxTheta));

  p.endShape();
  p.drawingContext.shadowBlur = 0;

  p.pop();
}