// App.jsx
import React, { useState } from "react";
import { useKrpano, useKrpanoScene, useKrpanoEvent } from "./hooks";
import KrpanoViewer from "./components/KrpanoViewer";

const SCENES = [
  { id: "scene_livingroom", label: "Phòng khách" },
  { id: "scene_bedroom", label: "Phòng ngủ" },
  { id: "scene_kitchen", label: "Bếp" },
];

function App() {
  const { krpano, setKrpano, call, get } = useKrpano();
  const { loadScene, getCurrentScene } = useKrpanoScene({ call, get });
  const [currentScene, setCurrentScene] = useState(null);

  // Khi tour load xong
  useKrpanoEvent(krpano, "onxmlcomplete", () => {
    const scene = getCurrentScene();
    setCurrentScene(scene);
  });

  // Khi chuyển scene
  useKrpanoEvent(krpano, "onnewscene", () => {
    const scene = getCurrentScene();
    setCurrentScene(scene);
  });

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* Sidebar menu */}
      <div
        style={{
          width: "200px",
          background: "#f0f0f0",
          padding: "10px",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        {SCENES.map((scene) => (
          <button
            key={scene.id}
            onClick={() => loadScene(scene.id)}
            style={{
              padding: "8px",
              background: currentScene === scene.id ? "#007bff" : "#fff",
              color: currentScene === scene.id ? "#fff" : "#000",
              border: "1px solid #ccc",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            {scene.label}
          </button>
        ))}
      </div>

      {/* Krpano Viewer */}
      <div style={{ flex: 1 }}>
        <KrpanoViewer onReady={setKrpano} />
      </div>
    </div>
  );
}

export default App;
