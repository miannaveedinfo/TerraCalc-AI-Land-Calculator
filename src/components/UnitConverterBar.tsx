import React, { useState } from "react";
import { ArrowRightLeft, Copy, Check, X, Calculator } from "lucide-react";
import { AreaUnit } from "../types";
import { convertSqFtToAllResult, convertValueToSqFt, UNIT_LABELS, formatNumber } from "../utils/landCalculator";

interface UnitConverterBarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UnitConverterBar: React.FC<UnitConverterBarProps> = ({ isOpen, onClose }) => {
  const [inputValue, setInputValue] = useState<number>(1);
  const [inputUnit, setInputUnit] = useState<AreaUnit>("acre");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const sqFt = convertValueToSqFt(inputValue || 0, inputUnit);
  const results = convertSqFtToAllResult(sqFt);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  };

  const unitsList: { key: AreaUnit; label: string; val: number }[] = [
    { key: "sq_ft", label: "Square Feet (ft²)", val: results.sqFt },
    { key: "sq_m", label: "Square Meters (m²)", val: results.sqMeters },
    { key: "acre", label: "Acres", val: results.acres },
    { key: "hectare", label: "Hectares (ha)", val: results.hectares },
    { key: "marla", label: "Marla (Pak/Ind)", val: results.marlas },
    { key: "kanal", label: "Kanal", val: results.kanals },
    { key: "sq_yd", label: "Square Yards (yd²)", val: results.sqYards },
    { key: "sq_rod", label: "Square Rods", val: results.sqRods },
  ];

  return (
    <div className="fixed inset-x-0 top-16 z-30 bg-white/95 border-b border-slate-200 shadow-xl p-4 text-slate-900 backdrop-blur-md animate-in slide-in-from-top-2">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100">
          <div className="flex items-center space-x-2">
            <ArrowRightLeft className="w-5 h-5 text-blue-600" />
            <h3 className="text-sm font-bold text-slate-900">Instant Land Unit Matrix Converter</h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1 rounded-lg hover:bg-slate-100 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Inputs */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mb-4">
          <div className="w-full sm:w-1/3">
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">Enter Area Value</label>
            <input
              type="number"
              min="0"
              step="any"
              value={inputValue}
              onChange={(e) => setInputValue(parseFloat(e.target.value) || 0)}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-blue-600 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
          <div className="w-full sm:w-1/3">
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">Select Source Unit</label>
            <select
              value={inputUnit}
              onChange={(e) => setInputUnit(e.target.value as AreaUnit)}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            >
              {(Object.keys(UNIT_LABELS) as AreaUnit[]).map((u) => (
                <option key={u} value={u}>
                  {UNIT_LABELS[u]}
                </option>
              ))}
            </select>
          </div>
          <div className="w-full sm:w-1/3 flex items-end">
            <div className="w-full bg-slate-100 p-2 rounded-xl border border-slate-200 text-xs">
              <span className="text-slate-500 font-medium">Standard Constant: </span>
              <span className="font-bold text-slate-800">
                1 Acre = 43,560 sq ft = 8 Kanal = 160 Marla
              </span>
            </div>
          </div>
        </div>

        {/* Converted Grid Matrix */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
          {unitsList.map((item) => {
            const formatted = formatNumber(item.val, 4);
            const isSelected = item.key === inputUnit;
            return (
              <div
                key={item.key}
                className={`p-2.5 rounded-xl border transition relative group ${
                  isSelected
                    ? "bg-blue-50 border-blue-200 text-blue-700 font-semibold"
                    : "bg-slate-50/80 border-slate-200 text-slate-800 hover:border-slate-300"
                }`}
              >
                <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1">
                  <span className="truncate font-semibold">{item.label}</span>
                  <button
                    onClick={() => handleCopy(formatted, item.key)}
                    className="opacity-0 group-hover:opacity-100 transition p-1 hover:text-blue-600"
                    title="Copy value"
                  >
                    {copiedKey === item.key ? (
                      <Check className="w-3 h-3 text-blue-600" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                </div>
                <div className="text-xs font-bold font-mono truncate">{formatted}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
