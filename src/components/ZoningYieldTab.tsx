import React, { useState } from "react";
import {
  Building2,
  Ruler,
  Layers,
  Sparkles,
  CheckCircle2,
  Car,
  Trees,
  Maximize2,
} from "lucide-react";
import { ZoningClass, ZoningInputs } from "../types";
import { calculateZoningYield, formatNumber } from "../utils/landCalculator";

interface ZoningYieldTabProps {
  initialAreaSqFt?: number;
}

export const ZoningYieldTab: React.FC<ZoningYieldTabProps> = ({ initialAreaSqFt = 10000 }) => {
  const [plotLength, setPlotLength] = useState<number>(100);
  const [plotWidth, setPlotWidth] = useState<number>(100);
  const [zoningClass, setZoningClass] = useState<ZoningClass>("R2_MultiFamilyRes");
  const [frontSetback, setFrontSetback] = useState<number>(15);
  const [backSetback, setBackSetback] = useState<number>(10);
  const [sideSetback1, setSideSetback1] = useState<number>(8);
  const [sideSetback2, setSideSetback2] = useState<number>(8);
  const [farLimit, setFarLimit] = useState<number>(2.5);
  const [maxHeight, setMaxHeight] = useState<number>(50);
  const [targetFloorHeight, setTargetFloorHeight] = useState<number>(10);

  const totalArea = plotLength * plotWidth;

  const zoningInputs: ZoningInputs = {
    plotLengthFt: plotLength,
    plotWidthFt: plotWidth,
    totalAreaSqFt: totalArea,
    zoningClass,
    frontSetbackFt: frontSetback,
    backSetbackFt: backSetback,
    sideSetback1Ft: sideSetback1,
    sideSetback2Ft: sideSetback2,
    farLimit,
    maxHeightFt: maxHeight,
    targetFloorHeightFt: targetFloorHeight,
  };

  const yieldRes = calculateZoningYield(zoningInputs);

  // Preset Zoning Rules
  const handleSelectZoningPreset = (presetClass: ZoningClass) => {
    setZoningClass(presetClass);
    if (presetClass === "R1_LowDensityRes") {
      setFrontSetback(20);
      setBackSetback(15);
      setSideSetback1(10);
      setSideSetback2(10);
      setFarLimit(1.2);
      setMaxHeight(35);
    } else if (presetClass === "R2_MultiFamilyRes") {
      setFrontSetback(15);
      setBackSetback(10);
      setSideSetback1(8);
      setSideSetback2(8);
      setFarLimit(2.5);
      setMaxHeight(50);
    } else if (presetClass === "C2_HighDensityComm") {
      setFrontSetback(5);
      setBackSetback(5);
      setSideSetback1(5);
      setSideSetback2(5);
      setFarLimit(4.5);
      setMaxHeight(90);
    } else if (presetClass === "MX_MixedUse") {
      setFrontSetback(10);
      setBackSetback(10);
      setSideSetback1(5);
      setSideSetback2(5);
      setFarLimit(3.2);
      setMaxHeight(65);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-blue-600 text-xs font-bold uppercase tracking-wider mb-1">
              <Building2 className="w-4 h-4" />
              <span>Urban Planning & Building Footprint Engine</span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Zoning, Setback & Floor Area Ratio (FAR) Yield Estimator
            </h1>
            <p className="text-xs text-slate-500 mt-1 max-w-2xl">
              Determine buildable footprint dimensions, max allowable floor counts, Gross Floor Area (GFA), open space ratios, and required parking capacities based on zoning setback rules.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Form Controls (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Preset Buttons */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              Zoning District Presets
            </h3>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleSelectZoningPreset("R1_LowDensityRes")}
                className={`p-2.5 rounded-xl border text-left text-xs font-semibold transition ${
                  zoningClass === "R1_LowDensityRes"
                    ? "bg-blue-50 border-blue-300 text-blue-700 font-bold"
                    : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                R-1 Single Family
              </button>
              <button
                onClick={() => handleSelectZoningPreset("R2_MultiFamilyRes")}
                className={`p-2.5 rounded-xl border text-left text-xs font-semibold transition ${
                  zoningClass === "R2_MultiFamilyRes"
                    ? "bg-blue-50 border-blue-300 text-blue-700 font-bold"
                    : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                R-2 Multi-Family
              </button>
              <button
                onClick={() => handleSelectZoningPreset("C2_HighDensityComm")}
                className={`p-2.5 rounded-xl border text-left text-xs font-semibold transition ${
                  zoningClass === "C2_HighDensityComm"
                    ? "bg-blue-50 border-blue-300 text-blue-700 font-bold"
                    : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                C-2 Commercial
              </button>
              <button
                onClick={() => handleSelectZoningPreset("MX_MixedUse")}
                className={`p-2.5 rounded-xl border text-left text-xs font-semibold transition ${
                  zoningClass === "MX_MixedUse"
                    ? "bg-blue-50 border-blue-300 text-blue-700 font-bold"
                    : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                MX Mixed-Use
              </button>
            </div>
          </div>

          {/* Plot & Setback Form */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center space-x-1.5">
              <Ruler className="w-4 h-4 text-blue-600" />
              <span>Plot & Setback Inputs (Feet)</span>
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Plot Length</label>
                <input
                  type="number"
                  value={plotLength}
                  onChange={(e) => setPlotLength(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Plot Width</label>
                <input
                  type="number"
                  value={plotWidth}
                  onChange={(e) => setPlotWidth(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                />
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Front Setback</label>
                <input
                  type="number"
                  value={frontSetback}
                  onChange={(e) => setFrontSetback(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Rear Setback</label>
                <input
                  type="number"
                  value={backSetback}
                  onChange={(e) => setBackSetback(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Side 1 Setback</label>
                <input
                  type="number"
                  value={sideSetback1}
                  onChange={(e) => setSideSetback1(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Side 2 Setback</label>
                <input
                  type="number"
                  value={sideSetback2}
                  onChange={(e) => setSideSetback2(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                />
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-blue-600 mb-1">FAR Multiplier</label>
                <input
                  type="number"
                  step="0.1"
                  value={farLimit}
                  onChange={(e) => setFarLimit(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-blue-300 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Max Height (Ft)</label>
                <input
                  type="number"
                  value={maxHeight}
                  onChange={(e) => setMaxHeight(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Building Extrusion Diagram & Yield Report (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          {/* Visual Building Floor Stack Diagram */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-3">
              3D Extruded Building Envelope & Setbacks Visualizer
            </span>

            <div className="w-full h-56 bg-slate-50 rounded-xl border border-slate-200 p-4 flex items-center justify-center relative overflow-hidden">
              {/* Plot Boundary Line */}
              <div className="w-64 h-44 border-2 border-dashed border-slate-400 rounded-lg relative flex items-center justify-center">
                <span className="absolute top-1 left-2 text-[10px] text-slate-500 font-mono font-semibold">
                  Plot: {plotLength}' x {plotWidth}' ({formatNumber(totalArea, 0)} sq ft)
                </span>

                {/* Buildable Extruded Footprint Box */}
                <div className="bg-blue-50 border-2 border-blue-500 rounded p-2 text-center shadow-md transform -rotate-1 hover:rotate-0 transition duration-300">
                  <div className="flex flex-col items-center justify-center">
                    <Building2 className="w-8 h-8 text-blue-600 mb-1" />
                    <span className="text-xs font-extrabold text-slate-900">
                      Buildable Footprint
                    </span>
                    <span className="text-[11px] text-blue-700 font-mono font-bold">
                      {yieldRes.buildableLengthFt}' x {yieldRes.buildableWidthFt}' (
                      {formatNumber(yieldRes.buildableFootprintSqFt, 0)} sq ft)
                    </span>
                    <span className="text-[10px] text-amber-700 font-bold mt-1">
                      {yieldRes.recommendedFloors} Recommended Floors Stacked
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Yield Breakdown Grid */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">
                  Total Achievable Gross Floor Area (GFA)
                </span>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">
                  {formatNumber(yieldRes.totalAchievableGFASqFt, 0)}{" "}
                  <span className="text-sm font-semibold text-slate-500">sq ft</span>
                </h2>
              </div>

              <div className="text-right">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                  Allowable FAR Cap
                </span>
                <span className="text-xl font-bold text-blue-600 font-mono">
                  {formatNumber(yieldRes.maxAllowableGFASqFt, 0)} sq ft
                </span>
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-slate-100">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-500 font-semibold block">Coverage Ratio</span>
                <span className="text-lg font-bold text-slate-900 font-mono">
                  {formatNumber(yieldRes.coveragePercentage, 1)}%
                </span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-500 font-semibold block">Open Green Space</span>
                <span className="text-lg font-bold text-emerald-600 font-mono">
                  {formatNumber(yieldRes.openSpacePercentage, 1)}%
                </span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-500 font-semibold block">Max Allowed Height</span>
                <span className="text-lg font-bold text-slate-900 font-mono">
                  {maxHeight} ft
                </span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-500 font-semibold block">Required Parking</span>
                <span className="text-lg font-bold text-amber-600 font-mono">
                  {yieldRes.estimatedParkingSpots} Bays
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
