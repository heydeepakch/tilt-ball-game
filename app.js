const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

// Ball
const ball = {
  x: canvas.width / 2,
  y: canvas.height / 2,
  r: 20,
  vx: 0,
  vy: 0
};

let tiltX = 0;
let tiltY = 0;

const sensitivity = 0.20;
const friction = 0.98;

// iOS permission
document.getElementById("startBtn").addEventListener("click", async () => {
  if (
    typeof DeviceOrientationEvent !== "undefined" &&
    typeof DeviceOrientationEvent.requestPermission === "function"
  ) {
    const permission = await DeviceOrientationEvent.requestPermission();
    if (permission !== "granted") return;
  }

  window.addEventListener("deviceorientation", (e) => {
    tiltX = e.gamma || 0; // left/right
    tiltY = e.beta || 0;  // front/back
  });

  document.getElementById("startBtn").style.display = "none";
});

// Physics + draw
function update() {
  // velocity from tilt
  ball.vx += tiltX * sensitivity;
  ball.vy += tiltY * sensitivity;

  // friction
  ball.vx *= friction;
  ball.vy *= friction;

  // move
  ball.x += ball.vx;
  ball.y += ball.vy;

  // boundaries
  if (ball.x < ball.r) {
    ball.x = ball.r;
    ball.vx *= -0.6;
  }
  if (ball.x > canvas.width - ball.r) {
    ball.x = canvas.width - ball.r;
    ball.vx *= -0.6;
  }
  if (ball.y < ball.r) {
    ball.y = ball.r;
    ball.vy *= -0.6;
  }
  if (ball.y > canvas.height - ball.r) {
    ball.y = canvas.height - ball.r;
    ball.vy *= -0.6;
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
  ctx.fillStyle = "#4ade80";
  ctx.fill();
}

function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}

loop();