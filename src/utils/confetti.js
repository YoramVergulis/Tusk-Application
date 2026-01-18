/**
 * Confetti Effect Utility
 * Triggers a confetti animation when called from a specific element
 * Confetti bursts outward from the element's position
 */

/**
 * Get random number between min and max
 */
const getRandom = (min, max) => {
  return min + Math.random() * (max - min);
};

/**
 * Create and animate a single confetti piece
 */
const createConfettiPiece = (x, y) => {
  const dot = document.createElement("div");
  dot.className = "confetti-dot";

  // Random colors (vibrant)
  const colors = [
    "#FF6B6B",
    "#4ECDC4",
    "#45B7D1",
    "#FFA07A",
    "#98D8C8",
    "#F7DC6F",
    "#BB8FCE",
    "#85C1E2",
    "#F8B739",
    "#52C9A4",
  ];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];

  // Set styles
  const size = getRandom(6, 12);
  dot.style.position = "fixed";
  dot.style.left = x + "px";
  dot.style.top = y + "px";
  dot.style.width = size + "px";
  dot.style.height = size + "px";
  dot.style.backgroundColor = randomColor;
  dot.style.borderRadius = "50%";
  dot.style.pointerEvents = "none";
  dot.style.zIndex = "9999";
  dot.style.opacity = "1";
  dot.style.boxShadow = `0 0 ${size / 2}px ${randomColor}`;

  document.body.appendChild(dot);

  // Physics variables
  const angle = Math.random() * Math.PI * 2; // Random direction
  const velocity = getRandom(150, 350); // Initial speed
  const vx = Math.cos(angle) * velocity;
  const vy = Math.sin(angle) * velocity - 100; // Bias upward
  const gravity = 300; // Gravity strength
  const friction = 0.98;

  let currentVx = vx;
  let currentVy = vy;
  let currentX = x;
  let currentY = y;
  let opacity = 1;

  const startTime = Date.now();
  const duration = 2000 + Math.random() * 1000; // 2-3 seconds

  const animate = () => {
    const elapsed = Date.now() - startTime;

    if (elapsed < duration) {
      // Apply gravity
      currentVy += gravity * 0.016; // 0.016 = 1/60 for 60fps

      // Apply friction
      currentVx *= friction;
      currentVy *= friction;

      // Update position
      currentX += currentVx * 0.016;
      currentY += currentVy * 0.016;

      // Fade out in last 1 second
      if (elapsed > duration - 1000) {
        opacity = Math.max(0, (duration - elapsed) / 1000);
      }

      // Update DOM
      dot.style.transform = `translate(-50%, -50%) rotate(${elapsed}deg)`;
      dot.style.left = currentX + "px";
      dot.style.top = currentY + "px";
      dot.style.opacity = opacity;

      requestAnimationFrame(animate);
    } else {
      dot.remove();
    }
  };

  animate();
};

/**
 * Trigger confetti explosion at a specific element
 * Creates multiple confetti pieces bursting from the element
 */
export const triggerConfetti = (element) => {
  if (!element) return;

  // Get element center position
  const bounds = element.getBoundingClientRect();
  const centerX = bounds.left + bounds.width / 2;
  const centerY = bounds.top + bounds.height / 2;

  // Create confetti burst (multiple pieces over time)
  const burstCount = 30; // Number of confetti pieces
  for (let i = 0; i < burstCount; i++) {
    // Stagger the creation for a nice cascade effect
    setTimeout(() => {
      createConfettiPiece(centerX, centerY);
    }, i * 20);
  }
};

