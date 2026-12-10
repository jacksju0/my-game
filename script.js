const WIN_SCORE = 2; // 3판 승부 = 먼저 2승

const EMOJI = { scissors: "✌️", rock: "✊", paper: "🖐️" };
const NAME = { scissors: "가위", rock: "바위", paper: "보" };
// key가 value를 이긴다
const BEATS = { scissors: "paper", rock: "scissors", paper: "rock" };

let playerScore, computerScore, round, finished;

const $ = (id) => document.getElementById(id);
const els = {
  playerScore: $("player-score"),
  computerScore: $("computer-score"),
  round: $("round-info"),
  playerHand: $("player-hand"),
  computerHand: $("computer-hand"),
  message: $("message"),
  choices: $("choices"),
  result: $("result"),
  resultTitle: $("result-title"),
  resultDetail: $("result-detail"),
};

function reset() {
  playerScore = 0;
  computerScore = 0;
  round = 1;
  finished = false;
  els.playerScore.textContent = 0;
  els.computerScore.textContent = 0;
  els.round.textContent = "1판";
  els.playerHand.textContent = "❔";
  els.computerHand.textContent = "❔";
  els.message.textContent = "무엇을 낼까요?";
  els.message.className = "message";
  els.result.classList.add("hidden");
  setButtons(false);
}

function setButtons(disabled) {
  els.choices.querySelectorAll("button").forEach((b) => (b.disabled = disabled));
}

function play(playerChoice) {
  if (finished) return;
  const keys = Object.keys(EMOJI);
  const computerChoice = keys[Math.floor(Math.random() * keys.length)];

  els.playerHand.textContent = EMOJI[playerChoice];
  els.computerHand.textContent = EMOJI[computerChoice];

  if (playerChoice === computerChoice) {
    // 무승부는 판 수에 넣지 않고 다시 진행
    els.message.textContent = `${NAME[playerChoice]} vs ${NAME[computerChoice]} — 비겼어요! 다시!`;
    els.message.className = "message draw";
    return;
  }

  if (BEATS[playerChoice] === computerChoice) {
    playerScore++;
    els.message.textContent = `${NAME[playerChoice]} vs ${NAME[computerChoice]} — 이겼어요! 🎉`;
    els.message.className = "message win";
  } else {
    computerScore++;
    els.message.textContent = `${NAME[playerChoice]} vs ${NAME[computerChoice]} — 졌어요 😢`;
    els.message.className = "message lose";
  }
  els.playerScore.textContent = playerScore;
  els.computerScore.textContent = computerScore;

  if (playerScore >= WIN_SCORE || computerScore >= WIN_SCORE) {
    endGame();
  } else {
    round++;
    els.round.textContent = `${round}판`;
  }
}

function endGame() {
  finished = true;
  setButtons(true);
  const won = playerScore > computerScore;
  els.resultTitle.textContent = won ? "🏆 최종 승리!" : "💥 최종 패배";
  els.resultDetail.textContent = `최종 스코어 ${playerScore} : ${computerScore}`;
  els.result.classList.remove("hidden");
}

els.choices.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-choice]");
  if (btn) play(btn.dataset.choice);
});
$("restart").addEventListener("click", reset);

reset();
