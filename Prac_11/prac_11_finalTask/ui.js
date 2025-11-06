// ui.js — handles dynamic UI and responsive design behavior

// Function to change background color based on screen size
export function handleViewportChange() {
    // If screen width < 600px, apply a light blue background
    if (window.innerWidth < 600) {
        document.body.style.background = '#f0f8ff';
    } else {
        // For larger screens, use white background
        document.body.style.background = 'white';
    }
}

// Function to add dynamic behavior (event delegation)
export function addDynamicSessions() {
    const sessionsDiv = document.getElementById('sessions');

    // Add event listener to parent container (event delegation)
    sessionsDiv.addEventListener('click', (e) => {
        // Check if clicked element has class "session"
        if (e.target.classList.contains('session')) {
            alert("You selected: " + e.target.textContent);
        }
    });
}

// Function to add a new session dynamically (Task requirement)
export function addNewSession() {
    const sessionsDiv = document.getElementById('sessions');
    
    // Create a new session element
    const newSession = document.createElement('div');
    newSession.className = 'session';
    
    // Generate a random time between 12:00 and 17:00
    const randomHour = Math.floor(Math.random() * 6) + 12;
    const formattedTime = `${randomHour}:00`;
    
    newSession.dataset.time = formattedTime;
    newSession.textContent = `New Session - ${randomHour}:00 ${randomHour < 12 ? 'AM' : 'PM'}`;
    
    // Add the new session to the container
    sessionsDiv.appendChild(newSession);
    
    // Log the addition using helper module
    import('./helper.js').then(module => {
        module.logEvent(`New session added at ${formattedTime}`);
    });
}

// Initialize button event listener
export function initAddSessionButton() {
    const addButton = document.getElementById('addSessionBtn');
    if (addButton) {
        addButton.addEventListener('click', addNewSession);
    }
}