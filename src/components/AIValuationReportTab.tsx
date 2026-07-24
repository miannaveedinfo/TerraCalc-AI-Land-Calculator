import React, { useState } from "react";
import {
  Sparkles,
  Building2,
  TrendingUp,
  AlertTriangle,
  FileText,
  CheckCircle2,
  Printer,
  Bookmark,
  RefreshCw,
  Search,
  DollarSign,
  Award,
} from "lucide-react";
import { AIValuationReport, AreaUnit, ZoningClass } from "../types";
import { formatCurrency, formatNumber } from "../utils/landCalculator";

interface AIValuationReportTabProps {
  initialSqFt?: number;
  onSaveReportToPortfolio: (report: AIValuationReport, title: string) => void;
}

export const AIValuationReportTab: React.FC<AIValuationReportTabProps> = ({
  initialSqFt = 10890, // 0.25 acres
  onSaveReportToPortfolio,
}) => {
  const [address, setAddress] = useState("1428 West Palm Boulevard");
  const [city, setCity] = useState("Austin, TX");
  const [landSize, setLandSize] = useState<number>(initialSqFt);
  const [unit, setUnit] = useState<AreaUnit>("sq_ft");
  const [shape, setShape] = useState("Regular Corner Quadrilateral");
  const [currentZoning, setCurrentZoning] = useState<ZoningClass>("R2_MultiFamilyRes");
  const [proposedUse, setProposedUse] = useState("Multi-family Townhomes or Luxury Condos");
  const [budget, setBudget] = useState("$1,200,000");
  const [topography, setTopography] = useState("Flat Grade, Excellent Drainage");
  const [roadAccess, setRoadAccess] = useState("40 ft Two-Lane Asphalt Frontage");
  const [notes, setNotes] = useState("Near public transit corridor and retail center.");

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [report, setReport] = useState<AIValuationReport | null>({
    estimatedValuationLow: 420000,
    estimatedValuationHigh: 480000,
    currencySymbol: "$",
    pricePerUnitText: "$41.32 / sq ft",
    feasibilityScore: 88,
    marketOutlook: "High Demand / Growth Corridor",
    zoningCompliance: "Compliant with R-2 Multi-Family setback rules (FAR 2.5)",
    recommendedUse: "Luxury 6-Unit Residential Townhouse Subdivision",
    developmentStrategy: [
      "Conduct Phase 1 Environmental Site Assessment and boundary survey.",
      "Submit preliminary architectural site plan to City Planning Board.",
      "Obtain utility hookup permits for sewer, water, and electrical grid.",
      "Commence foundation excavation and civil infrastructure grading.",
      "Pre-sell units during structural framing phase to optimize capital flow.",
    ],
    risksAndMitigations: [
      {
        risk: "Setback adjustment required for corner lot driveway.",
        mitigation: "File administrative variance request with city urban planning department.",
      },
      {
        risk: "Seasonal utility permit approval backlog.",
        mitigation: "Submit preliminary engineering plans 60 days prior to ground breaking.",
      },
      {
        risk: "Material cost inflation during framing phase.",
        mitigation: "Lock in fixed-price supply contracts with local contractors.",
      },
    ],
    financialHighlights: {
      estimatedBuildCost: "$1,150,000",
      projectedGFA: "12,500 sq ft",
      estimatedROI: "22.4% Annualized",
      paybackPeriodYears: "3.8 Years",
    },
    summaryNarrative:
      "This property represents a prime infill development opportunity within a high-growth urban corridor. The flat topography, dual-frontage road access, and favorable R-2 zoning allow for maximum density utilization up to FAR 2.5 without triggering complex variance hearings. Projected rental yields and resale demand support a lucrative financial strategy.",
  });

  const handleGenerateAIReport = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/gemini/analyze-property", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          address,
          city,
          landSize,
          unit,
          shape,
          currentZoning,
          proposedUse,
          budget,
          topography,
          roadAccess,
          notes,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Failed to generate AI valuation report.");
      }

      setReport(data.report);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "An error occurred while contacting Gemini AI server.");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-blue-600 text-xs font-bold uppercase tracking-wider mb-1">
              <Sparkles className="w-4 h-4" />
              <span>Automated Valuation Model (AVM) Powered by Gemini 3.6 Flash</span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              AI Land Valuation & Development Feasibility Assessor
            </h1>
            <p className="text-xs text-slate-500 mt-1 max-w-2xl">
              Generate comprehensive AI-driven land appraisal reports, market price ranges, strategic development action plans, zoning risk matrices, and financial yield forecasts.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Input Form (4 cols) */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center space-x-1.5">
            <Search className="w-4 h-4 text-blue-600" />
            <span>Property Specifications</span>
          </h3>

          <form onSubmit={handleGenerateAIReport} className="space-y-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">Property Address</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">City / Region</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                  required
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">Land Size</label>
                <input
                  type="number"
                  value={landSize}
                  onChange={(e) => setLandSize(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-bold focus:outline-none focus:border-blue-500 focus:bg-white"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">Proposed Project Use</label>
              <input
                type="text"
                value={proposedUse}
                onChange={(e) => setProposedUse(e.target.value)}
                className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">Estimated Budget / Capital</label>
              <input
                type="text"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Generating AI Valuation Report...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Run AI Appraisal Report</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Column: AI Valuation Report View (8 cols) */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 font-medium">
              {error}
            </div>
          )}

          {report && (
            <div className="space-y-6 print:text-black">
              {/* Header Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-3">
                <div>
                  <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider block">
                    Official AI Land Valuation Report
                  </span>
                  <h2 className="text-xl font-bold text-slate-900">{address}, {city}</h2>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={handlePrint}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg border border-slate-200 transition flex items-center space-x-1"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print PDF</span>
                  </button>
                  <button
                    onClick={() =>
                      onSaveReportToPortfolio(report, `${address} AI Valuation`)
                    }
                    className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg transition flex items-center space-x-1"
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    <span>Save Report</span>
                  </button>
                </div>
              </div>

              {/* Valuation Banner & Feasibility Score */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 uppercase font-semibold block">
                    Estimated Market Valuation Range
                  </span>
                  <div className="text-2xl font-black text-blue-600 mt-1">
                    {formatCurrency(report.estimatedValuationLow, report.currencySymbol)} -{" "}
                    {formatCurrency(report.estimatedValuationHigh, report.currencySymbol)}
                  </div>
                  <span className="text-[11px] text-slate-500 font-mono mt-1 block">
                    Rate: {report.pricePerUnitText}
                  </span>
                </div>

                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase font-semibold block">
                      Development Feasibility Score
                    </span>
                    <div className="text-3xl font-black text-slate-900 mt-1">
                      {report.feasibilityScore}{" "}
                      <span className="text-xs text-slate-500 font-normal">/ 100</span>
                    </div>
                  </div>
                  <div className="w-14 h-14 rounded-full bg-blue-50 border-2 border-blue-500 flex items-center justify-center font-bold text-blue-600 text-lg">
                    {report.feasibilityScore}%
                  </div>
                </div>
              </div>

              {/* Summary Narrative */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <span className="text-xs font-bold uppercase text-slate-700 block">
                  Executive Appraisal Synthesis
                </span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {report.summaryNarrative}
                </p>
              </div>

              {/* Development Strategy Steps */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-3 flex items-center space-x-1.5">
                  <Award className="w-4 h-4" />
                  <span>Strategic Development Roadmap</span>
                </h4>
                <div className="space-y-2">
                  {report.developmentStrategy.map((step, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-xs text-slate-700">
                      <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center shrink-0 text-[10px]">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Risk Matrix */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-600 mb-3 flex items-center space-x-1.5">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Risk Mitigation Analysis</span>
                </h4>
                <div className="space-y-2">
                  {report.risksAndMitigations.map((rm, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                      <div className="font-semibold text-red-600 mb-1">Risk: {rm.risk}</div>
                      <div className="text-slate-600">Mitigation: {rm.mitigation}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
