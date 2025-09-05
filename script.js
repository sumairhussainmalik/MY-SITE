let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#resetbtn");
let winnerMsg = document.querySelector("#winnerMsg");

let turn0 = true;

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function checkWinner() {
  for (let pattern of winPatterns) {
    let [a, b, c] = pattern;
    let val1 = boxes[a].innerText;
    let val2 = boxes[b].innerText;
    let val3 = boxes[c].innerText;

    if (val1 !== "" && val1 === val2 && val2 === val3) {
      winnerMsg.innerText = `Player ${val1} Wins!`;
      disableBoxes();
      return true;
    }
  }
  return false;
}

function checkDraw() {
  let filled = true;
  boxes.forEach((box) => {
    if (box.innerText === "") filled = false;
  });

  if (filled && !checkWinner()) {
    winnerMsg.innerText = "It's a Draw!";
  }
}

function disableBoxes() {
  boxes.forEach((box) => (box.style.pointerEvents = "none"));
}

resetbtn.addEventListener("click", () => {
  boxes.forEach((box) => {
    box.innerText = "";
    box.style.pointerEvents = "auto";
  });
  turn0 = true;
  winnerMsg.innerText = "";
});

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (box.innerText !== "") return;

    if (turn0) {
      box.innerText = "O";
      turn0 = false;
    } else {
      box.innerText = "X";
      turn0 = true;
    }

    if (!checkWinner()) {
      checkDraw();
    }
  });
});
