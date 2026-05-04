import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const FleetMap = ({ vehicles, selectedUnitId }) => {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markersRef = useRef({});
  const trailsRef = useRef({});

  useEffect(() => {
    if (!mapInstance.current) {
      mapInstance.current = L.map(mapRef.current, {
        zoomControl: false,
        attributionControl: false
      }).setView([-1.8923, 121.4567], 14);

      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 19
      }).addTo(mapInstance.current);

      L.control.zoom({ position: 'bottomright' }).addTo(mapInstance.current);

      // --- ADD GEOFENCES ---
      // Pit A Area
      L.polygon([
        [-1.8900, 121.4520],
        [-1.8910, 121.4580],
        [-1.8950, 121.4570],
        [-1.8940, 121.4510]
      ], {
        color: 'var(--primary)',
        fillColor: 'var(--primary)',
        fillOpacity: 0.1,
        weight: 2
      }).addTo(mapInstance.current).bindTooltip("PIT A - EXCAVATION", { permanent: true, direction: 'center', className: 'geofence-label' });

      // Blasting Zone (Red Zone)
      L.circle([-1.8980, 121.4550], {
        radius: 300,
        color: 'var(--error)',
        fillColor: 'var(--error)',
        fillOpacity: 0.2,
        weight: 2,
        dashArray: '5, 10'
      }).addTo(mapInstance.current).bindTooltip("BLASTING AREA - NO ENTRY", { permanent: false, direction: 'top' });
    }

    // Update Markers & Trails
    vehicles.forEach(v => {
      const pos = [v.lat, v.lng];

      // 1. Update/Create Marker
      if (markersRef.current[v.id]) {
        markersRef.current[v.id].setLatLng(pos);
        // Update Rotation (Heading)
        const iconElement = markersRef.current[v.id].getElement();
        if (iconElement) {
          const rotationDiv = iconElement.querySelector('.vehicle-rotation');
          if (rotationDiv) rotationDiv.style.transform = `rotate(${v.heading}deg)`;
        }
      } else {
        const iconHtml = `
          <div class="fleet-marker-container">
            <div class="vehicle-rotation" style="
              width: 36px; height: 36px; 
              background: ${v.status === 'warning' ? 'var(--warning)' : 'var(--primary)'}; 
              border-radius: 10px; display: flex; align-items: center; justify-content: center;
              border: 2px solid white; box-shadow: 0 0 15px rgba(0,0,0,0.5);
              transform: rotate(${v.heading}deg); transition: transform 0.5s ease;
            ">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><circle cx="7" cy="18" r="2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-5l-4-4h-3v9Z"/><circle cx="17" cy="18" r="2"/></svg>
            </div>
            <div class="marker-label">${v.id}</div>
          </div>
        `;

        const marker = L.marker(pos, {
          icon: L.divIcon({ className: 'custom-div-icon', html: iconHtml, iconSize: [40, 40], iconAnchor: [20, 20] })
        }).addTo(mapInstance.current);
        
        markersRef.current[v.id] = marker;
      }

      // 2. Update/Create Trail (Breadcrumb)
      if (!trailsRef.current[v.id]) {
        trailsRef.current[v.id] = L.polyline([pos], {
          color: v.status === 'warning' ? 'var(--warning)' : 'var(--primary)',
          weight: 2,
          opacity: 0.5,
          dashArray: '5, 10'
        }).addTo(mapInstance.current);
      } else {
        trailsRef.current[v.id].addLatLng(pos);
        // Limit trail length to last 20 points
        const latlngs = trailsRef.current[v.id].getLatLngs();
        if (latlngs.length > 20) {
          latlngs.shift();
          trailsRef.current[v.id].setLatLngs(latlngs);
        }
      }

      // 3. Center map on selected unit
      if (v.id === selectedUnitId) {
        mapInstance.current.panTo(pos);
      }
    });
  }, [vehicles, selectedUnitId]);

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden', borderRadius: '16px' }}>
      <div ref={mapRef} style={{ width: '100%', height: '100%' }} />
      
      {/* Legend Map Overlay */}
      <div className="glass" style={{ 
        position: 'absolute', top: '20px', left: '20px', 
        padding: '12px 16px', zIndex: 1000,
        display: 'flex', flexDirection: 'column', gap: '8px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px' }}>
          <div style={{ width: '20px', height: '10px', border: '2px solid var(--primary)', background: 'rgba(37, 99, 235, 0.1)' }}></div>
          <span>Pit Area A</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px' }}>
          <div style={{ width: '20px', height: '10px', border: '2px dashed var(--error)', background: 'rgba(239, 68, 68, 0.1)' }}></div>
          <span>Blasting Zone</span>
        </div>
      </div>

      <style>{`
        .marker-label {
          position: absolute; top: -20px; left: 50%; transform: translateX(-50%);
          background: #0f172a; color: white; padding: 2px 6px; border-radius: 4px;
          font-size: 10px; font-weight: 700; border: 1px solid rgba(255,255,255,0.2);
          white-space: nowrap; pointer-events: none;
        }
        .geofence-label {
          background: none !important; border: none !important; box-shadow: none !important;
          color: white; font-weight: 800; font-size: 14px; opacity: 0.4; letter-spacing: 2px;
        }
      `}</style>
    </div>
  );
};

export default FleetMap;
