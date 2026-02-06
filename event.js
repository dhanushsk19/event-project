let isExpanded = false;

function toggleCards() {
  const extraCards = document.querySelectorAll(".event-card.hidden");
  const btn = document.getElementById("toggleBtn");

  if (isExpanded) {
    // HIDE cards
    extraCards.forEach(card => {
      card.style.display = "none";
    });
    btn.textContent = "Load More";
  } else {
    // SHOW cards
    extraCards.forEach(card => {
      card.style.display = "block";
    });
    btn.textContent = "Load Less";
  }

  isExpanded = !isExpanded;
}
