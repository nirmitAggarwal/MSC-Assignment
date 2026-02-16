/* UI Controller with Anime.js & Neobrutalism */
document.addEventListener('DOMContentLoaded', () => {
  // Theme toggle
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('change', toggleTheme);
  }

  // Initialize animations
  if (window.brutalAnimations) {
    window.brutalAnimations.staggerCards('.card', 80);
    window.brutalAnimations.observeNewElements();
  }

  // Page transition animation
  if (window.brutalAnimations) {
    window.brutalAnimations.pageTransition();
  }

  const savedTheme = localStorage.getItem('theme') || 'dark';
  setTheme(savedTheme);
});

function setTheme(theme) {
  document.body.classList.remove('dark-mode', 'light-mode');
  document.body.classList.add(`${theme}-mode`);
  localStorage.setItem('theme', theme);
  
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.checked = theme === 'light';
  }
}

function toggleTheme() {
  const currentTheme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  setTheme(newTheme);

  // Glitch animation on theme change
  if (window.brutalAnimations) {
    window.brutalAnimations.glitch(document.body);
  }

  // Save preference to server
  fetch('/settings/preferences', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ theme: newTheme })
  }).catch(err => console.log('Theme sync failed:', err));
}

// Notification with animation
function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message.toUpperCase();
  document.body.appendChild(notification);

  // Animate notification
  if (window.brutalAnimations) {
    window.brutalAnimations.brutalEnter(notification);
  }

  setTimeout(() => {
    gsap.to(notification, {
      opacity: 0,
      x: 30,
      duration: 0.3,
      ease: 'power2.inOut',
      onComplete: () => notification.remove()
    });
  }, 3000);
}

// AJAX Helper
async function apiRequest(url, method = 'GET', data = null) {
  const options = {
    method,
    headers: { 'Content-Type': 'application/json' }
  };

  if (data) {
    options.body = JSON.stringify(data);
  }

  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return response.json();
}

// Button click animation
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('btn')) {
    if (window.brutalAnimations) {
      window.brutalAnimations.buttonPress(e.target);
    }
  }
});

// Card hover animation
document.addEventListener('mouseover', (e) => {
  if (e.target.classList.contains('card') && window.brutalAnimations) {
    window.brutalAnimations.cardHover(e.target);
  }
});
