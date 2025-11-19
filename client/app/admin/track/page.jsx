// "use client";

// import React from "react";

// const TrackPage = () => {
//   return (
//     <div style={{ height: "100vh", width: "100%" }}>
//       {/* Google Map Embed */}
//       <iframe
//         src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.981260344854!2d72.877655!3d19.076090!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6300f2aef8f%3A0xa1b6c61c5c64f3b!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1694628939176!5m2!1sen!2sin"
//         width="100%"
//         height="100%"
//         style={{ border: 0 }}
//         allowFullScreen
//         loading="lazy"
//       ></iframe>
//     </div>
//   );
// };

// export default TrackPage;



"use client";

import { useEffect } from "react";

export default function TrackPage() {
  useEffect(() => {
    (async () => {
      if (typeof window !== "undefined") {
        const L = (await import("leaflet")).default;
        await import("leaflet/dist/leaflet.css");
        await import("leaflet-routing-machine");
        await import("leaflet-routing-machine/dist/leaflet-routing-machine.css");

        // Fix default icons
        const iconUrl = (await import("leaflet/dist/images/marker-icon.png")).default;
        const iconShadow = (await import("leaflet/dist/images/marker-shadow.png")).default;

        const defaultIcon = L.icon({
          iconUrl,
          shadowUrl: iconShadow,
          iconSize: [25, 41],
          iconAnchor: [12, 41],
        });
        L.Marker.prototype.options.icon = defaultIcon;

        // Custom icons
        const greenIcon = L.icon({
          iconUrl:
            "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png",
          shadowUrl: iconShadow,
          iconSize: [25, 41],
          iconAnchor: [12, 41],
        });

        const blueIcon = L.icon({
          iconUrl:
            "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png",
          shadowUrl: iconShadow,
          iconSize: [25, 41],
          iconAnchor: [12, 41],
        });

        const carIcon = L.icon({
          iconUrl: "https://cdn-icons-png.flaticon.com/512/744/744465.png", // 🚗
          iconSize: [40, 40],
          iconAnchor: [20, 20],
        });

        // Coordinates
        const pune = [18.5204, 73.8567];
        const mumbai = [19.076, 72.8777];
        const carLocation = [18.7557, 73.4091];

        // Init map
        const map = L.map("map", { center: pune, zoom: 8 });

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>',
        }).addTo(map);

        // Routing (road route Pune -> Mumbai)
        L.Routing.control({
          waypoints: [L.latLng(pune), L.latLng(mumbai)],
          lineOptions: { styles: [{ color: "red", weight: 5 }] },
          addWaypoints: false,
          draggableWaypoints: false,
          fitSelectedRoutes: true,
          show: false,
        }).addTo(map);

        // Markers
        L.marker(pune, { icon: greenIcon }).addTo(map).bindPopup("Pune (Start)");
        L.marker(mumbai, { icon: blueIcon }).addTo(map).bindPopup("Mumbai (End)");
        L.marker(carLocation, { icon: carIcon })
          .addTo(map)
          .bindPopup("Current Location (Car)");
      }
    })();
  }, []);

  return <div id="map" style={{ height: "100vh", width: "100%" }} />;
}
