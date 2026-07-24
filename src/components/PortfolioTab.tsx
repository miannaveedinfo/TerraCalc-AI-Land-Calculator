import React, { useState } from "react";
import {
  Bookmark,
  Search,
  Download,
  Trash2,
  FileSpreadsheet,
  ArrowRightLeft,
  Sparkles,
  Layers,
  MapPin,
  Calendar,
} from "lucide-react";
import { SavedPropertyItem } from "../types";
import { formatCurrency, formatNumber } from "../utils/landCalculator";

interface PortfolioTabProps {
  properties: SavedPropertyItem[];
  onDeleteProperty: (id: string) => void;
}

export const PortfolioTab: React.FC<PortfolioTabProps> = ({
  properties,
  onDeleteProperty,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedForCompare, setSelectedForCompare] = useState<string[]>([]);
  const [showCompareModal, setShowCompareModal] = useState(false);

  const filteredProperties = properties.filter(
    (p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleCompare = (id: string) => {
    if (selectedForCompare.includes(id)) {
      setSelectedForCompare(selectedForCompare.filter((item) => item !== id));
    } else {
      if (selectedForCompare.length >= 3) {
        alert("You can compare a maximum of 3 properties side-by-side.");
        return;
      }
      setSelectedForCompare([...selectedForCompare, id]);
    }
  };

  const exportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(properties, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `terracalc_portfolio_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const exportCSV = () => {
    const headers = ["Title", "Address", "City", "Area Sq Ft", "Area Acres", "Date Created"];
    const rows = properties.map((p) => [
      `"${p.title}"`,
      `"${p.address}"`,
      `"${p.city}"`,
      p.landAreaSqFt,
      p.landAreaAcres,
      `"${p.dateCreated}"`,
    ]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", encodeURI(csvContent));
    downloadAnchor.setAttribute("download", `terracalc_portfolio_${Date.now()}.csv`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const comparedItems = properties.filter((p) => selectedForCompare.includes(p.id));

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-blue-600 text-xs font-bold uppercase tracking-wider mb-1">
              <Bookmark className="w-4 h-4" />
              <span>Saved Properties & Calculations Database</span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Land Portfolio Manager & Comparative Analysis
            </h1>
            <p className="text-xs text-slate-500 mt-1 max-w-2xl">
              Access your saved land plot evaluations, export CSV/JSON reports, and compare up to 3 land properties side-by-side.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={exportCSV}
              className="px-3 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold rounded-xl border border-slate-200 transition flex items-center space-x-1.5"
            >
              <FileSpreadsheet className="w-4 h-4 text-blue-600" />
              <span>Export CSV</span>
            </button>
            <button
              onClick={exportJSON}
              className="px-3 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold rounded-xl border border-slate-200 transition flex items-center space-x-1.5"
            >
              <Download className="w-4 h-4 text-blue-600" />
              <span>Export JSON</span>
            </button>
            {selectedForCompare.length >= 2 && (
              <button
                onClick={() => setShowCompareModal(true)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition flex items-center space-x-1.5"
              >
                <ArrowRightLeft className="w-4 h-4" />
                <span>Compare ({selectedForCompare.length})</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search saved properties by title, address, or city..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 shadow-sm"
        />
      </div>

      {/* Property Cards Grid */}
      {filteredProperties.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-sm">
          <Bookmark className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-900 mb-1">No Saved Properties Found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Use the Land Calculator or AI Valuation tool to analyze land plots and click "Save to Portfolio".
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProperties.map((item) => {
            const isCompared = selectedForCompare.includes(item.id);
            return (
              <div
                key={item.id}
                className={`bg-white border rounded-2xl p-5 shadow-sm transition flex flex-col justify-between ${
                  isCompared ? "border-blue-500 ring-1 ring-blue-500" : "border-slate-200"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between mb-2">
                    <span className="px-2 py-0.5 text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200 rounded-full">
                      {item.shapeType.toUpperCase()}
                    </span>
                    <button
                      onClick={() => onDeleteProperty(item.id)}
                      className="text-slate-400 hover:text-red-500 p-1 rounded transition"
                      title="Delete Property"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 mb-1">{item.title}</h3>
                  <p className="text-xs text-slate-500 flex items-center space-x-1 mb-3">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{item.address || "Austin, TX"}</span>
                  </p>

                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 mb-3 space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-500">Total Area:</span>
                      <span className="font-bold text-blue-600 font-mono">
                        {formatNumber(item.landAreaSqFt, 0)} sq ft
                      </span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-500">Acres:</span>
                      <span className="font-bold text-slate-800 font-mono">
                        {formatNumber(item.landAreaAcres, 3)} Acres
                      </span>
                    </div>
                  </div>

                  {item.notes && (
                    <p className="text-[11px] text-slate-500 line-clamp-2 italic mb-3">
                      "{item.notes}"
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                  <span className="flex items-center space-x-1">
                    <Calendar className="w-3 h-3 text-slate-400" />
                    <span>{item.dateCreated}</span>
                  </span>

                  <button
                    onClick={() => toggleCompare(item.id)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
                      isCompared
                        ? "bg-blue-600 text-white"
                        : "bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200"
                    }`}
                  >
                    {isCompared ? "Selected" : "Compare"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Side-by-Side Comparison Modal */}
      {showCompareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="w-full max-w-4xl bg-white border border-slate-200 rounded-2xl p-6 shadow-2xl text-slate-900">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
              <h3 className="text-lg font-bold flex items-center space-x-2">
                <ArrowRightLeft className="w-5 h-5 text-blue-600" />
                <span>Side-by-Side Property Comparison Matrix</span>
              </h3>
              <button
                onClick={() => setShowCompareModal(false)}
                className="text-slate-400 hover:text-slate-700 font-semibold text-xs"
              >
                Close
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {comparedItems.map((item) => (
                <div key={item.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                  <h4 className="font-bold text-blue-600 text-sm">{item.title}</h4>
                  <div className="text-xs space-y-2 text-slate-700">
                    <div>
                      <span className="text-slate-500 block text-[10px]">Location:</span>
                      {item.address}, {item.city}
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[10px]">Land Area:</span>
                      <span className="font-bold font-mono text-slate-900">
                        {formatNumber(item.landAreaSqFt, 0)} sq ft ({formatNumber(item.landAreaAcres, 2)} Acres)
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[10px]">Boundary Geometry:</span>
                      {item.shapeType}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
