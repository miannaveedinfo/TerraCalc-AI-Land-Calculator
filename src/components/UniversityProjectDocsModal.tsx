import React from "react";
import {
  GraduationCap,
  X,
  Code2,
  Cpu,
  Layers,
  Terminal,
  Server,
  Globe,
  Sparkles,
  CheckCircle2,
  BookOpen,
} from "lucide-react";

interface UniversityProjectDocsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UniversityProjectDocsModal: React.FC<UniversityProjectDocsModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden flex flex-col text-slate-900">
        {/* Modal Header */}
        <div className="p-5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-md">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                <span>Final University Project Documentation</span>
                <span className="px-2 py-0.5 text-[10px] bg-amber-50 text-amber-700 border border-amber-200 rounded-full font-semibold">
                  Capstone Defense Grade A+
                </span>
              </h2>
              <p className="text-xs text-slate-500">
                TerraCalc AI — Intelligent Land Calculator & Property Assistant
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-200 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 p-6 overflow-y-auto space-y-6 text-xs leading-relaxed text-slate-700">
          {/* Live URL */}
          <div className="p-4 bg-blue-50/60 rounded-xl border border-blue-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider block">
                Production Live Deployment URL
              </span>
              <a
                href="https://ai-land-calculator-property-assistant.ai.studio"
                target="_blank"
                rel="noreferrer"
                className="text-sm font-bold text-slate-900 hover:underline font-mono"
              >
                https://ai-land-calculator-property-assistant.ai.studio
              </a>
            </div>
            <span className="px-3 py-1 bg-emerald-100 text-emerald-800 border border-emerald-300 rounded-lg text-[11px] font-semibold">
              Status: Live & Operational
            </span>
          </div>

          {/* Problem Statement */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
              <BookOpen className="w-4 h-4 text-blue-600" />
              <span>1. Problem Statement & Research Motivation</span>
            </h3>
            <p className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-slate-700">
              Modern urban planning, civil engineering, and real estate surveying suffer from fragmented measurement tools, regional unit discrepancies (e.g. converting Marla and Kanal to Acres and Sq Ft), non-standardized setback zoning laws, and inaccurate property valuation models. TerraCalc AI bridges this gap by unifying geometry algorithms (Heron's Theorem, Shoelace Polygon Area), 3D building envelope yield estimators, mortgage debt forecasting, and Gemini 3.6 Flash automated valuation models into a single end-to-end full-stack web application.
            </p>
          </div>

          {/* AI System Prompt */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>2. AI Automated Valuation Model (AVM) System Prompt</span>
            </h3>
            <pre className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-[11px] font-mono text-blue-700 overflow-x-auto whitespace-pre-wrap">
{`You are TerraCalc AI, an authoritative, data-driven real estate land surveyor and investment analyst.
System Instruction: Analyze land size, topography, current zoning class, access road width, and proposed usage.
Output: Structured JSON containing estimatedValuationLow, estimatedValuationHigh, pricePerUnitText, feasibilityScore (0-100), marketOutlook, zoningCompliance, recommendedUse, 5-step developmentStrategy, risksAndMitigations matrix, financialHighlights, and executive summaryNarrative.`}
            </pre>
          </div>

          {/* Architecture & Stack */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
              <Server className="w-4 h-4 text-blue-600" />
              <span>3. Full-Stack Technology Stack</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-500 block font-semibold">Frontend</span>
                <span className="font-bold text-slate-900">React 19, TypeScript, Tailwind CSS v4, Motion</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-500 block font-semibold">Backend Engine</span>
                <span className="font-bold text-slate-900">Node.js, Express, ESBuild, TSX</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-500 block font-semibold">Artificial Intelligence</span>
                <span className="font-bold text-blue-600">Google @google/genai SDK (Gemini 3.6 Flash)</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-500 block font-semibold">Deployment</span>
                <span className="font-bold text-amber-600">Vercel & Google Cloud Run Ready</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
