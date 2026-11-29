let img1;
let img2;

async function setup() {
  createCanvas(1500, 750);
  img1 = await loadImage("Assets/TheDreams.jpg");
  //img2 = await loadImage("Assets/LB Logo.png")
}

function draw() {
  background(0);
  image(img1,400,50,750,375);
  //image(img2,400,0,200,200);
}