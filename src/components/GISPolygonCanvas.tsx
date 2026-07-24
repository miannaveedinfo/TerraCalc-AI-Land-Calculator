import React, { useState, useRef, useEffect } from "react";
import {
  MapPin,
  RotateCcw,
  Trash2,
  Download,
  Grid,
  Layers,
  Sparkles,
  Info,
  CheckCircle2,
} from "lucide-react";
import { Point2D } from "../types";
import { calculatePolygonShoelace, formatNumber } from "../utils/landCalculator";

interface GISPolygonCanvasProps {
  onSavePolygonArea: (sqFt: number, title: string) => void;
}

export const GISPolygonCanvas: React.FC<GISPolygonCanvasProps> = ({
  onSavePolygonArea,
}) => {
  const [points, setPoints] = useState<Point2D[]>([
    { x: 120, y: 80 },
    { x: 380, y: 70 },
    { x: 420, y: 260 },
    { x: 100, y: 280 },
  ]);
  const [activePointIndex, setActivePointIndex] = useState<number | null>(null);
  const [scaleFtPerPixel, setScaleFtPerPixel] = useState<number>(1.5); // 1.5 feet per pixel
  const [showSatelliteBackdrop, setShowSatelliteBackdrop] = useState<boolean>(true);
  const [snapToGrid, setSnapToGrid] = useState<boolean>(true);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Compute shoelace polygon
  const shoelaceRes = calculatePolygonShoelace(points, scaleFtPerPixel);

  // Draw on Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    if (snapToGrid) {
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.lineWidth = 1;
      const gridSize = 20;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }
    }

    if (points.length === 0) return;

    // Draw Polygon Fill & Stroke
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i].x, points[i].y);
    }
    if (points.length >= 3) {
      ctx.closePath();
      ctx.fillStyle = "rgba(37, 99, 235, 0.12)";
      ctx.fill();
    }
    ctx.strokeStyle = "#2563eb";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Draw Edges & Distance Labels
    for (let i = 0; i < points.length; i++) {
      const p1 = points[i];
      const p2 = points[(i + 1) % points.length];
      if (points.length < 2 && i === 0) break;

      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const distFt = Math.hypot(dx, dy) * scaleFtPerPixel;

      // Label at midpoint
      const midX = (p1.x + p2.x) / 2;
      const midY = (p1.y + p2.y) / 2;

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(midX - 24, midY - 10, 48, 18);
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 1;
      ctx.strokeRect(midX - 24, midY - 10, 48, 18);

      ctx.fillStyle = "#2563eb";
      ctx.font = "bold 10px monospace";
      ctx.textAlign = "center";
      ctx.fillText(`${Math.round(distFt)}'`, midX, midY + 3);
    }

    // Draw Vertices (Dots)
    points.forEach((p, idx) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, idx === activePointIndex ? 8 : 6, 0, Math.PI * 2);
      ctx.fillStyle = idx === activePointIndex ? "#d97706" : "#2563eb";
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Vertex label
      ctx.fillStyle = "#1e293b";
      ctx.font = "bold 11px sans-serif";
      ctx.fillText(`P${idx + 1}`, p.x + 10, p.y - 10);
    });
  }, [points, activePointIndex, scaleFtPerPixel, snapToGrid]);

  // Handle Canvas Click to add or drag point
  const handleCanvasMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    let x = e.clientX - rect.left;
    let y = e.clientY - rect.top;

    if (snapToGrid) {
      x = Math.round(x / 20) * 20;
      y = Math.round(y / 20) * 20;
    }

    // Check if clicked existing point
    const clickedIdx = points.findIndex(
      (p) => Math.hypot(p.x - x, p.y - y) < 14
    );

    if (clickedIdx !== -1) {
      setActivePointIndex(clickedIdx);
    } else {
      // Add new point
      setPoints([...points, { x, y }]);
      setActivePointIndex(points.length);
    }
  };

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (activePointIndex === null) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    let x = e.clientX - rect.left;
    let y = e.clientY - rect.top;

    if (snapToGrid) {
      x = Math.round(x / 20) * 20;
      y = Math.round(y / 20) * 20;
    }

    const updated = [...points];
    updated[activePointIndex] = { x, y };
    setPoints(updated);
  };

  const handleCanvasMouseUp = () => {
    setActivePointIndex(null);
  };

  // Presets
  const loadPresetShape = (preset: "suburban" | "corner_comm" | "rural_river") => {
    if (preset === "suburban") {
      setPoints([
        { x: 100, y: 80 },
        { x: 400, y: 80 },
        { x: 400, y: 260 },
        { x: 100, y: 260 },
      ]);
    } else if (preset === "corner_comm") {
      setPoints([
        { x: 80, y: 60 },
        { x: 380, y: 60 },
        { x: 420, y: 160 },
        { x: 340, y: 280 },
        { x: 80, y: 280 },
      ]);
    } else if (preset === "rural_river") {
      setPoints([
        { x: 60, y: 60 },
        { x: 280, y: 80 },
        { x: 440, y: 140 },
        { x: 380, y: 300 },
        { x: 180, y: 280 },
        { x: 60, y: 180 },
      ]);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-blue-600 text-xs font-bold uppercase tracking-wider mb-1">
              <MapPin className="w-4 h-4" />
              <span>Vector Boundary GIS Engine</span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Interactive GIS Land Boundary & Polygon Mapper
            </h1>
            <p className="text-xs text-slate-500 mt-1 max-w-2xl">
              Click directly on the spatial canvas below to drop custom boundary vertices, drag corner points, adjust scale factors, and compute real-time acreage and perimeters.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => onSavePolygonArea(shoelaceRes.sqFt, "GIS Custom Plot")}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md shadow-blue-500/20 transition flex items-center space-x-1.5"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Use Area in Valuation</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls Toolbar (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center space-x-1.5">
              <Layers className="w-4 h-4 text-blue-600" />
              <span>Canvas Controls & Settings</span>
            </h3>

            {/* Presets */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">Preset Plot Shapes</label>
              <div className="grid grid-cols-1 gap-1.5">
                <button
                  onClick={() => loadPresetShape("suburban")}
                  className="px-3 py-2 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-medium rounded-xl border border-slate-200 text-left transition"
                >
                  Standard Suburban Lot (4 Vertices)
                </button>
                <button
                  onClick={() => loadPresetShape("corner_comm")}
                  className="px-3 py-2 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-medium rounded-xl border border-slate-200 text-left transition"
                >
                  Corner Commercial Plot (5 Vertices)
                </button>
                <button
                  onClick={() => loadPresetShape("rural_river")}
                  className="px-3 py-2 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-medium rounded-xl border border-slate-200 text-left transition"
                >
                  Irregular Rural Parcel (6 Vertices)
                </button>
              </div>
            </div>

            {/* Scale Adjuster */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-semibold text-slate-700">Map Scale Factor</label>
                <span className="text-xs font-mono font-bold text-blue-600">
                  {scaleFtPerPixel} ft / px
                </span>
              </div>
              <input
                type="range"
                min="0.5"
                max="5.0"
                step="0.1"
                value={scaleFtPerPixel}
                onChange={(e) => setScaleFtPerPixel(parseFloat(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>

            {/* Toggles */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <span className="text-xs font-medium text-slate-700">Snap to 20px Grid</span>
              <button
                onClick={() => setSnapToGrid(!snapToGrid)}
                className={`w-10 h-5 rounded-full transition p-0.5 ${
                  snapToGrid ? "bg-blue-600" : "bg-slate-200"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition transform shadow-xs ${
                    snapToGrid ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setPoints(points.slice(0, -1))}
                disabled={points.length === 0}
                className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl border border-slate-200 transition flex items-center justify-center space-x-1 disabled:opacity-50"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Undo Point</span>
              </button>
              <button
                onClick={() => setPoints([])}
                className="flex-1 py-2 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-semibold rounded-xl border border-red-200 transition flex items-center justify-center space-x-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All</span>
              </button>
            </div>
          </div>

          {/* Realtime Stats Summary */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Shoelace Algorithm Result
            </span>
            <div className="text-3xl font-black text-slate-900">
              {formatNumber(shoelaceRes.sqFt, 1)}{" "}
              <span className="text-xs font-semibold text-slate-500">sq ft</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-100">
              <div className="p-2 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-slate-500 text-[10px] block font-semibold">Acres</span>
                <span className="font-bold text-blue-600 font-mono">
                  {formatNumber(shoelaceRes.result.acres, 4)}
                </span>
              </div>
              <div className="p-2 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-slate-500 text-[10px] block font-semibold">Perimeter</span>
                <span className="font-bold text-amber-600 font-mono">
                  {formatNumber(shoelaceRes.perimeterFeet, 1)} ft
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Canvas Viewport (8 cols) */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2 text-xs text-slate-700 font-semibold">
              <Grid className="w-4 h-4 text-blue-600" />
              <span>Canvas Plotter (Click to Add Vertices | Drag Points to Reshape)</span>
            </div>
            <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200">
              {points.length} Vertices Active
            </span>
          </div>

          <div className="relative w-full h-[380px] bg-slate-50 rounded-xl border border-slate-200 overflow-hidden cursor-crosshair">
            <canvas
              ref={canvasRef}
              width={520}
              height={380}
              onMouseDown={handleCanvasMouseDown}
              onMouseMove={handleCanvasMouseMove}
              onMouseUp={handleCanvasMouseUp}
              className="w-full h-full"
            />
          </div>

          <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
            <div className="flex items-center space-x-1">
              <Info className="w-3.5 h-3.5 text-blue-600" />
              <span>Tip: Shoelace Formula computes area for any non-self-intersecting polygon.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
