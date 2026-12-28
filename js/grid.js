// js/grid.js
function Grid(p) {
  const columns = p.ceil((p.width + GAP) / STEP);
  const rows = p.ceil((p.height + GAP) / STEP);

  const gridWidth = columns * SIZE + (columns - 1) * GAP;
  const gridHeight = rows * SIZE + (rows - 1) * GAP;

  const offsetX = (p.width - gridWidth) / 2;
  const offsetY = (p.height - gridHeight) / 2;

  const boxColor = p.color("rgba(0, 0, 0, 0.96)");

  p.noStroke();
  p.fill(boxColor);

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++) {
      const x = offsetX + col * STEP;
      const y = offsetY + row * STEP;
      p.rect(x, y, SIZE, SIZE);
    }
  }
}