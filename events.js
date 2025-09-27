// Event data structure
const events = [
    {
        id: 1,
        title: "Helobung Festival",
        description: "Annual celebration of T'boli culture featuring traditional music, dance, and crafts.",
        date: "2023-10-15",
        time: "9:00 AM - 6:00 PM",
        location: "Lake Sebu",
        category: "festivals",
        image: "images/helobung-festival.jpg"
    }
    // More events will be added here
];

// Calendar functionality
class EventCalendar {
    constructor() {
        this.currentDate = new Date();
        this.selectedDate = new Date();
        this.initCalendar();
        this.bindEvents();
    }

    initCalendar() {
        this.updateCalendarHeader();
        this.renderCalendarDays();
    }

    updateCalendarHeader() {
        const monthNames = ["January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"];
        const headerMonth = document.querySelector('.current-month');
        headerMonth.textContent = `${monthNames[this.currentDate.getMonth()]} ${this.currentDate.getFullYear()}`;
    }

    renderCalendarDays() {
        const calendarGrid = document.querySelector('.calendar-grid');
        calendarGrid.innerHTML = '';

        const firstDay = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), 1);
        const lastDay = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1, 0);
        const startingDay = firstDay.getDay();

        // Add day labels
        const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        dayLabels.forEach(day => {
            const dayLabel = document.createElement('div');
            dayLabel.classList.add('calendar-day', 'day-label');
            dayLabel.textContent = day;
            calendarGrid.appendChild(dayLabel);
        });

        // Add empty cells for days before the first day of the month
        for (let i = 0; i < startingDay; i++) {
            const emptyDay = document.createElement('div');
            emptyDay.classList.add('calendar-day', 'empty');
            calendarGrid.appendChild(emptyDay);
        }

        // Add days of the month
        for (let day = 1; day <= lastDay.getDate(); day++) {
            const dayElement = document.createElement('div');
            dayElement.classList.add('calendar-day');
            dayElement.textContent = day;

            const currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), day);
            
            // Check if the day has any events
            const hasEvent = events.some(event => {
                const eventDate = new Date(event.date);
                return eventDate.toDateString() === currentDate.toDateString();
            });

            if (hasEvent) {
                dayElement.classList.add('has-event');
            }

            // Check if it's today
            if (currentDate.toDateString() === new Date().toDateString()) {
                dayElement.classList.add('today');
            }

            dayElement.addEventListener('click', () => this.selectDate(currentDate));
            calendarGrid.appendChild(dayElement);
        }
    }

    bindEvents() {
        document.querySelector('.btn-prev-month').addEventListener('click', () => {
            this.currentDate.setMonth(this.currentDate.getMonth() - 1);
            this.initCalendar();
        });

        document.querySelector('.btn-next-month').addEventListener('click', () => {
            this.currentDate.setMonth(this.currentDate.getMonth() + 1);
            this.initCalendar();
        });
    }

    selectDate(date) {
        this.selectedDate = date;
        this.updateEventsList();
    }

    updateEventsList() {
        // Update events list based on selected date
        const selectedEvents = events.filter(event => {
            const eventDate = new Date(event.date);
            return eventDate.toDateString() === this.selectedDate.toDateString();
        });

        // TODO: Update UI to show selected date's events
    }
}

// Category filtering
function initCategoryFilters() {
    const categoryButtons = document.querySelectorAll('.category-btn');
    
    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active state
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Filter events
            const category = button.dataset.category;
            const filteredEvents = category === 'all' 
                ? events 
                : events.filter(event => event.category === category);

            updateFilteredEvents(filteredEvents);
        });
    });
}

function updateFilteredEvents(filteredEvents) {
    const container = document.querySelector('.filtered-events');
    container.innerHTML = '';

    filteredEvents.forEach(event => {
        const eventElement = createEventCard(event);
        container.appendChild(eventElement);
    });
}

function createEventCard(event) {
    // Create and return event card element
    const card = document.createElement('article');
    card.classList.add('event-card');
    // ... Add card content
    return card;
}

// Newsletter subscription
function initNewsletterForm() {
    const form = document.querySelector('.newsletter-form');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = form.querySelector('input[type="email"]').value;
        
        // TODO: Handle newsletter subscription
        console.log('Newsletter subscription:', email);
        
        // Show success message
        showToast('Thank you for subscribing!');
        form.reset();
    });
}

// Toast notification
function showToast(message) {
    const toast = document.createElement('div');
    toast.classList.add('toast');
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Initialize everything when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const calendar = new EventCalendar();
    initCategoryFilters();
    initNewsletterForm();
});