const blowBtn = document.getElementById('blowBtn');
const cutBtn = document.getElementById('cutBtn');
const candles = document.querySelectorAll('.candle');
const cake = document.getElementById('cake');
const knife = document.getElementById('knife');
const hint = document.getElementById('hint');
const wishMessage = document.getElementById('wishMessage');
const confettiContainer = document.getElementById('confetti-container');

const confettiColors = ['#ff6f91', '#ffd166', '#a66cff', '#5ee7df', '#ffffff'];

function launchConfetti(count = 60) {
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.background = confettiColors[Math.floor(Math.random() * confettiColors.length)];
    piece.style.animationDuration = (2.5 + Math.random() * 2) + 's';
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    confettiContainer.appendChild(piece);
    setTimeout(() => piece.remove(), 5000);
  }
}

function blowCandles() {
  blowBtn.disabled = true;
  candles.forEach((candle, i) => {
    setTimeout(() => {
      const flame = candle.querySelector('.flame');
      flame.classList.add('out');

      const smoke = document.createElement('div');
      smoke.className = 'smoke';
      candle.appendChild(smoke);
      setTimeout(() => smoke.remove(), 1200);

      if (i === candles.length - 1) {
        hint.textContent = 'Step 2: Cut the cake! 🔪';
        cutBtn.disabled = false;
      }
    }, i * 350);
  });
}

function cutCake() {
  cutBtn.disabled = true;
  knife.classList.add('cutting');

  setTimeout(() => {
    cake.classList.add('cut');
    launchConfetti(90);
    hint.textContent = 'Enjoy your slice! 🍰';
    wishMessage.classList.add('show');
  }, 400);
}

blowBtn.addEventListener('click', blowCandles);
cutBtn.addEventListener('click', cutCake);

// gentle ambient confetti burst on load for celebration vibe
window.addEventListener('load', () => launchConfetti(30));
