document.addEventListener('DOMContentLoaded', () => {
    let currentDate = new Date();
    let events = JSON.parse(localStorage.getItem('calendar_events')) || [
        {
            id: '1',
            title: 'AI Smart Recruitment Demo',
            date: '2026-09-10',
            time: '10:00',
            category: 'work',
            notes: 'Present machine learning model evaluation to team.'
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

    const monthYearText = document.getElementById('currentMonthYear');
    const daysContainer = document.getElementById('daysContainer');
    const eventModal = document.getElementById('eventModal');
    const eventForm = document.getElementById('eventForm');
    const openModalBtn = document.getElementById('openModalBtn');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const cancelModalBtn = document.getElementById('cancelModalBtn');

    function renderCalendar() {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        monthYearText.textContent = `${monthNames[month]} ${year}`;

        const firstDayIndex = new Date(year, month, 1).getDay();
        const lastDay = new Date(year, month + 1, 0).getDate();

        daysContainer.innerHTML = '';

        // Empty cells for previous month offset
        for (let x = 0; x < firstDayIndex; x++) {
            const emptyDiv = document.createElement('div');
            emptyDiv.classList.add('day-cell', 'empty');
            daysContainer.appendChild(emptyDiv);
        }

        // Current month day cells
        const today = new Date();
        for (let day = 1; day <= lastDay; day++) {
            const dayCell = document.createElement('div');
            dayCell.classList.add('day-cell');

            const formattedDate = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            if (day === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
                dayCell.classList.add('today');
            }

            const dayNumber = document.createElement('div');
            dayNumber.classList.add('day-number');
            dayNumber.textContent = day;
            dayCell.appendChild(dayNumber);

            // Filter events for this date
            const dayEvents = events.filter(e => e.date === formattedDate);
            dayEvents.forEach(evt => {
                const chip = document.createElement('div');
                chip.classList.add('event-chip', evt.category);
                chip.textContent = `${evt.time} ${evt.title}`;
                dayCell.appendChild(chip);
            });

            daysContainer.appendChild(dayCell);
        }
    }

    // Month Navigation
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

    // Modal Control
    openModalBtn.addEventListener('click', () => eventModal.classList.add('active'));
    closeModalBtn.addEventListener('click', () => eventModal.classList.remove('active'));
    cancelModalBtn.addEventListener('click', () => eventModal.classList.remove('active'));

    // Save Event
    eventForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const newEvent = {
            id: Date.now().toString(),
            title: document.getElementById('eventTitle').value,
            date: document.getElementById('eventDate').value,
            time: document.getElementById('eventTime').value,
            category: document.getElementById('eventCategory').value,
            notes: document.getElementById('eventNotes').value
        };

        events.push(newEvent);
        localStorage.setItem('calendar_events', JSON.stringify(events));
        eventForm.reset();
        eventModal.classList.remove('active');
        renderCalendar();
    });

    renderCalendar();
});
