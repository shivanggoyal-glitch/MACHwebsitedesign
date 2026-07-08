const footerEmail = document.getElementById('footerEmail');
const footerJoinBtn = document.getElementById('footerJoinBtn');
const footerMessage = document.getElementById('footerMessage');

function bindEvents() {
  const flightForm = document.getElementById('flightForm');
  if (flightForm) {
    flightForm.addEventListener('submit', (event) => {
      event.preventDefault();
    });
  }

  if (footerJoinBtn && footerEmail && footerMessage) {
    footerJoinBtn.addEventListener('click', () => {
      const email = footerEmail.value.trim();
      const isValid = email.includes('@') && email.toLowerCase().endsWith('.com');

      footerMessage.textContent = isValid ? 'You have subscribed' : '';
    });
  }
}

bindEvents();


//display custom ad banner
function displayCustomAd() {
  const container = document.getElementById('custom-ad-container');
  
  if (container) {
    // 1. Create the anchor tag for the referral link
    const adLink = document.createElement('a');
    adLink.href = 'https://google.com';
    adLink.target = '_blank';

    // 2. Create the responsive visual asset
    const adImage = document.createElement('img');
    adImage.src = 'https://makemytrip.com';
    adImage.alt = 'Temp Advertisement';
    adImage.style.width = '100%';
    adImage.style.maxWidth = '728px'; // standard leaderboard sizing

    // 3. Assemble and inject into the DOM
    adLink.appendChild(adImage);
    container.innerHTML = ''; // Clears container before appending
    container.appendChild(adLink);
  }
}

// Call the function on layout render
document.addEventListener("DOMContentLoaded", displayCustomAd);

// Initialize carousel controls for destination grid
function initCarouselControls() {
  document.querySelectorAll('.carousel-control').forEach((button) => {
    button.addEventListener('click', () => {
      const container = button.closest('.carousel-container');
      const track = container?.querySelector('.destination-grid');
      if (!track) return;
      const amount = Math.round(track.clientWidth * 0.72);
      track.scrollBy({ left: button.classList.contains('next') ? amount : -amount, behavior: 'smooth' });
    });
  });
}

initCarouselControls();
