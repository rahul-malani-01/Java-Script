// helper.js — utility functions for formatting and logging (Task requirement)

// Function to format time in a consistent way
export function formatTime(minutes, seconds) {
    return `${minutes}:${seconds < 10 ? '0' + seconds : seconds}`;
}

// Function to log events to console
export function logEvent(message) {
    const timestamp = new Date().toLocaleTimeString();
    console.log(`[${timestamp}] ${message}`);
}