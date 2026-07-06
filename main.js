"use strict";

let timer = null;

const displayCountdown = () => {
    // Set your target event date here
    const eventDate = new Date("December 25, 2026 00:00:00");
    const today = new Date();
    
    // Calculate total difference in seconds
    let totalSeconds = (eventDate - today) / 1000;

    if (totalSeconds <= 0) {
        clearInterval(timer);
        document.getElementById("message").textContent = "The event has started!";
        return;
    }

    // Calculations based on specs
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = Math.floor(totalSeconds % 60);

    // Update DOM
    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
};

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("countdown").addEventListener("click", () => {
        clearInterval(timer); // Cancel previous interval
        displayCountdown();   // Run once immediately
        timer = setInterval(displayCountdown, 1000); // Update every second
    });
});