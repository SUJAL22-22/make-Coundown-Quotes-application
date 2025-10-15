// Countdown to January 1, 2026
const targetDate = new Date('2026-01-01T00:00:00').getTime();

// Get circle elements
const daysCircle = document.querySelector('#days-circle circle');
const hoursCircle = document.querySelector('#hours-circle circle');
const minutesCircle = document.querySelector('#minutes-circle circle');
const secondsCircle = document.querySelector('#seconds-circle circle');

// Calculate circle circumference
const radius = 70;
const circumference = 2 * Math.PI * radius;

// Set initial stroke dasharray
[daysCircle, hoursCircle, minutesCircle, secondsCircle].forEach(circle => {
    circle.style.strokeDasharray = circumference;
    circle.style.strokeDashoffset = circumference;
});

// Function to update circle progress
function updateCircle(circle, current, max) {
    const progress = current / max;
    const offset = circumference - (progress * circumference);
    circle.style.strokeDashoffset = offset;
}

// Countdown function
function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;
    
    if (distance < 0) {
        clearInterval(countdownInterval);
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
        document.querySelector('.event-message').textContent = 'Happy New Year 2026! 🎉';
        
        // Reset all circles to full
        [daysCircle, hoursCircle, minutesCircle, secondsCircle].forEach(circle => {
            circle.style.strokeDashoffset = 0;
        });
        return;
    }
    
    // Calculate time units
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    // Update text
    document.getElementById('days').textContent = days.toString().padStart(2, '0');
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
    
    // Update circles with progress
    // Days: max 365 (approximate year)
    updateCircle(daysCircle, days, 365);
    
    // Hours: max 24
    updateCircle(hoursCircle, hours, 24);
    
    // Minutes: max 60
    updateCircle(minutesCircle, minutes, 60);
    
    // Seconds: max 60
    updateCircle(secondsCircle, seconds, 60);
}

// Initial call
updateCountdown();

// Update every second
const countdownInterval = setInterval(updateCountdown, 1000);
