// monkey-animation.js
function createMonkeyThrowingAnimation(fruitEmoji, productName, buttonElement) {
  // Create monkey element
  const monkey = document.createElement('div');
  monkey.className = 'monkey-thrower';
  monkey.innerHTML = '🐵';
  monkey.setAttribute('aria-label', 'Monkey throwing fruit');
  
  // Create fruit element that will be thrown
  const thrownFruit = document.createElement('div');
  thrownFruit.className = 'thrown-fruit';
  thrownFruit.innerHTML = fruitEmoji;
  thrownFruit.setAttribute('aria-label', `${productName} being thrown`);
  
  // Get the button position (where monkey appears)
  // Try to use provided button, or find addToBasket button, or use event target
  let addButton = buttonElement;
  if (!addButton) {
    addButton = document.getElementById('addToBasket');
  }
  if (!addButton) {
    // Try to find the last clicked button (stored in window)
    addButton = window.lastClickedButton;
  }
  if (!addButton) {
    // Fallback: use center of screen
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const basketLink = document.querySelector('.basket-link');
    const basketX = basketLink ? basketLink.getBoundingClientRect().left + basketLink.getBoundingClientRect().width / 2 : window.innerWidth - 100;
    const basketY = basketLink ? basketLink.getBoundingClientRect().top + basketLink.getBoundingClientRect().height / 2 : 50;
    animateThrow(monkey, thrownFruit, centerX, centerY, basketX, basketY);
    return;
  }
  
  const buttonRect = addButton.getBoundingClientRect();
  const buttonCenterX = buttonRect.left + buttonRect.width / 2;
  const buttonCenterY = buttonRect.top + buttonRect.height / 2;
  
  // Get basket position (where fruit lands)
  const basketLink = document.querySelector('.basket-link');
  if (!basketLink) {
    // Fallback: use top right corner
    const basketX = window.innerWidth - 100;
    const basketY = 50;
    animateThrow(monkey, thrownFruit, buttonCenterX, buttonCenterY, basketX, basketY);
    return;
  }
  
  const basketRect = basketLink.getBoundingClientRect();
  const basketX = basketRect.left + basketRect.width / 2;
  const basketY = basketRect.top + basketRect.height / 2;
  
  animateThrow(monkey, thrownFruit, buttonCenterX, buttonCenterY, basketX, basketY);
}

function animateThrow(monkey, thrownFruit, startX, startY, endX, endY) {
  // Position monkey at start
  monkey.style.position = 'fixed';
  monkey.style.left = `${startX - 30}px`;
  monkey.style.top = `${startY - 30}px`;
  monkey.style.fontSize = '3rem';
  monkey.style.zIndex = '10000';
  monkey.style.pointerEvents = 'none';
  monkey.style.transition = 'transform 0.3s ease-out';
  
  // Position fruit at start (near monkey)
  thrownFruit.style.position = 'fixed';
  thrownFruit.style.left = `${startX - 15}px`;
  thrownFruit.style.top = `${startY - 15}px`;
  thrownFruit.style.fontSize = '2rem';
  thrownFruit.style.zIndex = '10001';
  thrownFruit.style.pointerEvents = 'none';
  
  // Add to body
  document.body.appendChild(monkey);
  document.body.appendChild(thrownFruit);
  
  // Animate monkey (slight bounce/throw motion)
  setTimeout(() => {
    monkey.style.transform = 'translateY(-10px) scale(1.1)';
  }, 50);
  
  // Animate fruit being thrown
  setTimeout(() => {
    const deltaX = endX - startX;
    const deltaY = endY - startY;
    
    thrownFruit.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    thrownFruit.style.left = `${endX - 15}px`;
    thrownFruit.style.top = `${endY - 15}px`;
    thrownFruit.style.transform = 'rotate(360deg) scale(1.2)';
  }, 200);
  
  // Reset monkey
  setTimeout(() => {
    monkey.style.transform = 'translateY(0) scale(1)';
  }, 300);
  
  // Clean up after animation
  setTimeout(() => {
    thrownFruit.style.opacity = '0';
    thrownFruit.style.transform = 'rotate(360deg) scale(0.5)';
  }, 900);
  
  setTimeout(() => {
    if (monkey.parentNode) monkey.parentNode.removeChild(monkey);
    if (thrownFruit.parentNode) thrownFruit.parentNode.removeChild(thrownFruit);
  }, 1200);
}

// Override addToBasket to include animation
(function() {
  const originalAddToBasket = window.addToBasket;
  if (originalAddToBasket) {
    window.addToBasket = function(product) {
      const productInfo = PRODUCTS[product];
      if (productInfo) {
        const button = document.getElementById('addToBasket');
        createMonkeyThrowingAnimation(productInfo.emoji, productInfo.name, button);
      }
      originalAddToBasket(product);
    };
  }
})();

// Override addBundle to include animation
(function() {
  const originalAddBundle = window.addBundle;
  if (originalAddBundle) {
    window.addBundle = function(bundleId) {
      const bundle = BUNDLES[bundleId];
      if (bundle) {
        // Find the button that was clicked by checking event target
        const button = window.lastClickedButton || document.querySelector(`button[onclick*="${bundleId}"]`);
        createMonkeyThrowingAnimation(bundle.emoji, bundle.name, button);
      }
      originalAddBundle(bundleId);
    };
  }
})();

// Track button clicks for bundle buttons
document.addEventListener('click', function(e) {
  if (e.target && e.target.tagName === 'BUTTON' && e.target.onclick) {
    window.lastClickedButton = e.target;
    // Clear after a short delay
    setTimeout(() => {
      window.lastClickedButton = null;
    }, 100);
  }
});

