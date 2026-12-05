// Engagement invitation settings
// Add your own licensed audio file to assets/music.mp3 when ready.
const MUSIC_FILE = "assets/music.mp3"; // Add your chosen MP3 at this exact path.

// Paste your deployed Google Apps Script Web App URL here to activate Google Sheets RSVP.
const RSVP_ENDPOINT = "https://script.google.com/macros/s/AKfycbzVaQ_WNZiwbv8OKysCk0cCusIl7R4jmhOsBrO5CQ1CIldSASZxmohcge_FExI16dyW/exec";


const opening = document.getElementById("opening");
const siteContent = document.getElementById("siteContent");
const openButton = document.getElementById("openInvite");
const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");

openButton.addEventListener("click", () => {
  opening.classList.add("is-open");
  window.setTimeout(() => {
    opening.classList.add("dismiss");
    siteContent.classList.add("visible");
    siteContent.setAttribute("aria-hidden", "false");
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 850);
});

if (MUSIC_FILE) music.src = MUSIC_FILE;
musicToggle.addEventListener("click", async () => {
  if (!MUSIC_FILE) {
    alert("The music option is ready. Add your chosen audio file and set MUSIC_FILE in script.js.");
    return;
  }
  try {
    if (music.paused) {
      await music.play();
      musicToggle.setAttribute("aria-pressed", "true");
      musicLabel.textContent = "Music on";
    } else {
      music.pause();
      musicToggle.setAttribute("aria-pressed", "false");
      musicLabel.textContent = "Music off";
    }
  } catch {
    musicLabel.textContent = "Tap to play";
  }
});

// Event is 8:00 PM in Cairo (Africa/Cairo), 12 December 2026.
const eventDate = new Date("2026-12-12T20:00:00+02:00").getTime();
const pad = n => String(n).padStart(2, "0");
function updateCountdown() {
  const remaining = eventDate - Date.now();
  if (remaining <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach(id => document.getElementById(id).textContent = "00");
    document.getElementById("countdownCaption").textContent = "Today is the day — let’s celebrate!";
    return;
  }
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);
  document.getElementById("days").textContent = pad(days);
  document.getElementById("hours").textContent = pad(hours);
  document.getElementById("minutes").textContent = pad(minutes);
  document.getElementById("seconds").textContent = pad(seconds);
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

// Gentle reveal as sections enter the viewport.
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

// RSVP: posts to Apps Script when configured. Until then, explains setup instead of losing responses.
document.getElementById("rsvpForm").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const note = document.getElementById("formNote");
  const data = Object.fromEntries(new FormData(form).entries());
  data.event = "Mahmoud & Enjy Engagement";
  data.submittedAt = new Date().toISOString();

  if (!RSVP_ENDPOINT) {
    note.textContent = "The RSVP form is designed and ready. The hosts need to connect the Google Sheet before responses can be recorded. Please contact the hosts directly for now.";
    return;
  }

  const button = form.querySelector("button[type=submit]");
  button.disabled = true;
  button.textContent = "Sending…";
  try {
    // URL-encoded form data avoids a JSON CORS preflight with Apps Script.
    const body = new URLSearchParams(data);
    await fetch(RSVP_ENDPOINT, {
      method: "POST",
      mode: "no-cors",
      body
    });
    note.textContent = "Thank you! Your response has been submitted.";
    form.reset();
  } catch (error) {
    note.textContent = "We couldn't submit your response. Please try again or contact the hosts.";
  } finally {
    button.disabled = false;
    button.innerHTML = 'Send RSVP <span aria-hidden="true">↗</span>';
  }
});
