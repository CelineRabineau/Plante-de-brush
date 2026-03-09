//Marche sur p5.js

let palette = ["#7b4800", "#002185", "#003c32", "#fcd300", "#ff2702", "#6b9404", "#3cc490", "#e16bb4", "#876be1"];
let brushSize = 1;
let petalCount = 10;
let step = 0;

function setup() {
  createCanvas(1920, 1080, WEBGL);
  pixelDensity(2);
  angleMode(DEGREES);
  translate(-width / 2, -height / 2);
  background("#ffffff");
  

  brush.pick("marker");
  brush.strokeWeight(brushSize);
  
 
  frameRate(1);
  

  drawRandomPlant();
}

function draw() {
  background("#ffffff");
  

  let centerX = 0; 
  let centerY = 0;
  
  if (step >= 1) drawStem(centerX, centerY + 50, random(10, 20), random(180, 250)); 
  if (step >= 2) drawLeaves(centerX, centerY + 100, random(80, 120)); 
  if (step >= 3) drawFlower(centerX, centerY - 100, random(80, 150)); 
 
  if (step < 4) {
    step++;
  }
}

function drawRandomPlant() {

  brushColor = random(palette);
  leafColor = random(palette);
  petalCount = int(random(8, 15)); 
}

function drawStem(x, y, width, height) {
  brush.stroke(leafColor); 
  brush.strokeWeight(5);
  brush.line(x, y, x, y + height); 
}

function drawLeaves(x, y, radius) {

  let leafAngle = random(30, 60); 
  let leafLength = random(60, 100); 

  for (let i = -1; i <= 1; i += 2) { 
    let leafX = x + cos(leafAngle * i) * radius * 0.7;
    let leafY = y + sin(leafAngle * i) * radius * 0.7;
    
    brush.stroke(leafColor);
    brush.strokeWeight(2);
    brush.line(leafX, leafY, leafX + cos(leafAngle * i) * leafLength, leafY + sin(leafAngle * i) * leafLength);
  }
}

function drawFlower(x, y, radius) {

  for (let i = 0; i < petalCount; i++) {
    let angle = map(i, 0, petalCount, 0, 360);
    let petalX = x + cos(angle) * radius;
    let petalY = y + sin(angle) * radius;
    
    brush.stroke(brushColor);
    brush.strokeWeight(brushSize);
    brush.flowLine(petalX, petalY, random(150, 250), angle);
  }


  brush.stroke("#ffcd00");
  brush.strokeWeight(4);
  brush.circle(x, y, 30, 0.5);
}
