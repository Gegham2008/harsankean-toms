const music = document.getElementById("bgMusic");
    const musicBtn = document.getElementById("musicBtn");
    const topBtn = document.getElementById("topBtn");
    let isPlaying = false;

    musicBtn.addEventListener("click", () => {
      if (!isPlaying) {
        music.play();
        musicBtn.textContent = "❚❚";
      } else {
        music.pause();
        musicBtn.textContent = "▶";
      }
      isPlaying = !isPlaying;
    });

    topBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });


const start = Date.now();

const totalDuration =
    345 * 24 * 60 * 60 * 1000 +
    10  * 60 * 60 * 1000 +
    51  * 60 * 1000 +
    25   * 1000;

const end = start + totalDuration;

function updateCountdown() {
    const now = Date.now();
    let diff = end - now;

    if (diff < 0) diff = 0;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

function showForm() {
  const form = document.getElementById('rsvp-form');
  form.style.display = 'block';
  form.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

document.getElementById("submit-btn").addEventListener("click", function(e) {
  e.preventDefault(); 
  document.getElementById("thank-you").style.display = "block";
});

