// One clean copy of the site's interaction logic.
const enterBtn = document.getElementById('enterBtn');
const world = document.getElementById('world');

if (enterBtn && world) {
  enterBtn.addEventListener('click', () => {
    world.classList.remove('hidden');
    world.scrollIntoView({ behavior: 'smooth' });
    enterBtn.textContent = 'You are home ♡';
    const heroBottom = document.querySelector('.hero-bottom');
    if (heroBottom) heroBottom.textContent = 'A PLACE FOR US ✧';
  });
}

const reasons = [
  "I love how you make ordinary days feel like something worth remembering.",
  "I love your laugh, especially when I know I caused it.",
  "I love that you became my unexpected favourite person.",
  "I love how even a small moment with you can make my whole day.",
  "I love your softness, your strength, and all the little things that make you you.",
  "I love that I can imagine so many adventures with you.",
  "I love the way you make me want to be better without asking me to be someone else.",
  "I love you in the loud moments and in the quiet ones, too.",
  "I love that there is always another memory I want to make with you.",
  "I love choosing you—and I want to keep choosing you. ♡"
];

let reasonIndex = 0;
const reasonBtn = document.getElementById('reasonBtn');

if (reasonBtn) {
  reasonBtn.addEventListener('click', () => {
    const text = document.getElementById('reasonText');
    const count = document.getElementById('reasonCount');
    if (text) text.textContent = reasons[reasonIndex % reasons.length];
    reasonIndex += 1;
    if (count) count.textContent = `${reasonIndex} little reminder${reasonIndex === 1 ? '' : 's'} delivered ♡`;
  });
}

// Reveal animation, with a graceful fallback for older browsers.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(el => observer.observe(el));
} else {
  revealItems.forEach(el => el.classList.add('visible'));
}
