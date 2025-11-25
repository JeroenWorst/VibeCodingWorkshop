// Slot Machine Game Logic

const FRUIT_SYMBOLS = ['🍏', '🍌', '🍋'];
const FRUIT_KEYS = ['apple', 'banana', 'lemon'];

let isSpinning = false;
let spinCount = 0;

// Initialize slot machine
document.addEventListener('DOMContentLoaded', function() {
  const spinButton = document.getElementById('spinButton');
  const resultDiv = document.getElementById('slotResult');
  
  if (spinButton) {
    spinButton.addEventListener('click', spinSlots);
  }
  
  // Initialize reels with random symbols
  initializeReels();
});

function initializeReels() {
  for (let i = 1; i <= 3; i++) {
    const reel = document.getElementById(`reel${i}`);
    if (reel) {
      const randomSymbol = FRUIT_SYMBOLS[Math.floor(Math.random() * FRUIT_SYMBOLS.length)];
      reel.querySelector('.slot-symbol').textContent = randomSymbol;
    }
  }
}

function spinSlots() {
  if (isSpinning) return;
  
  isSpinning = true;
  spinCount++;
  const spinButton = document.getElementById('spinButton');
  const resultDiv = document.getElementById('slotResult');
  
  // Disable button during spin
  if (spinButton) {
    spinButton.disabled = true;
    spinButton.textContent = 'SPINNING...';
    spinButton.style.opacity = '0.6';
  }
  
  // Clear previous result
  if (resultDiv) {
    resultDiv.textContent = '';
    resultDiv.className = 'slot-result';
  }
  
  // Generate random results
  const results = [
    FRUIT_SYMBOLS[Math.floor(Math.random() * FRUIT_SYMBOLS.length)],
    FRUIT_SYMBOLS[Math.floor(Math.random() * FRUIT_SYMBOLS.length)],
    FRUIT_SYMBOLS[Math.floor(Math.random() * FRUIT_SYMBOLS.length)]
  ];
  
  // Animate each reel
  animateReel(1, results[0], () => {
    animateReel(2, results[1], () => {
      animateReel(3, results[2], () => {
        // All reels stopped, check for wins
        checkWin(results);
        isSpinning = false;
        
        if (spinButton) {
          spinButton.disabled = false;
          spinButton.textContent = '🎰 SPIN 🎰';
          spinButton.style.opacity = '1';
        }
      });
    });
  });
}

function animateReel(reelNumber, finalSymbol, callback) {
  const reel = document.getElementById(`reel${reelNumber}`);
  if (!reel) {
    callback();
    return;
  }
  
  const symbolElement = reel.querySelector('.slot-symbol');
  const spinDuration = 2000 + (reelNumber * 200); // Stagger the stops
  const spinInterval = 100;
  let elapsed = 0;
  
  const spinIntervalId = setInterval(() => {
    elapsed += spinInterval;
    const randomSymbol = FRUIT_SYMBOLS[Math.floor(Math.random() * FRUIT_SYMBOLS.length)];
    symbolElement.textContent = randomSymbol;
    
    // Add spinning animation
    reel.style.transform = 'translateY(-10px)';
    setTimeout(() => {
      reel.style.transform = 'translateY(0)';
    }, 50);
    
    if (elapsed >= spinDuration) {
      clearInterval(spinIntervalId);
      symbolElement.textContent = finalSymbol;
      reel.style.transform = 'translateY(0)';
      
      // Add bounce effect when stopping
      reel.style.animation = 'reelStop 0.3s ease-out';
      setTimeout(() => {
        reel.style.animation = '';
      }, 300);
      
      callback();
    }
  }, spinInterval);
}

function checkWin(results) {
  const resultDiv = document.getElementById('slotResult');
  if (!resultDiv) return;
  
  // Count occurrences of each symbol
  const counts = {
    '🍏': 0,
    '🍌': 0,
    '🍋': 0
  };
  
  results.forEach(symbol => {
    counts[symbol]++;
  });
  
  // Check for three of a kind
  for (const [symbol, count] of Object.entries(counts)) {
    if (count === 3) {
      const fruitKey = FRUIT_KEYS[FRUIT_SYMBOLS.indexOf(symbol)];
      const fruitName = PRODUCTS[fruitKey]?.name || 'Fruit';
      
      // Add 3 fruits to basket
      for (let i = 0; i < 3; i++) {
        addToBasket(fruitKey);
      }
      
      resultDiv.textContent = `🎉 JACKPOT! You won 3 ${fruitName}s! 🎉`;
      resultDiv.className = 'slot-result win';
      showConfetti();
      return;
    }
  }
  
  // Check for two of a kind
  for (const [symbol, count] of Object.entries(counts)) {
    if (count === 2) {
      const fruitKey = FRUIT_KEYS[FRUIT_SYMBOLS.indexOf(symbol)];
      const fruitName = PRODUCTS[fruitKey]?.name || 'Fruit';
      
      // Add 1 fruit to basket
      addToBasket(fruitKey);
      
      resultDiv.textContent = `🎊 You won 1 ${fruitName}! 🎊`;
      resultDiv.className = 'slot-result win';
      return;
    }
  }
  
  // No match
  resultDiv.textContent = '😔 No match this time. Try again!';
  resultDiv.className = 'slot-result lose';
}

function showConfetti() {
  // Create simple confetti effect with fruit emojis
  const confettiContainer = document.createElement('div');
  confettiContainer.className = 'confetti-container';
  confettiContainer.style.position = 'fixed';
  confettiContainer.style.top = '0';
  confettiContainer.style.left = '0';
  confettiContainer.style.width = '100%';
  confettiContainer.style.height = '100%';
  confettiContainer.style.pointerEvents = 'none';
  confettiContainer.style.zIndex = '10000';
  
  document.body.appendChild(confettiContainer);
  
  const fruits = ['🍏', '🍌', '🍋', '🎉', '🎊'];
  
  for (let i = 0; i < 30; i++) {
    const confetti = document.createElement('div');
    confetti.textContent = fruits[Math.floor(Math.random() * fruits.length)];
    confetti.style.position = 'absolute';
    confetti.style.fontSize = '2rem';
    confetti.style.left = Math.random() * 100 + '%';
    confetti.style.top = '-50px';
    confetti.style.animation = `confettiFall ${1 + Math.random() * 2}s linear forwards`;
    confetti.style.opacity = '0.9';
    
    confettiContainer.appendChild(confetti);
  }
  
  setTimeout(() => {
    confettiContainer.remove();
  }, 3000);
}

