const departureList = document.querySelector("#departure-list");
const departureNote = document.querySelector("#departure-note");
const departureEmpty = document.querySelector("#departure-empty");

if (departureList && departureNote && departureEmpty) {
  // Календарный день проверяется по часовому поясу Новосибирска.
  const today = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Novosibirsk",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  const departureDates = departureList.querySelectorAll(".departure-date");
  let upcomingCount = 0;

  for (const date of departureDates) {
    const isPast = date.dateTime < today;
    const card = date.closest(".departure");
    if (card) card.hidden = isPast;
    if (!isPast) upcomingCount += 1;
  }

  departureList.hidden = upcomingCount === 0;
  departureNote.hidden = upcomingCount === 0;
  departureEmpty.hidden = upcomingCount > 0;
}
