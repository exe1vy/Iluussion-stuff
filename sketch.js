  let btime = 1000;  

let circleSpacing = 20;
  let growAmountTL = 0.1;
  let minDia = 0;
  let maxDia = 21;
  let heightHTL = 240
  let widthWTL = 240
  let circleStartSizeTL = 0;
  let heightHBL = 500
  let widthWBL = 240
  let circleStartSizeBL = 21;
  let growAmounBL = 0.1;
  let heightHBR = 500
  let widthWBR = 500
  let circleStartSizeBR = 14;
  let growAmountBR = 0.1;
  let heightHTR = 240;
  let widthWTR = 500;
  let circleStartSizeTR = 7;
  let growAmountTR = 0.1;
  let cn = 0;
  let s = 0; 
  let dec = 0;
  let BRC;
  let LRC;
  let TRC;
  let BC;
  let time = 100;
function setup() {
  createCanvas(480, 480);
  background(20);
  circleSize = minDia
  noStroke();
    //colors
  BR1 = color(255, 214, 230) //pink also miss type here for BR but its the bottom left corner and im too lazy to change it rn
  BR2 = color(255, 243, 214) //yellow
  BR3 = color(252, 209, 255) //purple
  BR4 = color(209, 224, 255)  //blue
  
  LR1 = color(255, 243, 214) //yellow
  LR2 = color(252, 209, 255) //purple
  LR3 = color(209, 224, 255) //blue
  LR4 = color(255, 214, 230) //pink
  
  TR1 = color(252, 209, 255) //purple
  TR2 = color(209, 224, 255) //blue
  TR3 = color(255, 214, 230) //pink
  TR4 = color(255, 243, 214) //yellow
  
  TL1 = color(209, 224, 255) //blue
  TL2 = color(255, 214, 230) //pink
  TL3 = color(255, 243, 214) //yellow
  TL4 = color(252, 209, 255) //purple
  
  B1 = color(209, 224, 255) //blue
  B2 = color(255, 214, 230) //pink
  B3 = color(255, 243, 214) //yellow
  B4 = color(252, 209, 255) //purple
  
}

function draw() {
  s++;
  if(s == time){
    s = 0;
    cn++;
    // print(cn);
    if(cn == 4){
      cn = 0;
    }
  }
  
    s++;
  if(s == btime){
    s = 0;
    cn++;
    // print(cn);
    if(cn == 4){
      cn = 0;
    }
  }
  
 if(cn == 0){
    dec = map(s, 0, btime, 0, 1);
    BC = lerpColor(B1, B2, dec);
  }
  if(cn == 1){
    dec = map(s, 0, btime, 0, 1);
    BC = lerpColor(B2, B3, dec);
  }
  if(cn == 2){
    dec = map(s, 0, btime, 0, 1);
    BC = lerpColor(B3, B4, dec);
  }
  if(cn == 3){
    dec = map(s, 0, btime, 0, 1);
    BC = lerpColor(B4, B1, dec);
  }
  
  background(BC);
  breathingcircleTL();
  breathingcircleBL();
  breathingcircleBR();
  breathingcircleTR();
}

function breathingcircleTL(){
    if(cn == 0){
    dec = map(s, 0, time, 0, 1);
    TLC = lerpColor(TL1, TL2, dec);
  }
  if(cn == 1){
    dec = map(s, 0, time, 0, 1);
    TLC = lerpColor(TL2, TL3, dec);
  }
  if(cn == 2){
    dec = map(s, 0, time, 0, 1);
    TLC = lerpColor(TL3, TL4, dec);
  }
  if(cn == 3){
    dec = map(s, 0, time, 0, 1);
    TLC = lerpColor(TL4, TL1, dec);
  }
   for (let y = 0; y < heightHTL; y += circleSpacing) {
    for (let x = 0; x < widthWTL; x += circleSpacing)   {
      push();
      fill(TLC);
      circle(x + circleSpacing/2, y + circleSpacing/2, circleStartSizeTL);
      pop();
                                                     }
                                                   }
  circleStartSizeTL += growAmountTL;
  if (circleStartSizeTL > maxDia || circleStartSizeTL < minDia) {
    growAmountTL *= -1;
  }
  }

function breathingcircleBL(){
   if(cn == 0){
    dec = map(s, 0, time, 0, 1);
    BRC = lerpColor(BR1, BR2, dec);
  }
  if(cn == 1){
    dec = map(s, 0, time, 0, 1);
    BRC = lerpColor(BR2, BR3, dec);
  }
  if(cn == 2){
    dec = map(s, 0, time, 0, 1);
    BRC = lerpColor(BR3, BR4, dec);
  }
  if(cn == 3){
    dec = map(s, 0, time, 0, 1);
    BRC = lerpColor(BR4, BR1, dec);
  }
   for (let y = 240; y < heightHBL; y += circleSpacing) {
    for (let x = 0; x < widthWBL; x += circleSpacing)   {
      push();
       //BR
      fill(BRC);
      circle(x + circleSpacing/2, y + circleSpacing/2, circleStartSizeBL);
      pop();
                                                     }                                        }
  circleStartSizeBL += growAmounBL;
  if (circleStartSizeBL > maxDia || circleStartSizeBL < minDia) {
    growAmounBL *= -1;
  }
  }
 circleStartSizeTL += growAmountTL;
  if (circleStartSizeTL > maxDia || circleStartSizeTL < minDia) {
    growAmountTL *= -1;
  }

function breathingcircleBR(){
       if(cn == 0){
    dec = map(s, 0, time, 0, 1);
    LRC = lerpColor(LR1, LR2, dec);
  }
  if(cn == 1){
    dec = map(s, 0, time, 0, 1);
    LRC = lerpColor(LR2, LR3, dec);
  }
  if(cn == 2){
    dec = map(s, 0, time, 0, 1);
    LRC = lerpColor(LR3, LR4, dec);
  }
  if(cn == 3){
    dec = map(s, 0, time, 0, 1);
    LRC = lerpColor(LR4, LR1, dec);
  }
   for (let y = 240; y < heightHBR; y += circleSpacing) {
    for (let x = 240; x < widthWBR; x += circleSpacing)   {
      push();
      fill(LRC);
      circle(x + circleSpacing/2, y + circleSpacing/2, circleStartSizeBR);
      pop();
                                                     }
                                                   }
  circleStartSizeBR += growAmountBR;
  if (circleStartSizeBR > maxDia || circleStartSizeBR < minDia) {
    growAmountBR *= -1;
  }
  }

function breathingcircleTR(){
   if(cn == 0){
    dec = map(s, 0, time, 0, 1);
    TRC = lerpColor(TR1, TR2, dec);
  }
  if(cn == 1){
    dec = map(s, 0, time, 0, 1);
    TRC = lerpColor(TR2, TR3, dec);
  }
  if(cn == 2){
    dec = map(s, 0, time, 0, 1);
    TRC = lerpColor(TR3, TR4, dec);
  }
  if(cn == 3){
    dec = map(s, 0, time, 0, 1);
    TRC = lerpColor(TR4, TR1, dec);
  }
   for (let y = 0; y < heightHTR; y += circleSpacing) {
    for (let x = 240; x < widthWTR; x += circleSpacing)   {
      push();
      fill(TRC);
      circle(x + circleSpacing/2, y + circleSpacing/2, circleStartSizeTR);
      pop();
                                                     }
                                                   }
  circleStartSizeTR += growAmountTR;
  if (circleStartSizeTR > maxDia || circleStartSizeTR < minDia) {
    growAmountTR *= -1;
  }
  }