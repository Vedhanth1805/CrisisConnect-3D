function sendSOS() {
    let name = document.getElementById("name").value;
    let emergency = document.getElementById("emergency").value;

    if (!name || !emergency) {
        alert("Please fill in all fields!");
        return;
    }

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(pos => {
            let alerts = JSON.parse(localStorage.getItem("sos_alerts")) || [];
            alerts.push({
                id: Date.now().toString(),
                name: name,
                emergency: emergency,
                lat: pos.coords.latitude,
                lng: pos.coords.longitude,
                status: 'new'
            });
            localStorage.setItem("sos_alerts", JSON.stringify(alerts));
            alert("🚨 SOS Sent!");
        });
    } else {
        alert("Geolocation is not supported by this browser.");
    }
}
