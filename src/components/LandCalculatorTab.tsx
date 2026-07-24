import React, { useState } from "react";
import {
  Calculator,
  Square,
  Triangle,
  Layers,
  Ruler,
  Save,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { GeometryShape, LandCalculationResult } from "../types";
import {
  calculateRectangleArea,
  calculateTrapezoidArea,
  calculateTriangleAreaHeron,
  calculateIrregularQuadArea,
  formatNumber,
  UNIT_LABELS,
} from "../utils/landCalculator";

interface LandCalculatorTabProps {
  onSaveProperty: (title: string, areaSqFt: number, shape: GeometryShape, notes: string) => void;
  onNavigateToGIS: () => void;
}

export const LandCalculatorTab: React.FC<LandCalculatorTabProps> = ({
  onSaveProperty,
  onNavigateToGIS,
}) => {
  const [shape, setShape] = useState<GeometryShape>("rectangle");

  // Rectangle Inputs
  const [rectLength, setRectLength] = useState<number>(100);
  const [rectWidth, setRectWidth] = useState<number>(50);

  // Trapezoid Inputs
  const [trapBase1, setTrapBase1] = useState<number>(120);
  const [trapBase2, setTrapBase2] = useState<number>(80);
  const [trapHeight, setTrapHeight] = useState<number>(60);

  // Triangle Inputs
  const [triSideA, setTriSideA] = useState<number>(100);
  const [triSideB, setTriSideB] = useState<number>(120);
  const [triSideC, setTriSideC] = useState<number>(150);

  // Irregular Quad Inputs
  const [quadA, setQuadA] = useState<number>(90);
  const [quadB, setQuadB] = useState<number>(110);
  const [quadC, setQuadC] = useState<number>(95);
  const [quadD, setQuadD] = useState<number>(105);
  const [quadDiagonal, setQuadDiagonal] = useState<number>(130);

  // Modal / Toast for Save
  const [title, setTitle] = useState("Sample Plot Calculation");
  const [notes, setNotes] = useState("Calculated using TerraCalc AI Land Geometry Engine.");
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [saveToast, setSaveToast] = useState(false);

  // Compute results dynamically
  let currentResult: LandCalculationResult;
  let validationError = "";

  if (shape === "rectangle") {
    currentResult = calculateRectangleArea(rectLength, rectWidth);
  } else if (shape === "trapezoid") {
    currentResult = calculateTrapezoidArea(trapBase1, trapBase2, trapHeight);
  } else if (shape === "triangle") {
    const triRes = calculateTriangleAreaHeron(triSideA, triSideB, triSideC);
    currentResult = triRes.result;
    if (!triRes.isValid) validationError = triRes.errorMessage;
  } else if (shape === "irregular_quad") {
    const quadRes = calculateIrregularQuadArea(quadA, quadB, quadC, quadD, quadDiagonal);
    currentResult = quadRes.result;
    if (!quadRes.isValid) validationError = quadRes.errorMessage;
  } else {
    currentResult = calculateRectangleArea(100, 50);
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProperty(title, currentResult.sqFt, shape, notes);
    setShowSaveModal(false);
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2500);
  };

  // Quick Preset Handlers
  const loadPreset = (presetType: "1_kanal" | "5_acre" | "10_marla") => {
    setShape("rectangle");
    if (presetType === "1_kanal") {
      // 1 Kanal = 5,445 sq ft -> e.g. 90 ft x 60.5 ft
      setRectLength(90);
      setRectWidth(60.5);
      setTitle("1 Kanal Residential Lot");
    } else if (presetType === "5_acre") {
      // 5 Acres = 217,800 sq ft -> e.g. 660 ft x 330 ft
      setRectLength(660);
      setRectWidth(330);
      setTitle("5 Acre Agricultural Farm Parcel");
    } else if (presetType === "10_marla") {
      // 10 Marla = 2,722.5 sq ft -> e.g. 75 ft x 36.3 ft
      setRectLength(75);
      setRectWidth(36.3);
      setTitle("10 Marla Urban Townhouse Plot");
    }
  };

  return (
    <div className="space-y-6">
      {/* Toast */}
      {saveToast && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white font-bold px-4 py-3 rounded-xl shadow-2xl flex items-center space-x-2 animate-in slide-in-from-bottom-2 border border-slate-800">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>Plot successfully saved to your Portfolio database!</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-blue-600 text-xs font-bold uppercase tracking-wider mb-1">
              <Calculator className="w-4 h-4" />
              <span>Multi-Shape Geometry Engine</span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Interactive Land Area & Boundary Calculator
            </h1>
            <p className="text-xs text-slate-500 mt-1 max-w-2xl">
              Calculate exact land plot dimensions, perimeters, and multi-unit conversions across Rectangles, Trapezoids, Triangles (Heron's Theorem), and Irregular Quadrilaterals.
            </p>
          </div>

          {/* Quick Presets */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] text-slate-500 font-semibold w-full sm:w-auto">Presets:</span>
            <button
              onClick={() => loadPreset("10_marla")}
              className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-xl border border-slate-200 transition"
            >
              10 Marla Plot
            </button>
            <button
              onClick={() => loadPreset("1_kanal")}
              className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-xl border border-slate-200 transition"
            >
              1 Kanal Parcel
            </button>
            <button
              onClick={() => loadPreset("5_acre")}
              className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-xl border border-slate-200 transition"
            >
              5 Acre Farm
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Inputs + Geometry Diagram & Outputs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Shape Selector & Dimensions Form (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Shape Selector */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center space-x-1.5">
              <Layers className="w-4 h-4 text-blue-600" />
              <span>Select Land Boundary Shape</span>
            </h3>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setShape("rectangle")}
                className={`flex items-center space-x-2 p-3 rounded-xl border text-xs font-semibold transition text-left ${
                  shape === "rectangle"
                    ? "bg-blue-50 border-blue-300 text-blue-700 font-bold shadow-2xs"
                    : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Square className="w-4 h-4 shrink-0" />
                <span>Rectangle / Square</span>
              </button>

              <button
                onClick={() => setShape("trapezoid")}
                className={`flex items-center space-x-2 p-3 rounded-xl border text-xs font-semibold transition text-left ${
                  shape === "trapezoid"
                    ? "bg-blue-50 border-blue-300 text-blue-700 font-bold shadow-2xs"
                    : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <div className="w-4 h-4 border border-current transform skew-x-12 shrink-0" />
                <span>Trapezoid</span>
              </button>

              <button
                onClick={() => setShape("triangle")}
                className={`flex items-center space-x-2 p-3 rounded-xl border text-xs font-semibold transition text-left ${
                  shape === "triangle"
                    ? "bg-blue-50 border-blue-300 text-blue-700 font-bold shadow-2xs"
                    : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Triangle className="w-4 h-4 shrink-0" />
                <span>Triangle (Heron's)</span>
              </button>

              <button
                onClick={() => setShape("irregular_quad")}
                className={`flex items-center space-x-2 p-3 rounded-xl border text-xs font-semibold transition text-left ${
                  shape === "irregular_quad"
                    ? "bg-blue-50 border-blue-300 text-blue-700 font-bold shadow-2xs"
                    : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Ruler className="w-4 h-4 shrink-0" />
                <span>4-Sided Irregular</span>
              </button>
            </div>

            {/* Link to GIS Canvas */}
            <div className="mt-4 pt-3 border-t border-slate-100">
              <button
                onClick={onNavigateToGIS}
                className="w-full py-2 bg-slate-50 hover:bg-slate-100 text-blue-600 border border-slate-200 text-xs font-semibold rounded-xl transition flex items-center justify-center space-x-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Have complex coordinates? Try GIS Polygon Mapper</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Dimension Inputs */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4 flex items-center space-x-1.5">
              <Ruler className="w-4 h-4 text-blue-600" />
              <span>Input Dimensions (Feet)</span>
            </h3>

            {validationError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl flex items-center space-x-2 text-xs text-red-700">
                <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                <span>{validationError}</span>
              </div>
            )}

            {/* Rectangle Inputs */}
            {shape === "rectangle" && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Plot Length (A-B)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      min="1"
                      step="any"
                      value={rectLength}
                      onChange={(e) => setRectLength(parseFloat(e.target.value) || 0)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20"
                    />
                    <span className="absolute right-3 top-2.5 text-xs text-slate-400">Feet</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Plot Width (B-C)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      min="1"
                      step="any"
                      value={rectWidth}
                      onChange={(e) => setRectWidth(parseFloat(e.target.value) || 0)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20"
                    />
                    <span className="absolute right-3 top-2.5 text-xs text-slate-400">Feet</span>
                  </div>
                </div>
              </div>
            )}

            {/* Trapezoid Inputs */}
            {shape === "trapezoid" && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Base 1 - Frontage (Base A)
                  </label>
                  <input
                    type="number"
                    min="1"
                    step="any"
                    value={trapBase1}
                    onChange={(e) => setTrapBase1(parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Base 2 - Rear Width (Base B)
                  </label>
                  <input
                    type="number"
                    min="1"
                    step="any"
                    value={trapBase2}
                    onChange={(e) => setTrapBase2(parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Perpendicular Depth / Height
                  </label>
                  <input
                    type="number"
                    min="1"
                    step="any"
                    value={trapHeight}
                    onChange={(e) => setTrapHeight(parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>
            )}

            {/* Triangle Inputs */}
            {shape === "triangle" && (
              <div className="space-y-4">
                <p className="text-[11px] text-slate-500">
                  Calculates exact triangular land parcel using Heron's Theorem (all 3 sides).
                </p>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Side A (Feet)</label>
                  <input
                    type="number"
                    min="1"
                    value={triSideA}
                    onChange={(e) => setTriSideA(parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Side B (Feet)</label>
                  <input
                    type="number"
                    min="1"
                    value={triSideB}
                    onChange={(e) => setTriSideB(parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Side C (Feet)</label>
                  <input
                    type="number"
                    min="1"
                    value={triSideC}
                    onChange={(e) => setTriSideC(parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>
            )}

            {/* Irregular Quad Inputs */}
            {shape === "irregular_quad" && (
              <div className="space-y-3">
                <p className="text-[11px] text-slate-500">
                  Enter 4 perimeter side lengths + 1 diagonal distance connecting opposite corners.
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">Side A</label>
                    <input
                      type="number"
                      value={quadA}
                      onChange={(e) => setQuadA(parseFloat(e.target.value) || 0)}
                      className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">Side B</label>
                    <input
                      type="number"
                      value={quadB}
                      onChange={(e) => setQuadB(parseFloat(e.target.value) || 0)}
                      className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">Side C</label>
                    <input
                      type="number"
                      value={quadC}
                      onChange={(e) => setQuadC(parseFloat(e.target.value) || 0)}
                      className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">Side D</label>
                    <input
                      type="number"
                      value={quadD}
                      onChange={(e) => setQuadD(parseFloat(e.target.value) || 0)}
                      className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-blue-600 mb-1">
                    Diagonal Corner Length (AC)
                  </label>
                  <input
                    type="number"
                    value={quadDiagonal}
                    onChange={(e) => setQuadDiagonal(parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-slate-50 border border-blue-300 rounded-xl text-sm font-bold text-slate-900"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Dynamic Geometry Vector Diagram & Comprehensive Output Grid (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          {/* Visual Vector Geometry Renderer */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Visual Geometry Plot Diagram
              </span>
              <span className="text-xs text-blue-600 font-mono font-bold">
                Perimeter: {formatNumber(currentResult.perimeterFeet, 1)} ft
              </span>
            </div>

            <div className="w-full h-48 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-center relative overflow-hidden p-4">
              {/* Grid Background */}
              <div
                className="absolute inset-0 opacity-15"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, #2563eb 1px, transparent 1px)",
                  backgroundSize: "16px 16px",
                }}
              />

              <svg className="w-full h-full max-w-sm" viewBox="0 0 300 200">
                {shape === "rectangle" && (
                  <g>
                    <rect
                      x="50"
                      y="40"
                      width="200"
                      height="120"
                      fill="rgba(37, 99, 235, 0.12)"
                      stroke="#2563eb"
                      strokeWidth="2"
                      rx="4"
                    />
                    <text x="150" y="32" fill="#475569" fontSize="11" textAnchor="middle" fontWeight="bold">
                      {rectLength} ft (Length)
                    </text>
                    <text
                      x="262"
                      y="105"
                      fill="#475569"
                      fontSize="11"
                      textAnchor="start"
                      fontWeight="bold"
                    >
                      {rectWidth} ft
                    </text>
                  </g>
                )}

                {shape === "trapezoid" && (
                  <g>
                    <polygon
                      points="80,40 220,40 260,160 40,160"
                      fill="rgba(37, 99, 235, 0.12)"
                      stroke="#2563eb"
                      strokeWidth="2"
                    />
                    <text x="150" y="32" fill="#475569" fontSize="11" textAnchor="middle" fontWeight="bold">
                      Base 1: {trapBase1} ft
                    </text>
                    <text x="150" y="178" fill="#475569" fontSize="11" textAnchor="middle" fontWeight="bold">
                      Base 2: {trapBase2} ft
                    </text>
                  </g>
                )}

                {shape === "triangle" && (
                  <g>
                    <polygon
                      points="150,30 260,160 40,160"
                      fill="rgba(37, 99, 235, 0.12)"
                      stroke="#2563eb"
                      strokeWidth="2"
                    />
                    <text x="90" y="90" fill="#475569" fontSize="11" fontWeight="bold">
                      A: {triSideA}ft
                    </text>
                    <text x="200" y="90" fill="#475569" fontSize="11" fontWeight="bold">
                      B: {triSideB}ft
                    </text>
                    <text x="150" y="178" fill="#475569" fontSize="11" textAnchor="middle" fontWeight="bold">
                      C: {triSideC}ft
                    </text>
                  </g>
                )}

                {shape === "irregular_quad" && (
                  <g>
                    <polygon
                      points="60,40 230,50 250,160 50,150"
                      fill="rgba(37, 99, 235, 0.12)"
                      stroke="#2563eb"
                      strokeWidth="2"
                    />
                    <line
                      x1="60"
                      y1="40"
                      x2="250"
                      y2="160"
                      stroke="#d97706"
                      strokeWidth="1.5"
                      strokeDasharray="4"
                    />
                    <text x="150" y="105" fill="#d97706" fontSize="10" textAnchor="middle" fontWeight="bold">
                      Diag: {quadDiagonal}ft
                    </text>
                  </g>
                )}
              </svg>
            </div>
          </div>

          {/* Results Display */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">
                  Calculated Total Area
                </span>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">
                  {formatNumber(currentResult.sqFt, 1)}{" "}
                  <span className="text-sm font-semibold text-slate-500">sq ft</span>
                </h2>
              </div>

              <button
                onClick={() => setShowSaveModal(true)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md shadow-blue-500/20 transition flex items-center space-x-1.5"
              >
                <Save className="w-4 h-4" />
                <span>Save to Portfolio</span>
              </button>
            </div>

            {/* Comprehensive Unit Breakdown Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-slate-100">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-500 font-semibold block">Acres</span>
                <span className="text-base font-bold text-blue-600 font-mono">
                  {formatNumber(currentResult.acres, 4)}
                </span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-500 font-semibold block">Square Meters</span>
                <span className="text-base font-bold text-slate-900 font-mono">
                  {formatNumber(currentResult.sqMeters, 2)}
                </span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-500 font-semibold block">Kanal</span>
                <span className="text-base font-bold text-slate-900 font-mono">
                  {formatNumber(currentResult.kanals, 3)}
                </span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-500 font-semibold block">Marla</span>
                <span className="text-base font-bold text-slate-900 font-mono">
                  {formatNumber(currentResult.marlas, 2)}
                </span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-500 font-semibold block">Hectares</span>
                <span className="text-base font-bold text-slate-900 font-mono">
                  {formatNumber(currentResult.hectares, 4)}
                </span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-500 font-semibold block">Square Yards</span>
                <span className="text-base font-bold text-slate-900 font-mono">
                  {formatNumber(currentResult.sqYards, 1)}
                </span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-500 font-semibold block">Square Rods</span>
                <span className="text-base font-bold text-slate-900 font-mono">
                  {formatNumber(currentResult.sqRods, 2)}
                </span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-500 font-semibold block">Total Perimeter</span>
                <span className="text-base font-bold text-amber-600 font-mono">
                  {formatNumber(currentResult.perimeterFeet, 1)} ft
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Save Modal */}
      {showSaveModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-6 shadow-2xl text-slate-900">
            <h3 className="text-lg font-bold mb-1">Save Land Plot to Portfolio</h3>
            <p className="text-xs text-slate-500 mb-4">
              Store this calculation in your database for zoning, mortgage ROI, and AI valuation analysis.
            </p>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Property Name / Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Notes / Remarks</label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                />
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                <span className="text-slate-500 font-medium">Recorded Area: </span>
                <span className="font-bold text-blue-600">
                  {formatNumber(currentResult.sqFt, 0)} sq ft ({formatNumber(currentResult.acres, 3)} Acres)
                </span>
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSaveModal(false)}
                  className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition"
                >
                  Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
