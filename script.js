const board = document.querySelector(".board");

//score and Time
let score = document.querySelector("#score");
let highScore = document.querySelector("#high-score");
let timerElement = document.querySelector("#time");
let time = `00-00`;
let gamescore = 0;

//game controller
let startbutton = document.querySelector(".btn-start");
let restartbutton = document.querySelector(".btn-restart");
let startgame = document.querySelector(".start-game");
let gameover = document.querySelector(".game-over");
let modal = document.querySelector(".modal");

//width and height
const blockHeight = 50;
const blockWidth = 50;

//board size
const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

//food
let food = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols),
};

// snake arrays,size,direction
const blocks = [];
let snake = [
  { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) },
];
let direction = "left";
let Intervalid = null;
let timerIntervalId = null;

//create board blocks or path
for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    blocks[`${row}-${col}`] = block;
    // block.innerText = `${row}-${col}`;
  }
}

//Direction Controller
function direction_Controller() {
  addEventListener("keydown", (event) => {
    if (event.key === "ArrowUp") {
      direction = "up";
    } else if (event.key === "ArrowRight") {
      direction = "right";
    } else if (event.key === "ArrowDown") {
      direction = "down";
    } else if (event.key === "ArrowLeft") {
      direction = "left";
    }
  });
}

//main function or Game Logic Function
function render() {
  blocks[`${food.x}-${food.y}`].classList.add("food");

  direction_Controller();
  let head = null;

  if (direction === "left") {
    head = { x: snake[0].x, y: snake[0].y - 1 };
  } else if (direction === "right") {
    head = { x: snake[0].x, y: snake[0].y + 1 };
  } else if (direction === "up") {
    head = { x: snake[0].x - 1, y: snake[0].y };
  } else if (direction === "down") {
    head = { x: snake[0].x + 1, y: snake[0].y };
  }

  if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
    modal.style.display = "flex";
    startgame.style.display = "none";
    gameover.style.display = "flex";
    clearInterval(Intervalid);

    blocks[`${food.x}-${food.y}`].classList.remove("food");
  }
  if (head.x == food.x && head.y == food.y) {
    //when both are on same cordinates
    blocks[`${food.x}-${food.y}`].classList.remove("food"); //remove means unfilled
    food = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    }; //recalculate for next random position
    blocks[`${food.x}-${food.y}`].classList.add("food"); //new position with fill color
    gamescore += 1;
    score.innerText = gamescore;
    snake.unshift(head); //add block after consuming food
  }

  snake.forEach((val) => {
    blocks[`${val.x}-${val.y}`].classList.remove("fill");
  });

  snake.unshift(head);
  snake.pop();

  snake.forEach((val) => {
    blocks[`${val.x}-${val.y}`].classList.add("fill");
  });
}

//start Game:
startbutton.addEventListener("click", () => {
  modal.style.display = "none";
  Intervalid = setInterval(() => {
    render();
  }, 300);

  timerIntervalId = setInterval(() => {
    let [min, sec] = time.split("-").map(Number); //desctructuring of timer value [00-00] split convert to array and split by (-) and map convert into Number
    if (sec == 59) {
      min += 1;
      sec = 0;
    } else {
      sec += 1;
    }
    time = `${min}-${sec}`;
    timerElement.innerText = time;
  }, 1000);
});

//restart game
restartbutton.addEventListener("click", () => restartGame());
function restartGame() {
  time = `00-00`;

  modal.style.display = "none";
  if (highScore.textContent < gamescore) {
    highScore.innerText = gamescore;
    localStorage.setItem("High Score", highScore.textContent || 0);
  }
  score.textContent = "0";
  gamescore = 0;
  snake = [
    {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    },
  ];
  food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols),
  };

  Intervalid = setInterval(() => {
    render();
  }, 300);
}
