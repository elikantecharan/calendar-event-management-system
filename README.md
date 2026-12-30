# Calendar Event Management and Notification System

[![JavaScript](https://img.shields.io/badge/javascript-ES6+-yellow.svg)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![HTML5](https://img.shields.io/badge/HTML5-CSS3-blue.svg)](https://github.com/elikantecharan/calendar-event-management-system)
[![GitHub Pages](https://img.shields.io/badge/deployment-GitHub%20Pages-brightgreen.svg)](https://elikantecharan.github.io/calendar-event-management-system/)

A browser-based calendar and event scheduling web application (`EventFlow.js`) built with **HTML5, CSS3, and Vanilla JavaScript (ES6+)** using LocalStorage persistence.

---

## Implemented Features

- **Dynamic Monthly Calendar Grid:** Navigate month-to-month (`Prev` / `Next`) or jump straight back to `Today`, with automated highlighting of the current day.
- **Event Scheduling Modal:** Create events with title, date, time, category (`Work & Tech`, `Academic & Exam`, `Personal & Reminders`), and description/notes.
- **Color-Coded Event Chips:** Scheduled events render directly on their calendar day cell styled by category.
- **Persistent Local Storage:** Events are stored in browser `localStorage` (`calendar_events`) and automatically persist across reloads. Seeded with 3 sample events on first load.

---

## Planned Enhancements

The UI layout already includes controls ready for future JavaScript wiring:
- Live filtering by event category in the sidebar
- Real-time search across scheduled events
- Editing and deleting existing events
- Automated browser notifications and toast reminders 15 minutes before events

---

## Project Structure

```text
calendar-event-management-system/
├── index.html   # Calendar layout, sidebar, modal form, and toast container
├── style.css    # Responsive dark-mode styling
├── script.js    # Calendar rendering, navigation, event creation, and LocalStorage persistence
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

## Author

**Elikante Charan**
- GitHub: [@elikantecharan](https://github.com/elikantecharan)
- Email: [elikantecharan@gmail.com](mailto:elikantecharan@gmail.com)
- Portfolio: [https://elikantecharan.github.io/portfolio/](https://elikantecharan.github.io/portfolio/)
