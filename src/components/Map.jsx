import { useEffect } from "react";
import "../scss/molecules/map.scss";

export default function Map() {
  useEffect(() => {
    // ===============================
    // 1️⃣ CARGAR LEAFLET CSS (CDN)
    // ===============================
    if (!document.querySelector('link[data-leaflet-css]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      link.setAttribute("data-leaflet-css", "true");
      document.head.appendChild(link);
    }

    // ===============================
    // 2️⃣ CARGAR LEAFLET JS (CDN)
    // ===============================
    if (!window.L && !document.querySelector('script[data-leaflet-js]')) {
      const script = document.createElement("script");
      script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      script.defer = true;
      script.setAttribute("data-leaflet-js", "true");
      script.onload = initMap;
      document.body.appendChild(script);
    } else {
      initMap();
    }

    let map = null;

    // ===============================
    // 3️⃣ INIT MAP (TU JS ORIGINAL)
    // ===============================
    function initMap() {
      if (!window.L) return;

      const mapElement = document.getElementById("map");
      if (!mapElement) return;

      // Evitar doble init (React StrictMode)
      if (mapElement.dataset.mapInit === "1") return;
      mapElement.dataset.mapInit = "1";

      const popupText =
        mapElement.dataset.popupText || "Ubicación";

      const addressCoordinates = [40.4168, -3.7038];

      map = window.L.map("map", {
        zoomControl: false,
        scrollWheelZoom: false,
      }).setView(addressCoordinates, 17);

      window.L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
        {
          attribution: "&copy; OpenStreetMap",
          minZoom: 2,
          maxZoom: 18,
        }
      ).addTo(map);

      const customIcon = window.L.icon({
        iconUrl:
          "https://www.codigobeta.es/wp-content/uploads/2025/03/location-01.svg",
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -35],
      });

      window.L.marker(addressCoordinates, { icon: customIcon })
        .addTo(map)
        .bindPopup(`<div>${popupText}</div>`)
        .openPopup();

      // ===============================
      // 🔥 ZOOM CONTROLS (IGUAL QUE TU JS)
      // ===============================
      const zoomInButton = document.querySelector(".zoom-in");
      const zoomOutButton = document.querySelector(".zoom-out");

      if (zoomInButton) {
        zoomInButton.addEventListener("click", () => map.zoomIn());
      }

      if (zoomOutButton) {
        zoomOutButton.addEventListener("click", () => map.zoomOut());
      }
    }

    // ===============================
    // 4️⃣ CLEANUP
    // ===============================
    return () => {
      if (map) {
        map.remove();
      }
    };
    
  }, []);

  return (
    <section className="module_master_widget u-mt-0 color-mode--black u-pt-0 u-pb-0 map-width--xl">
      <div className="container-fluid">
        <div className="row">
          <div className="col">
            <div className="map">
              {/* MAPA */}
              <div
                id="map"
                className="map__element"
                data-popup-text="Estamos en Alicante. Pide cita y ven a vernos cuando quieras."
              ></div>

              {/* CONTROLES ZOOM */}
              <div className="map__zoom-controls">
                <button className="zoom-in" type="button">+</button>
                <button className="zoom-out" type="button">−</button>
              </div>

              {/* FOOTER */}
              <div className="map__footer">
                <a
                  href="https://maps.google.com/?q=Alicante"
                  target="_blank"
                  rel="noreferrer"
                  className="btn"
                >
                  Ver en Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mask-color" style={{ backgroundColor: "#ffffff" }}></div>
    </section>
  );
}
