// Sample/synthetic events for the demo — swap with real data if you reuse this
const events = [
  { id: 1, name: "Community Garden Cleanup", date: "Sept 12", spotsLeft: 8 },
  { id: 2, name: "Food Pantry Restock", date: "Sept 19", spotsLeft: 15 },
  { id: 3, name: "Youth Tutoring Night", date: "Sept 26", spotsLeft: 5 },
];

const eventGrid = document.getElementById("eventGrid");
const eventSelect = document.getElementById("eventSelect");

events.forEach((e) => {
  const card = document.createElement("div");
  card.className = "event-card";
  card.innerHTML = `<h3>${e.name}</h3><p>${e.date} &middot; ${e.spotsLeft} spots left</p>`;
  eventGrid.appendChild(card);

  const opt = document.createElement("option");
  opt.value = e.id;
  opt.textContent = e.name;
  eventSelect.appendChild(opt);
});

document.getElementById("signupBtn").addEventListener("click", () => {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const eventId = eventSelect.value;
  const confirmation = document.getElementById("confirmation");

  if (!name || !email || !eventId) {
    confirmation.style.color = "#c0392b";
    confirmation.textContent = "Please fill out all fields before submitting.";
    return;
  }

  const chosen = events.find((e) => e.id == eventId);
  confirmation.style.color = "#2f6f4f";
  confirmation.textContent = `Thanks, ${name}! You're signed up for "${chosen.name}" on ${chosen.date}. A confirmation would be emailed to ${email} in a real deployment.`;
});
