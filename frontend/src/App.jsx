import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Rnd } from "react-rnd"; 
import Hls from "hls.js"; 
import "./App.css"; 

const API_URL = "http://127.0.0.1:5000/overlays";

const STYLES = [
  { name: "Cyan", color: "#00f0ff", textShadow: "0 0 10px #00f0ff" },
  { name: "Red", color: "#ff0055", textShadow: "0 0 10px #ff0055" },
  { name: "Green", color: "#00ff66", textShadow: "0 0 10px #00ff66" },
  { name: "Gold", color: "#ffd700", textShadow: "0 0 10px #ffd700" },
  { name: "White", color: "#ffffff", textShadow: "0 2px 4px black" }
];

const DraggableItem = ({ overlay, updateOverlay, deleteOverlay, isSelected, onSelect, onDeselect }) => {
  const x = overlay.position?.x || 0;
  const y = overlay.position?.y || 0;
  const w = overlay.size?.width || 200;
  const h = overlay.size?.height || 100;
  const currentStyleIdx = overlay.styleIdx || 0;
  const currentStyle = STYLES[currentStyleIdx];

  const cycleStyle = (e) => {
    e.stopPropagation(); 
    const nextIdx = (currentStyleIdx + 1) % STYLES.length;
    updateOverlay(overlay._id, { styleIdx: nextIdx });
  };

  const handleDelete = (e) => {
    e.stopPropagation(); 
    deleteOverlay(overlay._id);
  };

  const handleDone = (e) => {
    e.stopPropagation();
    onDeselect();
  };

  const calculateFontSize = () => {
    const heightBased = h * 0.5; 
    const widthBased = w * 0.2;  
    return Math.min(heightBased, widthBased);
  };

  // SMART POSITIONING: If widget is at the very top (y < 50), flip controls to bottom
  const controlPositionStyle = y < 50 
    ? { top: '100%', marginTop: '8px' }  // Flip to Bottom
    : { top: '-40px' };                  // Default to Top

  return (
    <Rnd
      size={{ width: w, height: h }}
      position={{ x: x, y: y }}
      bounds="parent"
      minWidth={50}
      minHeight={30}
      onDragStart={() => onSelect()}
      onClick={() => onSelect()}
      onDragStop={(e, d) => {
        updateOverlay(overlay._id, { position: { x: d.x, y: d.y } });
      }}
      onResizeStop={(e, direction, ref, delta, position) => {
        updateOverlay(overlay._id, {
          size: { width: ref.offsetWidth, height: ref.offsetHeight },
          position: position 
        });
      }}
      style={{ 
        zIndex: isSelected ? 2147483647 : 1000, 
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "visible" 
      }}
    >
      {/* --- AESTHETIC CONTROLS --- */}
      {isSelected && (
        <div 
           style={{ 
             position: 'absolute', 
             right: 0, 
             // Apply Smart Flip Logic
             ...controlPositionStyle,
             
             display: 'flex', 
             gap: '8px', 
             zIndex: 2147483647,
             pointerEvents: 'auto',
             
             // GLASSMORPHISM CAPSULE STYLE
             background: 'rgba(20, 20, 20, 0.8)', // Dark semi-transparent
             backdropFilter: 'blur(4px)',          // Blur effect
             padding: '4px 8px',
             borderRadius: '20px',                 // Capsule shape
             border: '1px solid rgba(255, 255, 255, 0.1)',
             boxShadow: '0 4px 6px rgba(0,0,0,0.3)'
           }}
           onMouseDown={(e) => e.stopPropagation()} 
        >
          {/* Color Icon */}
          {overlay.type === 'text' && (
            <button 
              onClick={cycleStyle} 
              title="Change Color" 
              className="control-icon-btn"
              style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '16px', padding: '2px' }}
            >
              🎨
            </button>
          )}
          
          {/* Delete Icon */}
          <button 
            onClick={handleDelete} 
            title="Delete" 
            className="control-icon-btn"
            style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '16px', padding: '2px' }}
          >
            🗑️
          </button>

          {/* Done Icon */}
          <button 
            onClick={handleDone} 
            title="Done" 
            className="control-icon-btn"
            style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '16px', padding: '2px', color: '#00ff00' }}
          >
            ✅
          </button>
        </div>
      )}

      {/* --- VISUAL BOX --- */}
      <div 
        style={{ 
          width: '100%', height: '100%', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', 
          border: isSelected ? '2px dashed #ffffff' : 'none', 
          boxShadow: isSelected ? '0 0 15px rgba(255, 255, 255, 0.15)' : 'none',
          cursor: 'move'
        }}
      >
        {overlay.type === "image" ? (
          <img src={overlay.content} alt="widget" referrerPolicy="no-referrer" style={{ width: "100%", height: "100%", objectFit: "contain", pointerEvents: "none" }} />
        ) : (
          <span style={{ fontSize: `${calculateFontSize()}px`, lineHeight: "1.2", fontWeight: 'bold', color: currentStyle.color, textShadow: currentStyle.textShadow, textAlign: "center", whiteSpace: "normal", wordBreak: "break-word", pointerEvents: "none", width: "100%", padding: '4px' }}>
            {overlay.content}
          </span>
        )}
      </div>
    </Rnd>
  );
};

function App() {
  const [overlays, setOverlays] = useState([]);
  const [selectedId, setSelectedId] = useState(null); 
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  const [streamUrl, setStreamUrl] = useState("https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/index.m3u8");
  const [inputUrl, setInputUrl] = useState("");
  const [newContent, setNewContent] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  
  const videoRef = useRef(null);

  useEffect(() => { fetchOverlays(); }, []);

  useEffect(() => {
    if (streamUrl.includes(".m3u8") && videoRef.current) {
      if (Hls.isSupported()) {
        const hls = new Hls();
        hls.loadSource(streamUrl);
        hls.attachMedia(videoRef.current);
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          videoRef.current.play().catch(e => console.log("Autoplay blocked:", e));
          setIsPlaying(true);
        });
        return () => hls.destroy();
      } else if (videoRef.current.canPlayType('application/vnd.apple.mpegurl')) {
        videoRef.current.src = streamUrl;
      }
    }
  }, [streamUrl]);

  const fetchOverlays = async () => {
    try { const res = await axios.get(API_URL); setOverlays(res.data); } catch (err) { console.error(err); }
  };

  const handleLoadStream = () => { if (!inputUrl) return; setStreamUrl(inputUrl); setIsPlaying(true); };

  const addOverlay = async () => {
    if (!newContent) return;
    const cleanText = newContent.trim();
    const isImage = cleanText.match(/\.(jpeg|jpg|gif|png|webp|svg)/i) != null || cleanText.includes("placehold.co") || cleanText.startsWith("data:image");
    
    const newOverlay = { content: cleanText, type: isImage ? "image" : "text", position: { x: 50, y: 50 }, size: { width: 300, height: 100 }, styleIdx: 0 };

    try { 
      const res = await axios.post(API_URL, newOverlay); 
      if (res.data && res.data.id) {
        setOverlays(prev => [...prev, { ...newOverlay, _id: res.data.id }]);
        setSelectedId(res.data.id); 
      }
      setNewContent(""); 
    } catch (err) { alert("Backend Error"); }
  };

  const updateOverlay = async (id, updates) => {
    setOverlays(prev => prev.map(o => o._id === id ? { ...o, ...updates } : o));
    try { await axios.put(`${API_URL}/${id}`, updates); } catch (err) {}
  };

  const deleteOverlay = async (id) => {
    if (!window.confirm("Delete Widget?")) return;
    try { 
      await axios.delete(`${API_URL}/${id}`); 
      setOverlays(prev => prev.filter(o => o._id !== id)); 
      setSelectedId(null); 
    } catch (err) {}
  };

  const isEmbed = streamUrl.includes("rtsp.me") || streamUrl.includes("youtube.com/embed");

  return (
    <div className="dashboard-container" style={{ display: 'flex', height: '100vh', width: '100vw', background: '#1a1a1a', overflow: 'hidden' }}>
      
      {!isFullscreen && (
        <div className="sidebar" style={{ width: '300px', background: '#111', padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px', borderRight: '1px solid #333', zIndex: 10 }}>
          <div className="brand-title" style={{ color: '#00f0ff', fontSize: '20px', fontWeight: 'bold', marginBottom: '10px' }}>RTSP OVERLAY APP</div>
          
          <div className="control-group">
            <label style={{ color: '#888', fontSize: '12px', display: 'block', marginBottom: '5px' }}>RTSP / STREAM URL</label>
            <input className="cyber-input" style={{ width: '100%', padding: '8px', background: '#222', border: '1px solid #444', color: 'white', borderRadius: '4px' }} placeholder="Paste .m3u8 link..." value={inputUrl} onChange={(e) => setInputUrl(e.target.value)} />
            <button className="cyber-btn" style={{ width: '100%', marginTop: '10px', padding: '10px', background: 'linear-gradient(90deg, #00f0ff, #0044ff)', border: 'none', color: 'white', fontWeight: 'bold', cursor: 'pointer' }} onClick={handleLoadStream}>LOAD STREAM</button>
          </div>
          
          <div className="control-group">
            <label style={{ color: '#888', fontSize: '12px', display: 'block', marginBottom: '5px' }}>ADD OVERLAY</label>
            <input className="cyber-input" style={{ width: '100%', padding: '8px', background: '#222', border: '1px solid #444', color: 'white', borderRadius: '4px' }} placeholder="Text or Image URL..." value={newContent} onChange={(e) => setNewContent(e.target.value)} />
            <button className="cyber-btn" style={{ width: '100%', marginTop: '10px', padding: '10px', background: 'linear-gradient(90deg, #ff00cc, #aa00ff)', border: 'none', color: 'white', fontWeight: 'bold', cursor: 'pointer' }} onClick={addOverlay}>+ ADD WIDGET</button>
          </div>

          <div className="control-group">
             <label style={{ color: '#888', fontSize: '12px', display: 'block', marginBottom: '5px' }}>VIEW MODE</label>
             <button onClick={() => setIsFullscreen(true)} style={{ width: '100%', padding: '12px', background: '#333', color: 'white', border: '1px solid #555', cursor: 'pointer', fontWeight: 'bold' }}>⛶ MAXIMIZE PLAYER</button>
          </div>

          <div style={{ marginTop: 'auto', color: isPlaying ? '#00ff00' : 'gray', fontSize: '12px' }}>● {isPlaying ? "Stream Active" : "Stream Idle"}</div>
        </div>
      )}
      
      <div className="stage" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0d0d0d', position: 'relative' }}>
        <div 
          className="video-wrapper" 
          style={isFullscreen ? { position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'black', zIndex: 9999 } : { position: 'relative', width: '90%', maxWidth: '1200px', aspectRatio: '16/9', background: 'black', boxShadow: '0 0 50px rgba(0,0,0,0.5)', border: '1px solid #333' }}
        >
          {isPlaying && <div className="live-badge" style={{ position: 'absolute', top: '10px', right: '10px', background: 'red', color: 'white', padding: '5px 10px', borderRadius: '4px', fontWeight: 'bold', fontSize: '12px', zIndex: 50 }}>LIVE</div>}
          
          {isFullscreen && (
            <button onClick={() => setIsFullscreen(false)} style={{ position: 'absolute', top: '20px', left: '20px', zIndex: 10000, background: 'rgba(0,0,0,0.7)', color: 'white', border: '1px solid white', padding: '10px 20px', cursor: 'pointer', fontWeight: 'bold' }}>✕ EXIT FULLSCREEN</button>
          )}
          
          {isEmbed ? ( 
            <iframe src={streamUrl} width="100%" height="100%" frameBorder="0" allowFullScreen style={{ pointerEvents: 'auto' }} /> 
          ) : (
            <video ref={videoRef} src={!streamUrl.includes(".m3u8") ? streamUrl : undefined} className="main-video" controls autoPlay controlsList="nofullscreen" style={{ width: '100%', height: '100%', objectFit: 'contain', backgroundColor: 'black' }} onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)} />
          )}

          {overlays.map((overlay) => ( 
             <DraggableItem key={overlay._id} overlay={overlay} isSelected={selectedId === overlay._id} onSelect={() => setSelectedId(overlay._id)} onDeselect={() => setSelectedId(null)} updateOverlay={updateOverlay} deleteOverlay={deleteOverlay} /> 
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;