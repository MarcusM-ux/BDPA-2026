const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
/* ---------- Player ---------- */
const player = {
  x: canvas.width / 2,
  y: 200,
  width: 40,
  height: 40,
  velocityY: 0,
  color: 'yellow'
};
/* ---------- Physics ---------- */
const GRAVITY = 0.5;   // pulls player down
const FLAP = -9;       // upward boost
/* ---------- Update ---------- */
function update() {
  // Apply gravity
  player.velocityY += GRAVITY;
  player.y += player.velocityY;
  // Keep player on screen
  if (player.y < 0) {
    player.y = 0;
    player.velocityY = 0;
  }
  if (player.y + player.height > canvas.height) {
    player.y = canvas.height - player.height;
    player.velocityY = 0;
  }
}

/* ---------- Draw ---------- */
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = player.color;
  ctx.fillRect(player.x, player.y, player.width, player.height);
}
/* ---------- Game Loop ---------- */
function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}
/* ---------- Controls ---------- */
window.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    player.velocityY = FLAP;
  }
});
loop();

// create a function that evaluates a student grade
function evaluateGrade(name, scores){
  let average = 0
  let grades = 0
  let lowestGrade
  let highestGrade

  for (let score of scores){
        console.log(score)
        average += score
        grades++
        
        if (!lowestGrade) lowestGrade = score
        else if (score < lowestGrade) lowestGrade = score

        if (!highestGrade) highestGrade = score
        else if (score > highestGrade) highestGrade = score
    }
  
  console.log(`Grades for ${name} \n Your average score is a ${Math.floor(average / grades)}. \n Your highest grade is a ${highestGrade} \n Your lowest grade is a ${lowestGrade}`) 
}
evaluateGrade('Marcus', [20, 40, 50, 60, 90, 80])
