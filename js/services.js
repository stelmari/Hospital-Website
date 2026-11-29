document.querySelectorAll(".service-card").forEach((card) => {
  const appointmentLink = card.querySelector("a");
  appointmentLink.href = `appointment.html?service=${encodeURIComponent(card.dataset.service)}`;
});

document.querySelectorAll(".current-year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});
