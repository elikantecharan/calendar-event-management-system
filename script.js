const STORAGE_KEY = 'calendar_events';
const REMINDER_WINDOW_MS = 15 * 60 * 1000;

const CATEGORY_LABELS = {
    work: 'Work & Tech',
    academic: 'Academic & Exam',
    personal: 'Personal & Reminders'
};

const DEFAULT_EVENTS = [
    {
        id: '1',
        title: 'AI Smart Recruitment Demo',
        date: '2026-09-10',
        time: '10:00',
        category: 'work',
        notes: 'Present TF-IDF candidate ranking evaluation to team.'
    },
    {
        id: '2',
        title: 'LSTM Deep Learning Review',
        date: '2026-09-15',
        time: '14:30',
        category: 'academic',
        notes: 'Analyze time-series weather forecasting curves.'
    },
    {
        id: '3',
        title: 'Portfolio Website Update',
        date: '2026-09-20',
        time: '16:00',
        category: 'personal',
        notes: 'Check GitHub Pages live deployment link.'
    }
];

function formatDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function filterEvents(events, activeCategory, searchQuery) {
    const normalizedQuery = (searchQuery || '').trim().toLowerCase();
    return events.filter((event) => {
        const matchesCategory = activeCategory === 'all' || event.category === activeCategory;
        if (!matchesCategory) return false;
        if (!normalizedQuery) return true;
        const categoryLabel = (CATEGORY_LABELS[event.category] || '').toLowerCase();
        return (
            event.title.toLowerCase().includes(normalizedQuery) ||
            (event.notes || '').toLowerCase().includes(normalizedQuery) ||
            categoryLabel.includes(normalizedQuery)
        );
    });
}

function getUpcomingEvents(events, nowMs, notifiedIds) {
    return events.filter((event) => {
        if (!event.date || !event.time || notifiedIds.has(event.id)) return false;
        const eventMs = new Date(`${event.date}T${event.time}:00`).getTime();
        if (Number.isNaN(eventMs)) return false;
        const diff = eventMs - nowMs;
        return diff >= 0 && diff <= REMINDER_WINDOW_MS;
    });
}

function loadEvents() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return DEFAULT_EVENTS.map((e) => ({ ...e }));
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : DEFAULT_EVENTS.map((e) => ({ ...e }));
    } catch {
        return DEFAULT_EVENTS.map((e) => ({ ...e }));
    }
}

function saveEvents(events) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
        return true;
    } catch {
        return false;
    }
}

// Export pure helpers for unit testing in Node.js environments
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { filterEvents, getUpcomingEvents, formatDateKey, CATEGORY_LABELS };
}

if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        let currentDate = new Date();
        let events = loadEvents();
        let activeCategory = 'all';
        let searchQuery = '';
        let editingEventId = null;
        const notifiedIds = new Set();

        const monthYearText = document.getElementById('currentMonthYear');
        const daysContainer = document.getElementById('daysContainer');
        const eventModal = document.getElementById('eventModal');
        const eventForm = document.getElementById('eventForm');
        const modalTitle = document.getElementById('modalTitle');
        const saveEventBtn = document.getElementById('saveEventBtn');
        const deleteEventBtn = document.getElementById('deleteEventBtn');
        const openModalBtn = document.getElementById('openModalBtn');
        const closeModalBtn = document.getElementById('closeModalBtn');
        const cancelModalBtn = document.getElementById('cancelModalBtn');
        const searchInput = document.getElementById('searchInput');
        const searchStatus = document.getElementById('searchStatus');
        const categoryItems = document.querySelectorAll('.cat-item');
        const enableAlertsBtn = document.getElementById('enableAlertsBtn');
        const alertStatus = document.getElementById('alertStatus');
        const toastContainer = document.getElementById('toastContainer');

        const titleInput = document.getElementById('eventTitle');
        const dateInput = document.getElementById('eventDate');
        const timeInput = document.getElementById('eventTime');
        const categoryInput = document.getElementById('eventCategory');
        const notesInput = document.getElementById('eventNotes');

        function showToast(message, type = 'info') {
            if (!toastContainer) return;
            const toast = document.createElement('div');
            toast.className = `toast ${type}`;
            toast.textContent = message;
            toastContainer.appendChild(toast);
            setTimeout(() => toast.remove(), 4500);
        }

        function updateAlertStatus() {
            if (!alertStatus) return;
            if (typeof Notification === 'undefined') {
                alertStatus.textContent = 'Browser notifications unavailable; in-app toasts active.';
                return;
            }
            if (Notification.permission === 'granted') {
                alertStatus.textContent = 'Browser alerts enabled.';
            } else if (Notification.permission === 'denied') {
                alertStatus.textContent = 'Browser alerts blocked; using in-app toasts.';
            } else {
                alertStatus.textContent = 'In-app toasts active.';
            }
        }

        function openCreateModal(prefillDate = '') {
            editingEventId = null;
            modalTitle.textContent = 'Create Scheduled Event';
            saveEventBtn.textContent = 'Save Event';
            deleteEventBtn.hidden = true;
            eventForm.reset();
            dateInput.value = prefillDate || formatDateKey(new Date());
            eventModal.classList.add('active');
            titleInput.focus();
        }

        function openEditModal(evt) {
            editingEventId = evt.id;
            modalTitle.textContent = 'Edit Scheduled Event';
            saveEventBtn.textContent = 'Update Event';
            deleteEventBtn.hidden = false;
            titleInput.value = evt.title;
            dateInput.value = evt.date;
            timeInput.value = evt.time;
            categoryInput.value = evt.category;
            notesInput.value = evt.notes || '';
            eventModal.classList.add('active');
            titleInput.focus();
        }

        function closeModal() {
            eventModal.classList.remove('active');
            editingEventId = null;
        }

        function renderCalendar() {
            const year = currentDate.getFullYear();
            const month = currentDate.getMonth();
            const monthNames = [
                'January', 'February', 'March', 'April', 'May', 'June',
                'July', 'August', 'September', 'October', 'November', 'December'
            ];
            monthYearText.textContent = `${monthNames[month]} ${year}`;

            const firstDayIndex = new Date(year, month, 1).getDay();
            const lastDay = new Date(year, month + 1, 0).getDate();
            const filteredEvents = filterEvents(events, activeCategory, searchQuery);

            const isFiltering = activeCategory !== 'all' || searchQuery.trim().length > 0;
            if (isFiltering) {
                const label = activeCategory === 'all' ? 'all categories' : CATEGORY_LABELS[activeCategory];
                searchStatus.textContent = filteredEvents.length === 0
                    ? `No events match "${searchQuery.trim() || label}".`
                    : `Showing ${filteredEvents.length} matching event(s) in ${label}.`;
            } else {
                searchStatus.textContent = '';
            }

            daysContainer.innerHTML = '';

            for (let x = 0; x < firstDayIndex; x++) {
                const emptyDiv = document.createElement('div');
                emptyDiv.classList.add('day-cell', 'empty');
                daysContainer.appendChild(emptyDiv);
            }

            const todayKey = formatDateKey(new Date());
            for (let day = 1; day <= lastDay; day++) {
                const dayCell = document.createElement('div');
                dayCell.classList.add('day-cell');

                const formattedDate = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                if (formattedDate === todayKey) {
                    dayCell.classList.add('today');
                }

                const dayNumber = document.createElement('div');
                dayNumber.classList.add('day-number');
                dayNumber.textContent = String(day);
                dayCell.appendChild(dayNumber);

                const dayEvents = filteredEvents
                    .filter((e) => e.date === formattedDate)
                    .sort((a, b) => (a.time || '').localeCompare(b.time || ''));

                dayEvents.forEach((evt) => {
                    const chip = document.createElement('div');
                    chip.classList.add('event-chip', evt.category);
                    chip.textContent = `${evt.time} ${evt.title}`;
                    chip.title = evt.notes ? `${evt.title} — ${evt.notes}` : evt.title;
                    chip.addEventListener('click', (e) => {
                        e.stopPropagation();
                        openEditModal(evt);
                    });
                    dayCell.appendChild(chip);
                });

                dayCell.addEventListener('click', () => openCreateModal(formattedDate));
                daysContainer.appendChild(dayCell);
            }
        }

        function checkUpcomingReminders() {
            const upcoming = getUpcomingEvents(events, Date.now(), notifiedIds);
            upcoming.forEach((evt) => {
                notifiedIds.add(evt.id);
                const msg = `Upcoming event at ${evt.time}: ${evt.title}`;
                showToast(msg, 'reminder');
                if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
                    new Notification('EventFlow Reminder', { body: msg });
                }
            });
        }

        // Month navigation
        document.getElementById('prevMonth').addEventListener('click', () => {
            currentDate.setMonth(currentDate.getMonth() - 1);
            renderCalendar();
        });

        document.getElementById('nextMonth').addEventListener('click', () => {
            currentDate.setMonth(currentDate.getMonth() + 1);
            renderCalendar();
        });

        document.getElementById('todayBtn').addEventListener('click', () => {
            currentDate = new Date();
            renderCalendar();
        });

        // Category filters
        categoryItems.forEach((item) => {
            item.addEventListener('click', () => {
                categoryItems.forEach((c) => c.classList.remove('active'));
                item.classList.add('active');
                activeCategory = item.dataset.cat || 'all';
                renderCalendar();
            });
        });

        // Live search
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            renderCalendar();
        });

        // Browser alert permission toggle
        enableAlertsBtn.addEventListener('click', async () => {
            if (typeof Notification === 'undefined') {
                showToast('Browser notifications are not supported here.', 'info');
                return;
            }
            const result = await Notification.requestPermission();
            updateAlertStatus();
            if (result === 'granted') {
                showToast('Browser reminders enabled!', 'success');
                checkUpcomingReminders();
            } else {
                showToast('Permission not granted; using in-app toasts.', 'info');
            }
        });

        // Modal controls
        openModalBtn.addEventListener('click', () => openCreateModal());
        closeModalBtn.addEventListener('click', closeModal);
        cancelModalBtn.addEventListener('click', closeModal);
        eventModal.addEventListener('click', (e) => {
            if (e.target === eventModal) closeModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && eventModal.classList.contains('active')) {
                closeModal();
            }
        });

        // Create / Update event
        eventForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const title = titleInput.value.trim();
            if (!title) {
                showToast('Event title cannot be empty.', 'danger');
                return;
            }
            const payload = {
                id: editingEventId || Date.now().toString(),
                title,
                date: dateInput.value,
                time: timeInput.value,
                category: categoryInput.value,
                notes: notesInput.value.trim()
            };

            if (editingEventId) {
                events = events.map((evt) => (evt.id === editingEventId ? payload : evt));
                notifiedIds.delete(editingEventId);
                showToast(`Updated "${title}".`, 'success');
            } else {
                events.push(payload);
                showToast(`Added "${title}".`, 'success');
            }

            if (!saveEvents(events)) {
                showToast('Could not save to local storage.', 'danger');
            }
            closeModal();
            renderCalendar();
            checkUpcomingReminders();
        });

        // Delete event
        deleteEventBtn.addEventListener('click', () => {
            if (!editingEventId) return;
            const target = events.find((evt) => evt.id === editingEventId);
            if (!target) return;
            if (!window.confirm(`Delete "${target.title}"?`)) return;

            events = events.filter((evt) => evt.id !== editingEventId);
            notifiedIds.delete(editingEventId);
            saveEvents(events);
            closeModal();
            renderCalendar();
            showToast(`Deleted "${target.title}".`, 'danger');
        });

        updateAlertStatus();
        renderCalendar();
        checkUpcomingReminders();
        setInterval(checkUpcomingReminders, 30000);
    });
}
