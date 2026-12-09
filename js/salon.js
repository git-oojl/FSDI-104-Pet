let salon = {
    name: "Pets Inc",
    hours: {
        open: "9:00 AM",
        close: "10:00 PM"
    },
    phone: "664-555-1234",
    address: {
        street: "234 X Alley",
        city: "Tijuana",
        state: "BC",
        zip: "22123"
    }
};

function displaySalonInfo() {
    let salonInfo = document.getElementById("salonInfo");

    salonInfo.textContent = `Welcome to ${salon.name}! We are located at ${salon.address.street}, ${salon.address.city}, ${salon.address.state} ${salon.address.zip}. Our hours of operation are from ${salon.hours.open} to ${salon.hours.close}. You can contact us at ${salon.phone}.`;
}

displaySalonInfo();
