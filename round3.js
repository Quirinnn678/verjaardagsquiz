// Ronde 3 logica.

const ACCEPTED = [
  "mumford & sons",
  "mumford and sons"
];

const el = (id) => document.getElementById(id);

const answer = el("answer");
const checkBtn = el("checkBtn");
const hintBtn = el("hintBtn");
const feedback = el("feedback");

const lyric = el("lyric");
const songReveal = el("songReveal");

const hintsWrap = el("hints");
const hint2 = el("hint2");
const hint3 = el("hint3");

const afterCorrect = el("afterCorrect");
const nextBtn = el("nextBtn");

let solved = false;
let hintStage = 0; // 0=none, 1=hint2 shown, 2=hint3 shown

function normalize(s) {
  return (s || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

function setFeedback(msg, kind) {
  feedback.textContent = msg;
  feedback.classList.remove("good", "bad");
  if (kind) feedback.classList.add(kind);
}

function markSolved() {
  solved = true;
  lyric.classList.add("revealed");
  songReveal.textContent = "(Hopeless Wanderer)";
  setFeedback("TIJD OM ZE LIVE TE ZIENNN!", "good");
  afterCorrect.hidden = false;
  setTimeout(() => {
    window.location.href = "final.html";
  }, 1200);
}

function checkAnswer() {
  if (solved) return;

  const v = normalize(answer.value);
  if (!v) {
    setFeedback("Typ een bandnaam.", "bad");
    return;
  }

  const ok = ACCEPTED.includes(v);
  if (ok) {
    markSolved();
  } else {
    setFeedback("Nee, nog niet. Probeer opnieuw of vraag een hint.", "bad");
  }
}

function showNextHint() {
  if (solved) return;

  hintsWrap.hidden = false;

  if (hintStage === 0) {
    hint2.hidden = false;
    hintStage = 1;
    setFeedback("Hint 1: rebus is vrijgegeven.", null);
    return;
  }

  if (hintStage === 1) {
    hint3.hidden = false;
    hintStage = 2;
    setFeedback("Hint 2: laatste hint is vrijgegeven.", null);
    return;
  }

  setFeedback("Meer hints zijn er niet. Je kunt 'm ook gewoon invullen.", null);
}

checkBtn.addEventListener("click", checkAnswer);

answer.addEventListener("keydown", (e) => {
  if (e.key === "Enter") checkAnswer();
});

hintBtn.addEventListener("click", showNextHint);

nextBtn.addEventListener("click", () => {
  window.location.href = "final.html";
});

answer.focus();
