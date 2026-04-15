const checkbox = document.getElementById("checkbox");
const status = document.getElementById("status");
const card = document.getElementById("card");
const timeEl = document.getElementById("timeRemaining");

const dueDate = new Date("2026-03-01T10:00:00");

function updateTime() {
  const now = new Date();
  const diff = dueDate - now;

  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (diff <= 0) {
    timeEl.textContent = "Overdue!";
  } else if (minutes < 60) {
    timeEl.textContent = "Due now!";
  } else if (hours < 24) {
    timeEl.textContent = `Due in ${hours} hours`;
  } else if (days === 1) {
    timeEl.textContent = "Due tomorrow";
  } else {
    timeEl.textContent = `Due in ${days} days`;
  }
}

updateTime();
setInterval(updateTime, 60000);

checkbox.addEventListener("change", () => {
  if (checkbox.checked) {
    status.textContent = "Done";
    status.classList.remove("pending");
    card.classList.add("completed");
  } else {
    status.textContent = "Pending";
    status.classList.add("pending");
    card.classList.remove("completed");
  }
});

document.querySelector(".edit").onclick = () => {
  alert("Cannot edit in this demo!");
};

document.querySelector(".delete").onclick = () => {
  alert("Cannot delete in this demo!");
};
