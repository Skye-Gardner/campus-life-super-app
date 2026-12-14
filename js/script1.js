
function updateClock() {
      const now = new Date();
      const clockElement = document.getElementById("live-clock");
clockElement.textContent = now.toLocaleTimeString();
      
      // Updates the machine-readable datetime attribute
      clockElement.setAttribute("datetime", now.toISOString());
    }

    updateClock(); // Run immediately so there is no 1-second delay on load
    setInterval(updateClock, 1000); // Update every second