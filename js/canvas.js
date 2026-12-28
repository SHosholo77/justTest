const bgSketch = (p) => {
  p.setup = () => {
   p.createCanvas(p.windowWidth, p.windowHeight,canvasBg);
    p.frameRate(60);
    canvasWidth = p.width;
    canvasHeight = p.height;
    createSpirals(p);
  };

  p.draw = () => {
    canvasWidth = p.width;
    canvasHeight = p.height;
    p.background(bgColor);

    const safeDelta = Math.min(p.deltaTime || 16.67, 50);
    const frameFactor = Math.min(safeDelta / 16.67, 3);

    if (roundsEnable) {
      const xEffect = p.map(p.mouseX, 0, p.width, 0.01, 2);
      const yEffect = p.map(p.mouseY, 0, p.height, 0.01, 2);
      targetRounds = (xEffect + yEffect) / 2;
      rounds = p.lerp(rounds, targetRounds, roundsSmoothness);
    } else if (customRounds !== null) {
      rounds = customRounds;
    } else {
      rounds = 0.04;
    }

    for (const spiral of spirals) {
      let targetX = spiral.baseX;
      let targetY = spiral.baseY;

      if (rgbEnabled) {
        targetX += (p.mouseX - spiral.baseX) * spiral.followStrength;
        targetY += (p.mouseY - spiral.baseY) * spiral.followStrength;
      }

      const smoothing = 1 - Math.pow(1 - spiral.followSmoothness, frameFactor);
      spiral.drawX += (targetX - spiral.drawX) * smoothing;
      spiral.drawY += (targetY - spiral.drawY) * smoothing;

      if (Math.hypot(targetX - spiral.drawX, targetY - spiral.drawY) < 0.01) {
        spiral.drawX = targetX;
        spiral.drawY = targetY;
      }

      drawSpiral(spiral,p, {
        ...spiral,
        x: spiral.drawX,
        y: spiral.drawY,
      });
    }

    Grid(p);
  };

  p.windowResized = () => {
    p.resizeCanvas(p.windowWidth, p.windowHeight);
    canvasWidth = p.width;
    canvasHeight = p.height;
    createSpirals(p);
  };
};

const bgCanvasInstance = new p5(bgSketch);