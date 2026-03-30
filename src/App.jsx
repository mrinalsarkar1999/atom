import React, { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import Volume from "./components/Volume";

export default function App() {
  const [volume, setVolume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);

    fetch("http://127.0.0.1:8000/api/volume")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch volume");
        return res.json();
      })
      .then((data) => {
        console.log("✅ Volume data:", data); // DEBUG
        setVolume(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("❌ Fetch error:", err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "#000",
      }}
    >
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        {/* Lighting */}
        <ambientLight intensity={1.5} />
        <pointLight position={[10, 10, 10]} intensity={2} />

        {/* Loading / Error UI inside canvas */}
        {loading && (
          <Html center>
            <div style={{ color: "white", fontFamily: "monospace" }}>
              Loading volume...
            </div>
          </Html>
        )}

        {error && (
          <Html center>
            <div style={{ color: "red", fontFamily: "monospace" }}>
              Error: {error}
            </div>
          </Html>
        )}

        {/* Volume Renderer */}
        {volume && !loading && <Volume data={volume.data} size={volume.size} />}

        {/* Controls */}
        <OrbitControls enableDamping autoRotate autoRotateSpeed={0.5} />
      </Canvas>

      {/* Debug UI Overlay */}
      <div
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          color: "#00ffff",
          fontFamily: "monospace",
          background: "rgba(0,0,0,0.6)",
          padding: "10px",
          borderRadius: "6px",
        }}
      >
        <div>Volumetric Atom Renderer</div>
        <div>Status: {loading ? "Loading..." : "Ready"}</div>
        {volume && <div>Grid Size: {volume.size}³</div>}
      </div>
    </div>
  );
}
