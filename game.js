const canvas=document.getElementById("game");
const ctx=canvas.getContext("2d");

let isMobile=/Android|iPhone/i.test(navigator.userAgent);

let money=1000000;

let player={
x:450,
y:250,
speed:4,
power:5
};

let ball={
x:400,
y:250,
vx:0,
vy:0
};

function drawField(){
ctx.fillStyle="#1e8f3e";
ctx.fillRect(0,0,900,500);
}

function drawPlayer(){
ctx.fillStyle="blue";
ctx.beginPath();
ctx.arc(player.x,player.y,15,0,Math.PI*2);
ctx.fill();
}

function drawBall(){
ctx.fillStyle="white";
ctx.beginPath();
ctx.arc(ball.x,ball.y,8,0,Math.PI*2);
ctx.fill();
}

function updateBall(){
ball.x+=ball.vx;
ball.y+=ball.vy;
ball.vx*=0.98;
ball.vy*=0.98;
}

function gameLoop(){
drawField();
drawPlayer();
drawBall();
updateBall();
requestAnimationFrame(gameLoop);
}

document.addEventListener("keydown",e=>{

switch(e.key.toLowerCase()){

case "w": player.y-=player.speed; break;
case "s": pass(); break;
case "d": shoot(); break;
case "a": clearBall(); break;
case " ": tackle(); break;
case "c": tackle(); break;
case "q": crossHigh(); break;
case "z": crossLow(); break;
case "k": skill(); break;

}

});

function shoot(){
ball.vx=8*player.power;
ball.vy=0;
}

function pass(){
ball.vx=5;
}

function crossHigh(){
ball.vy=-6;
}

function crossLow(){
ball.vy=3;
}

function tackle(){
alert("Tranh bóng!");
}

function clearBall(){
ball.vx=10;
}

function skill(){
player.x+=Math.random()*60-30;
player.y+=Math.random()*60-30;
}

function startGame(){
let team=prompt("Chọn đội yêu thích:");
player.power+=5;
alert("Đội "+team+" được buff +5 chỉ số!");
}

function market(){
let price=Math.floor(Math.random()*500000);
if(confirm("Cầu thủ giá "+price+" VNĐ mua không?")){
if(money>=price){
money-=price;
alert("Mua thành công!");
}else alert("Không đủ tiền!");
}
}

function weekly(){
if(isMobile){
alert("Sự kiện tuần chỉ có trên PC!");
return;
}
money+=500000;
alert("Nhận thưởng tuần +500k VNĐ");
}

gameLoop();
