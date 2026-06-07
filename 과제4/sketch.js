let 시선 = 10;
let 안경 = true;
let 배경;

function setup() {
  createCanvas(600, 400);

  colorMode(HSB, 360, 100, 100);

  배경 = color(210, 20, 90);
}

function draw() {


  // 배경색 애니메이션
  let bgHue = (frameCount * 0.5) % 360;
  background(bgHue, 20, 90);


  // 피부색 변화
  let skinColor1 = color(20, 25, 95);
  let skinColor2 = color(10, 35, 85);

  let t = (sin(frameCount * 0.03) + 1) / 2;
  let 피부색 = lerpColor(skinColor1, skinColor2, t);


  // 피부겸 배경
  fill(피부색);
  rect(180, 50, 240, 350);

  // 하관
  line(190, 150, 210, 300);
  line(600 - 190, 150, 600 - 210, 300);
  line(210, 300, 275, 350);
  line(600 - 210, 300, 600 - 275, 350);
  line(275, 350, 600 - 275, 350);

  // 머리 흔들림 애니메이션
  let 머리흔들림 = sin(frameCount * 0.04) * 5;

  fill(0);

  triangle(185 + 머리흔들림,150,197 + 머리흔들림,150,195 + 머리흔들림,190);
  triangle(600-185 + 머리흔들림,150,
           600-197 + 머리흔들림,150,
           600-195 + 머리흔들림,190);

  arc(280 + 머리흔들림, 150, 200, 200, PI, PI + HALF_PI);
  arc(600 - 280 + 머리흔들림, 150, 200, 200, -HALF_PI, 0);
  arc(280 + 머리흔들림, 150, 200, 200, -HALF_PI, 4.94);
  arc(600 - 280 + 머리흔들림, 150, 200, 200, 10.78, PI + HALF_PI);

  // 코
  fill(피부색);
  triangle(300, 195, 285, 245, 600 - 285, 245);

  // 눈 위치
  let leftEyeX = 250;
  let leftEyeY = 180;

  let rightEyeX = 600 - 250;
  let rightEyeY = 180;

  // 눈알 이동
  let dxL = constrain(mouseX - leftEyeX, -시선, 시선);
  let dyL = constrain(mouseY - leftEyeY, -시선, 시선);

  let dxR = constrain(mouseX - rightEyeX, -시선, 시선);
  let dyR = constrain(mouseY - rightEyeY, -시선, 시선);

  // 눈 크기 변화
  let eyeSize = 30 + sin(frameCount * 0.1) * 3;

  // 흰자
  fill(0, 0, 100);
  ellipse(leftEyeX, leftEyeY, 60, eyeSize);
  ellipse(rightEyeX, rightEyeY, 60, eyeSize);

  // 동공 크기 변화
  let pupilSize = 20 + sin(frameCount * 0.15) * 5;

  // 동공
  fill(0);
  ellipse(leftEyeX + dxL, leftEyeY + dyL, pupilSize, pupilSize);
  ellipse(rightEyeX + dxR, rightEyeY + dyR, pupilSize, pupilSize);

  // 입술 색 변화
  let lipHue = (frameCount * 2) % 360;

  fill(lipHue, 80, 100);

  // 입술 크기 변화
  let lipWidth = 40 + sin(frameCount * 0.08) * 8;

  ellipse(300, 300, lipWidth, 15);
  line(300 - lipWidth/2, 300, 300 + lipWidth/2, 300);

  // 목
  line(230, 315, 240, 400);
  line(600 - 230, 315, 600 - 240, 400);

  // 옷 색상 변화
  let clothHue = (frameCount) % 360;

  fill(clothHue, 40, 100);

  quad(235,355,300,400,130,400,180,360);
  quad(300,400,600-235,355,600-180,360,600-130,400);

  // 귀
  fill(피부색);

  quad(190, 165, 186, 184, 190, 200, 198, 220);
  quad(600-190,165,600-186,184,600-190,200,600-198,220);

  // 안경 크기 변화
  let glassSize = 80 + sin(frameCount * 0.07) * 5;

  // 안경
  if (안경) {
    noFill();

    ellipse(250,180,glassSize,glassSize);
    ellipse(600-250,180,glassSize,glassSize);

    line(290,180,600-290,180);
  }

  // 마우스 위치 표시
  fill(0);
  circle(mouseX, mouseY, 5);


  // 떠다니는 배경 원 애니메이션
  noStroke();

  for (let i = 0; i < 10; i++) {

    let x = (frameCount * 2 + i * 60) % width;

    let y = 50 + sin(frameCount * 0.03 + i) * 30 + i * 25;

    let size = 10 + sin(frameCount * 0.1 + i) * 5;

    fill((bgHue + i * 30) % 360, 50, 100, 0.5);

    circle(x, y, size);
  }

  stroke(0);
}

// 안경 쓰고 벗기
function mousePressed() {

  if (mouseButton === LEFT) {

    안경 ^= 1;
  }
}

function keyPressed() {

  // gif 저장
  if (key === 's') {

    saveGif('mySketch', 10);
  }
}