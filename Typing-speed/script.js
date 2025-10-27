const quotes = [
  "Dream big, work hard, stay humble.",
  "JavaScript makes web pages alive.",
  "Success is not for the lazy.",
  "Every great developer was once a beginner.",
  "Practice makes progress, not perfection."
];

let time = 30;
let timer;
let quoteText = '';
let typed = '';
let mistakes = 0;
let started = false;

const quoteDisplay = document.getElementById('quote');
const input = document.getElementById('input');
const timeDisplay = document.getElementById('time');
const wpmDisplay = document.getElementById('wpm');
const accuracyDisplay = document.getElementById('accuracy');
const startBtn = document.getElementById('startBtn');

function randomQuote() {
  return quotes[Math.floor(Math.random() * quotes.length)];
}

function startTest() {
  input.value = '';
  input.disabled = false;
  input.focus();
  quoteText = randomQuote();
  quoteDisplay.textContent = quoteText;
  time = 30;
  mistakes = 0;
  started = true;
  startBtn.disabled = true;
  startBtn.textContent = "Typing...";
  timer = setInterval(updateTime, 1000);
}

function updateTime() {
  time--;
  timeDisplay.textContent = time;
  if (time <= 0) endTest();
}

input.addEventListener('input', () => {
  typed = input.value;
  const quoteArray = quoteText.split('');
  const typedArray = typed.split('');

  mistakes = 0;
  quoteArray.forEach((char, index) => {
    if (typedArray[index] && typedArray[index] !== char) {
      mistakes++;
    }
  });

  let correctChars = typedArray.length - mistakes;
  let accuracy = Math.max((correctChars / typedArray.length) * 100, 0);
  accuracyDisplay.textContent = isNaN(accuracy) ? 100 : accuracy.toFixed(0);
});

function endTest() {
  clearInterval(timer);
  input.disabled = true;
  startBtn.disabled = false;
  startBtn.textContent = "Restart";

  const wordsTyped = typed.split(' ').length;
  const wpm = Math.round(wordsTyped / 0.5); // 30 seconds = 0.5 minute
  wpmDisplay.textContent = wpm;
}

startBtn.addEventListener('click', startTest);
