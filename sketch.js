let texts = [];
let dragging = null;
let offsetX, offsetY;
let input;
let addBtn;

function setup() {
  createCanvas(windowWidth, windowHeight);

  input = createInput('');
  input.position(20, 20);
  input.size(300, 36);
  input.style('font-size', '16px');
  input.style('padding', '4px 10px');
  input.style('border', '2px solid #555');
  input.style('border-radius', '6px');
  input.style('background', '#1a1a1a');
  input.style('color', '#fff');
  input.style('outline', 'none');

  addBtn = createButton('Adicionar');
  addBtn.position(330, 20);
  addBtn.size(100, 44);
  addBtn.style('font-size', '15px');
  addBtn.style('background', '#00cc66');
  addBtn.style('color', '#000');
  addBtn.style('border', 'none');
  addBtn.style('border-radius', '6px');
  addBtn.style('cursor', 'pointer');
  addBtn.mousePressed(addText);

  // Also add on Enter
  input.elt.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addText();
  });
}

function draw() {
  background(20);

  // Guide line below input bar
  stroke(60);
  strokeWeight(1);
  line(0, 72, width, 72);

  // Draw all text objects
  noStroke();
  for (let t of texts) {
    // Highlight if being dragged
    if (t === dragging) {
      fill(255, 220, 0, 30);
      noStroke();
      rect(t.x - 6, t.y - t.size - 4, textWidth(t.str) + 12, t.size + 12, 4);
      stroke(255, 220, 0, 120);
      strokeWeight(1);
      noFill();
      rect(t.x - 6, t.y - t.size - 4, textWidth(t.str) + 12, t.size + 12, 4);
    }

    noStroke();
    fill(t.col);
    textSize(t.size);
    textFont('monospace');
    text(t.str, t.x, t.y);
  }

  // Hint
  fill(80);
  noStroke();
  textSize(12);
  textFont('monospace');
  text('Escreve um texto e carrega em Adicionar. Arrasta os textos para movê-los.', 20, height - 16);
}

function addText() {
  const val = input.value().trim();
  if (val === '') return;

  const sz = int(random(20, 48));
  texts.push({
    str: val,
    x: random(40, width - 200),
    y: random(100, height - 60),
    size: sz,
    col: color(random(120, 255), random(120, 255), random(120, 255)),
  });

  input.value('');
  input.elt.focus();
}

function mousePressed() {
  // Ignore clicks on the input/button area
  if (mouseY < 72) return;

  // Iterate in reverse so topmost (last drawn) is picked first
  for (let i = texts.length - 1; i >= 0; i--) {
    const t = texts[i];
    textSize(t.size);
    textFont('monospace');
    const w = textWidth(t.str);
    const h = t.size;

    if (
      mouseX >= t.x - 6 &&
      mouseX <= t.x + w + 6 &&
      mouseY >= t.y - h - 4 &&
      mouseY <= t.y + 12
    ) {
      dragging = t;
      offsetX = mouseX - t.x;
      offsetY = mouseY - t.y;

      // Bring to front
      texts.splice(i, 1);
      texts.push(t);
      break;
    }
  }
}

function mouseDragged() {
  if (dragging) {
    dragging.x = mouseX - offsetX;
    dragging.y = mouseY - offsetY;
  }
}

function mouseReleased() {
  dragging = null;
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}