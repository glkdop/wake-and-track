const STORAGE_KEY = "wt-theme";
const themeToggle = document.querySelector("[data-theme-toggle]");
const themeLogos = document.querySelectorAll(".theme-logo");
const themeMeta = document.querySelector('meta[name="theme-color"]');

function getTheme() {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function applyTheme(theme, persist = false) {
  const next = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = next;

  if (themeMeta) {
    themeMeta.setAttribute("content", next === "dark" ? "#161714" : "#FAF7F0");
  }

  for (const logo of themeLogos) {
    logo.src = next === "dark" ? "assets/logo-dark.svg" : "assets/logo-light.svg";
  }

  if (themeToggle) {
    const isDark = next === "dark";
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute(
      "aria-label",
      isDark
        ? "Переключить оформление: сейчас графитовая тема"
        : "Переключить оформление: сейчас светлая тема"
    );
  }

  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Игнорируем отказ localStorage в приватном режиме.
    }
  }
}

applyTheme(getTheme(), false);

// Предзагружаем парный логотип, чтобы при смене темы надпись переключалась без задержки.
const preloadLogo = new Image();
preloadLogo.src = getTheme() === "dark" ? "assets/logo-light.svg" : "assets/logo-dark.svg";

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    applyTheme(getTheme() === "dark" ? "light" : "dark", true);
  });
}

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
