// Opening hours: Mondays to Sundays, 8:00am to 7:30pm
const OPEN_MINUTES = 8 * 60;          // 08:00
const CLOSE_MINUTES = 19 * 60 + 30;   // 19:30
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => navLinks.classList.remove("open"))
);

// Hours table (Monday first), highlight today
const hoursBody = document.getElementById("hoursBody");
const todayIndex = new Date().getDay();
[1, 2, 3, 4, 5, 6, 0].forEach((d) => {
  const tr = document.createElement("tr");
  if (d === todayIndex) tr.className = "today";
  tr.innerHTML = `<td>${DAYS[d]}</td><td>8:00am - 7:30pm</td>`;
  hoursBody.appendChild(tr);
});

// Open / closed badge (uses Nigeria time, Africa/Lagos)
function lagosMinutesNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Lagos", hour: "2-digit", minute: "2-digit", hour12: false,
  }).formatToParts(new Date());
  const h = Number(parts.find((p) => p.type === "hour").value) % 24;
  const m = Number(parts.find((p) => p.type === "minute").value);
  return h * 60 + m;
}

function updateStatus() {
  const now = lagosMinutesNow();
  const el = document.getElementById("openStatus");
  const isOpen = now >= OPEN_MINUTES && now < CLOSE_MINUTES;
  el.textContent = isOpen ? "Open now - closes 7:30pm" : "Closed now - opens 8:00am";
  el.classList.toggle("closed", !isOpen);
}
updateStatus();
setInterval(updateStatus, 60 * 1000);

// Appointment form
const dateInput = document.getElementById("dateInput");
dateInput.min = new Date().toISOString().split("T")[0];

document.getElementById("appointmentForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target;
  const msg = document.getElementById("formMsg");
  const data = Object.fromEntries(new FormData(form));

  msg.className = "form-msg";
  if (!data.name.trim() || !data.phone.trim() || !data.date || !data.time) {
    msg.textContent = "Please fill in your name, phone, date and time.";
    msg.classList.add("error");
    return;
  }
  const [h, m] = data.time.split(":").map(Number);
  const mins = h * 60 + m;
  if (mins < OPEN_MINUTES || mins > CLOSE_MINUTES) {
    msg.textContent = "Please choose a time between 8:00am and 7:30pm.";
    msg.classList.add("error");
    return;
  }

  // Replace this with a real API call / email service when ready.
  console.log("Appointment request:", data);
  msg.textContent = `Thank you, ${data.name.trim()}! We've received your request.`;
  msg.classList.add("ok");
  form.reset();
});