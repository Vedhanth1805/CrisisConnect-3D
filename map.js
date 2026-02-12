// Initialize the map
let map = L.map('map').setView([20.5937, 78.9629], 5); // India Center

// Add OpenStreetMap tile layer
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Load SOS alerts from localStorage
let alerts = JSON.parse(localStorage.getItem("sos_alerts")) || [];

alerts.forEach(alert => {
    let markerColor = alert.status === 'resolved' ? 'green' : 'red';

    // Custom icon for marker color
    let customIcon = L.divIcon({
        html: `<div style="background-color:${markerColor};
               width:16px; height:16px; border-radius:50%; border:2px solid white;"></div>`,
        className: ""
    });

    // Add marker with popup showing details
    let marker = L.marker([alert.lat, alert.lng], { icon: customIcon }).addTo(map);
    marker.bindPopup(`
        <div style="font-size:14px;">
            <strong>🆔 Name:</strong> ${alert.name} <br>
            <strong>🚨 Emergency:</strong> ${alert.emergency} <br>
            <strong>📍 Location:</strong> ${alert.lat.toFixed(4)}, ${alert.lng.toFixed(4)} <br>
            <button onclick="resolveAlert('${alert.id}')"
                style="margin-top:5px; padding:4px 8px; background:#28a745; color:white; border:none; border-radius:4px; cursor:pointer;">
                Mark as Resolved
            </button>
        </div>
    `);
});

// Function to mark alert as resolved
function resolveAlert(id) {
    alerts = alerts.map(a => a.id === id ? { ...a, status: 'resolved' } : a);
    localStorage.setItem("sos_alerts", JSON.stringify(alerts));
    location.reload();
}
