const capybara = document.querySelector("#capybara");
const hint = document.querySelector("#sceneHint");
const toast = document.querySelector("#toast");
const countLabel = document.querySelector("#interactionCount");
const moodText = document.querySelector("#moodText");
const floaty = document.querySelector("#floaty");
const soundToggle = document.querySelector("#soundToggle");
let moments = 0;
let toastTimer;
let audioContext = null;
let soundOn = false;

const messages = {
  pet: ["That was a very good head pat. ♥", "Your capybara feels very appreciated.", "A tiny happy wiggle just for you."],
  feed: ["Nom nom! The carrot was delicious. 🥕", "Snack time is the best time!", "Your friend is happily munching."],
  play: ["Bloop! The pond is full of bubbles. 🫧", "A little splash, a lot of joy!", "Your capybara is ready for another game."],
  relax: ["The breeze is soft. Everything is okay. 🍃", "A peaceful moment by the pond.", "Your capybara is enjoying the sunshine."]
};
function showMessage(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}
function celebrate(kind) {
  moments++;
  countLabel.textContent = moments + (moments === 1 ? " happy moment today" : " happy moments today");
  moodText.textContent = moments > 5 ? "Super loved" : moments > 2 ? "Feeling happy" : "Extra cozy";
  const options = messages[kind];
  const message = options[Math.floor(Math.random() * options.length)];
  hint.textContent = message;
  showMessage(message);
  if (soundOn) playTone(kind === "play" ? 660 : 520);
}
function playTone(frequency) {
  try {
    audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.07, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.22);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.23);
  } catch (_) { /* Sound is an optional enhancement. */ }
}
capybara.addEventListener("click", () => {
  capybara.classList.remove("petted");
  void capybara.offsetWidth;
  capybara.classList.add("petted");
  celebrate("pet");
  setTimeout(() => capybara.classList.remove("petted"), 650);
});
document.querySelectorAll("[data-action]").forEach(button => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;
    if (action === "feed") floaty.textContent = "🥕";
    if (action === "play") floaty.textContent = "🫧";
    if (action === "relax") floaty.textContent = "🍃";
    celebrate(action);
  });
});
soundToggle.addEventListener("click", () => {
  soundOn = !soundOn;
  soundToggle.setAttribute("aria-pressed", String(soundOn));
  soundToggle.querySelector("span").textContent = soundOn ? "Sound on" : "Sound off";
  if (soundOn) playTone(520);
  showMessage(soundOn ? "Gentle sounds are on ♪" : "Quiet mode is on");
});
document.querySelector("#scene").addEventListener("click", event => {
  if (event.target.closest("button")) return;
  const ripple = document.createElement("span");
  ripple.className = "water-ripple";
  ripple.style.left = (event.offsetX / event.currentTarget.clientWidth * 100) + "%";
  ripple.style.top = (event.offsetY / event.currentTarget.clientHeight * 100) + "%";
  event.currentTarget.appendChild(ripple);
  setTimeout(() => ripple.remove(), 3000);
});
const day = new Date();
document.querySelector("#dayLabel").textContent = day.toLocaleDateString(undefined, { weekday: "long" }) + " calm";
