let 시선 = 10;
let 안경 = true;
let 배경;

function setup() {
  createCanvas(600, 400);
  배경 = color(180, 205, 225);
}

function draw() {
  background(배경);

  //피부겸 배경
  fill(245, 220, 200);
  rect(180, 50, 240, 350);
  
  //하관
  line(190, 150, 210, 300);
  line(600-190, 150, 600-210, 300);
  line(210, 300, 275, 350);
  line(600-210, 300, 600-275, 350);
  line(275, 350, 600-275, 350);

  //머리
  fill(0);
  triangle(185,150,197,150,195,190);
  triangle(600-185,150,600-197,150,600-195,190);
  arc(280, 150, 200, 200, PI, PI + HALF_PI);
  arc(600-280, 150, 200, 200, -HALF_PI, 0);
  arc(280, 150, 200, 200, -HALF_PI, 4.94);
  arc(600-280, 150, 200, 200, 10.78, PI + HALF_PI);

  //코
  fill(245, 220, 200);
  triangle(300,195,285,245,600-285,245);

  //눈 위치
  let leftEyeX = 250;
  let leftEyeY = 180;
  let rightEyeX = 600 - 250;
  let rightEyeY = 180;

  //눈알 이동
  let dxL = constrain(mouseX - leftEyeX, -시선, 시선);
  let dyL = constrain(mouseY - leftEyeY, -시선, 시선);
  let dxR = constrain(mouseX - rightEyeX, -시선, 시선);
  let dyR = constrain(mouseY - rightEyeY, -시선, 시선);

  //흰자
  fill(255);
  ellipse(leftEyeX, leftEyeY, 60, 30);
  ellipse(rightEyeX, rightEyeY, 60, 30);

  //동공
  fill(0);
  ellipse(leftEyeX + dxL, leftEyeY + dyL, 20, 20);
  ellipse(rightEyeX + dxR, rightEyeY + dyR, 20, 20);

  //입술
  fill(255,0,0);
  ellipse(300, 300, 40, 15);
  line(280,300,320,300);

  //목
  line(230, 315, 240, 400);
  line(600-230,315,600-240,400);

  //옷
  fill(255);
  quad(235,355,300,400,130,400,180,360);
  quad(300,400,600-235,355,600-180,360,600-130,400);

  //귀
  fill(245, 220, 200);
  quad(190, 165, 186, 184, 190, 200, 198, 220);
  quad(600-190,165,600-186,184,600-190,200,600-198,220);

  //안경
  if (안경) {
    noFill();
    ellipse(250,180,80,80);
    ellipse(600-250,180,80,80);
    line(290,180,600-290,180);
  }
  
  // 눈알이 마우스를 따라간다는걸 표시하기 위한 
  fill(0);
  circle(mouseX, mouseY,5);
}

//안경 쓰고 벗기
function mousePressed() {
  if (mouseButton === LEFT) {
    안경^=1;
    }
}

function keyPressed() {
  // 배경색 랜덤
  if (key === 'b') {
    배경 = color(random(255), random(255), random(255));
  }
  // gif 저장
  if (key === 's') {
    saveGif('mySketch', 10);
  }
}

