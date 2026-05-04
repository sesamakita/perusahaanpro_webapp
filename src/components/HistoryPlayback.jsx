import React, { useState, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Calendar, Clock, Truck, Map as MapIcon, RotateCcw, FastForward, AlertCircle, MapPin } from 'lucide-react';
import FleetMap from './FleetMap';

const HistoryPlayback = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [progress, setProgress] = useState(0);
  const [selectedUnit, setSelectedUnit] = useState('HD785-07');
  
  // Dummy Path for Playback
  const [historyPath, setHistoryPath] = useState([
    { id: 'HD785-07', type: 'Truck', driver: 'Deni Apps', status: 'active', lat: -1.8923, lng: 121.4567, speed: 45, heading: 90 },
  ]);

  // Violation Events on Timeline
  const VIOLATIONS = [
    { time: 25, label: 'Overspeed (52 km/h)', type: 'error' },
    { time: 60, label: 'Geofence Exit', type: 'warning' },
    { time: 85, label: 'Hard Braking', type: 'warning' },
  ];

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 100;
          }
          return prev + 1;
        });

        // Simulate movement along a path
        setHistoryPath(prev => [{
          ...prev[0],
          lat: prev[0].lat + 0.0002 * playbackSpeed,
          lng: prev[0].lng + 0.0001 * playbackSpeed,
          speed: Math.floor(Math.random() * 20) + (progress > 20 && progress < 30 ? 55 : 30),
          heading: (prev[0].heading + 2) % 360
        }]);
      }, 500 / playbackSpeed);
    }
    return () => clearInterval(interval);
  }, [isPlaying, playbackSpeed, progress]);

  const handleReset = () => {
    setIsPlaying(false);
    setProgress(0);
    setHistoryPath([{ id: 'HD785-07', type: 'Truck', driver: 'Deni Apps', status: 'active', lat: -1.8923, lng: 121.4567, speed: 45, heading: 90 }]);
  };

  return (
    <div style={{ height: 'calc(100vh - 80px)', display: 'flex', flexDirection: 'column', animation: 'fadeIn 0.5s ease' }}>
      <div style={{ padding: '24px', background: 'rgba(15, 23, 42, 0.4)', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
         <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
            <div>
               <p style={{ fontSize: '10px', color: 'var(--text-secondary)', marginBottom: '4px' }}>SELECT UNIT</p>
               <select 
                  className="glass" 
                  value={selectedUnit}
                  onChange={(e) => setSelectedUnit(e.target.value)}
                  style={{ padding: '8px 16px', background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid var(--glass-border)', borderRadius: '8px', outline: 'none' }}
               >
                  <option value="HD785-07">HD785-07</option>
                  <option value="PC2000-12">PC2000-12</option>
                  <option value="LV-042">LV-042</option>
               </select>
            </div>
            <div>
               <p style={{ fontSize: '10px', color: 'var(--text-secondary)', marginBottom: '4px' }}>DATE</p>
               <div className="glass" style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                  <Calendar size={16} /> <span>May 01, 2024</span>
               </div>
            </div>
         </div>

         <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            {/* Speed Control */}
            <div style={{ display: 'flex', gap: '4px', background: 'rgba(255,255,255,0.05)', padding: '4px', borderRadius: '8px' }}>
               {[1, 2, 4, 8].map(s => (
                  <button 
                    key={s}
                    onClick={() => setPlaybackSpeed(s)}
                    style={{ 
                      padding: '4px 8px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontSize: '11px', fontWeight: '700',
                      background: playbackSpeed === s ? 'var(--primary)' : 'transparent',
                      color: 'white'
                    }}
                  >{s}x</button>
               ))}
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
               <button className="glass" onClick={handleReset} style={{ padding: '10px', color: 'white', cursor: 'pointer' }}><RotateCcw size={20} /></button>
               <button 
                  className="btn-primary" 
                  onClick={() => setIsPlaying(!isPlaying)}
                  style={{ width: '50px', height: '50px', borderRadius: '50%', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
               >
                  {isPlaying ? <Pause size={24} /> : <Play size={24} style={{ marginLeft: '4px' }} />}
               </button>
            </div>
         </div>
      </div>

      <div style={{ flex: 1, position: 'relative', display: 'flex' }}>
         <div style={{ flex: 1, position: 'relative' }}>
            <FleetMap vehicles={historyPath} />
            
            {/* Playback Progress Bar Overlay */}
            <div style={{ position: 'absolute', bottom: '30px', left: '30px', right: '30px', zIndex: 1000 }}>
               <div className="glass" style={{ padding: '24px', background: 'rgba(15, 23, 42, 0.95)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '11px', color: 'var(--text-secondary)' }}>
                     <span>08:00 AM</span>
                     <span style={{ fontWeight: '700', color: 'white' }}>
                        {Math.floor(8 + progress / 8)}:{Math.floor((progress % 8) * 7.5).toString().padStart(2, '0')} AM
                     </span>
                     <span>04:00 PM (Shift End)</span>
                  </div>
                  <div style={{ height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', position: 'relative', cursor: 'pointer' }}>
                     <div style={{ width: `${progress}%`, height: '100%', background: 'var(--primary)', borderRadius: '4px', transition: 'width 0.1s' }}></div>
                     
                     {/* Violation Markers on Timeline */}
                     {VIOLATIONS.map((v, i) => (
                        <div key={i} title={v.label} style={{ 
                           position: 'absolute', top: '-4px', left: `${v.time}%`, 
                           width: '8px', height: '16px', background: 'var(--error)', borderRadius: '2px',
                           boxShadow: '0 0 10px var(--error)', zIndex: 5
                        }}></div>
                     ))}

                     <div style={{ 
                       position: 'absolute', top: '-6px', left: `calc(${progress}% - 10px)`, 
                       width: '20px', height: '20px', background: 'white', borderRadius: '50%', 
                       boxShadow: '0 0 15px var(--primary)', zIndex: 10
                     }}></div>
                  </div>
               </div>
            </div>
         </div>

         {/* Playback Event Log Sidebar */}
         <div className="glass" style={{ width: '300px', borderLeft: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '20px', borderBottom: '1px solid var(--glass-border)' }}>
               <h4 style={{ fontSize: '16px', fontWeight: '700' }}>Playback Events</h4>
            </div>
            <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {[
                    { time: '08:00 AM', event: 'Engine Start', type: 'info' },
                    { time: '08:15 AM', event: 'Entered Pit A', type: 'info' },
                    { time: '08:35 AM', event: 'Overspeed Alert', type: 'error', detail: '52 km/h' },
                    { time: '09:10 AM', event: 'Hard Braking', type: 'warning' },
                    { time: '09:45 AM', event: 'Exited Geofence', type: 'warning' },
                  ].map((e, i) => (
                    <div key={i} style={{ 
                       padding: '12px', borderRadius: '12px', background: 'rgba(255,255,255,0.02)',
                       borderLeft: `3px solid ${e.type === 'error' ? 'var(--error)' : e.type === 'warning' ? 'var(--warning)' : 'var(--primary)'}`
                    }}>
                       <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                          <span style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>{e.time}</span>
                          {e.type === 'error' && <AlertCircle size={12} color="var(--error)" />}
                       </div>
                       <p style={{ fontSize: '13px', fontWeight: '600' }}>{e.event}</p>
                       {e.detail && <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{e.detail}</p>}
                    </div>
                  ))}
               </div>
            </div>
            {/* Real-time Telemetry Overlay */}
            <div style={{ padding: '20px', background: 'rgba(15, 23, 42, 0.4)', borderTop: '1px solid var(--glass-border)' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Speed</span>
                  <span style={{ fontWeight: '800', color: historyPath[0].speed > 50 ? 'var(--error)' : 'white' }}>{historyPath[0].speed} km/h</span>
               </div>
               <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Heading</span>
                  <span>{historyPath[0].heading}°</span>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default HistoryPlayback;
