# Calendar Event Management and Notification System

[![JavaScript](https://img.shields.io/badge/javascript-ES6+-yellow.svg)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![HTML5](https://img.shields.io/badge/HTML5-CSS3-blue.svg)](https://github.com/elikantecharan/calendar-event-management-system)
[![GitHub Pages](https://img.shields.io/badge/deployment-GitHub%20Pages-brightgreen.svg)](https://elikantecharan.github.io/calendar-event-management-system/)

A browser-based calendar and event scheduling web application (`EventFlow.js`) built with **HTML5, CSS3, and Vanilla JavaScript (ES6+)** using LocalStorage persistence.


![Calendar Event Management App Screenshot](docs/screenshot.png)

---

## Key Features

- **Dynamic Monthly Calendar Grid:** Navigate month-to-month (`Prev` / `Next`) or jump back to `Today`, with automated highlighting of the current day.
- **Full Event CRUD:** Click **Add New Event** (or any calendar day cell to pre-fill the date) to create events, and click any event chip to edit or delete it.
- **Live Category Filtering & Search:** Combine sidebar category filters (*Work & Tech*, *Academic & Exam*, *Personal & Reminders*) with real-time search across titles, notes, and categories, showing live match counts.
- **In-App Toasts & Browser Reminders:** Displays toast notifications for actions and upcoming events within 15 minutes, with optional browser `Notification` API permission handling.
- **Persistent Local Storage:** Events persist in browser `localStorage` (`calendar_events`) with safe fallback handling and 3 starter events on first load.
- **XSS-Safe Rendering:** Renders user-entered event text via `textContent` instead of `innerHTML`.

---

## Project Structure

```text
calendar-event-management-system/
├── index.html   # Calendar layout, sidebar, modal form, and toast container
├── style.css    # Responsive dark-mode styling and toast animations
├── script.js    # CRUD, category/search filtering, reminders, and LocalStorage persistence
└── README.md    # Project documentation
```

---

## Live Demo & Running Locally

- **Live Web App:** [https://elikantecharan.github.io/calendar-event-management-system/](https://elikantecharan.github.io/calendar-event-management-system/)

1. Clone the repository:
   ```bash
   git clone https://github.com/elikantecharan/calendar-event-management-system.git
   cd calendar-event-management-system
   ```
2. Open `index.html` in any modern web browser (no dependencies or build step required).

---

## Planned Future Improvements

- Export / import events as `.json` or `.ics` calendar files
- Recurring event scheduling

---

## Author

**Elikante Charan**
- GitHub: [@elikantecharan](https://github.com/elikantecharan)
- Email: [elikantecharan@gmail.com](mailto:elikantecharan@gmail.com)
- Portfolio: [https://elikantecharan.github.io/portfolio/](https://elikantecharan.github.io/portfolio/)
