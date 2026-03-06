var map=L.map('map').setView([19.43,-99.13],12)
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19}).addTo(map)
L.marker([19.43,-99.13]).addTo(map).bindPopup("Reporte ciudadano")
