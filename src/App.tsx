import React, { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { AuthModal } from "./components/AuthModal";
import { UnitConverterBar } from "./components/UnitConverterBar";
import { LandCalculatorTab } from "./components/LandCalculatorTab";
import { GISPolygonCanvas } from "./components/GISPolygonCanvas";
import { ZoningYieldTab } from "./components/ZoningYieldTab";
import { MortgageInvestmentTab } from "./components/MortgageInvestmentTab";
import { AIValuationReportTab } from "./components/AIValuationReportTab";
import { TerraBotChat } from "./components/TerraBotChat";
import { PortfolioTab } from "./components/PortfolioTab";
import { UniversityProjectDocsModal } from "./components/UniversityProjectDocsModal";
import { Footer } from "./components/Footer";
import { SavedPropertyItem, UserProfile, AIValuationReport, GeometryShape } from "./types";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("calculator");

  // User State
  const [user, setUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem("terracalc_user");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return {
      id: "demo_guest",
      name: "Capstone Evaluator",
      email: "evaluator@university.edu",
      role: "Urban Planner",
      institution: "Department of Civil Engineering",
      savedPropertiesCount: 2,
      isLoggedIn: true,
    };
  });

  // Portfolio Saved Items
  const [properties, setProperties] = useState<SavedPropertyItem[]>(() => {
    const saved = localStorage.getItem("terracalc_properties");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return [
      {
        id: "prop_1",
        title: "Austin Downtown Corner Lot",
        address: "1428 West Palm Boulevard",
        city: "Austin, TX",
        dateCreated: new Date().toLocaleDateString(),
        landAreaSqFt: 10890,
        landAreaAcres: 0.25,
        shapeType: "rectangle",
        zoningClass: "R2_MultiFamilyRes",
        estimatedValuationUSD: 450000,
        notes: "Prime multi-family residential infill plot near transit corridor.",
        tags: ["Residential", "High-Density", "Austin"],
      },
      {
        id: "prop_2",
        title: "Silicon Valley Tech Commercial Site",
        address: "500 Innovation Way",
        city: "San Jose, CA",
        dateCreated: new Date().toLocaleDateString(),
        landAreaSqFt: 43560,
        landAreaAcres: 1.0,
        shapeType: "irregular_quad",
        zoningClass: "C2_HighDensityComm",
        estimatedValuationUSD: 1850000,
        notes: "Approved for 4-story commercial office & retail mix.",
        tags: ["Commercial", "Silicon Valley", "FAR 4.5"],
      },
    ];
  });

  // Modal / Drawer Toggles
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isUnitConverterOpen, setIsUnitConverterOpen] = useState(false);
  const [isTerraBotOpen, setIsTerraBotOpen] = useState(false);
  const [isDocsModalOpen, setIsDocsModalOpen] = useState(false);

  // Active land size passed from calculator tab to zoning/AI tabs
  const [activeSqFt, setActiveSqFt] = useState<number>(10890);

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem("terracalc_user", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("terracalc_properties", JSON.stringify(properties));
    setUser((prev) => ({ ...prev, savedPropertiesCount: properties.length }));
  }, [properties]);

  // Handlers
  const handleLoginSuccess = (newUser: UserProfile) => {
    setUser(newUser);
  };

  const handleLogout = () => {
    setUser({
      id: "guest_" + Date.now(),
      name: "Guest User",
      email: "guest@terracalc.ai",
      role: "Guest",
      savedPropertiesCount: properties.length,
      isLoggedIn: false,
    });
  };

  const handleSaveProperty = (
    title: string,
    areaSqFt: number,
    shape: GeometryShape,
    notes: string
  ) => {
    const newProp: SavedPropertyItem = {
      id: "prop_" + Date.now(),
      title: title || "Saved Land Plot",
      address: "Specified Territory",
      city: "Urban Zone",
      dateCreated: new Date().toLocaleDateString(),
      landAreaSqFt: areaSqFt,
      landAreaAcres: areaSqFt / 43560,
      shapeType: shape,
      zoningClass: "R2_MultiFamilyRes",
      notes,
      tags: ["Calculated", shape],
    };
    setProperties([newProp, ...properties]);
    setActiveSqFt(areaSqFt);
  };

  const handleSaveAIReport = (report: AIValuationReport, title: string) => {
    const newProp: SavedPropertyItem = {
      id: "prop_ai_" + Date.now(),
      title: title || "AI Valued Property",
      address: "Evaluated Location",
      city: "Market Region",
      dateCreated: new Date().toLocaleDateString(),
      landAreaSqFt: activeSqFt,
      landAreaAcres: activeSqFt / 43560,
      shapeType: "polygon_canvas",
      zoningClass: "MX_MixedUse",
      estimatedValuationUSD: (report.estimatedValuationLow + report.estimatedValuationHigh) / 2,
      aiReport: report,
      notes: report.summaryNarrative,
      tags: ["AI Valuated", "Gemini 3.6 Flash"],
    };
    setProperties([newProp, ...properties]);
  };

  const handleDeleteProperty = (id: string) => {
    setProperties(properties.filter((p) => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-blue-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={user}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
        onToggleTerraBot={() => setIsTerraBotOpen(!isTerraBotOpen)}
        onToggleDocsModal={() => setIsDocsModalOpen(true)}
        onToggleUnitConverter={() => setIsUnitConverterOpen(!isUnitConverterOpen)}
      />

      {/* Quick Unit Converter Bar Overlay */}
      <UnitConverterBar
        isOpen={isUnitConverterOpen}
        onClose={() => setIsUnitConverterOpen(false)}
      />

      {/* Main Content Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === "calculator" && (
          <LandCalculatorTab
            onSaveProperty={handleSaveProperty}
            onNavigateToGIS={() => setActiveTab("gis_canvas")}
          />
        )}

        {activeTab === "gis_canvas" && (
          <GISPolygonCanvas
            onSavePolygonArea={(sqFt, title) => {
              handleSaveProperty(title, sqFt, "polygon_canvas", "Created using GIS Polygon Mapper.");
              setActiveTab("ai_valuation");
            }}
          />
        )}

        {activeTab === "zoning" && (
          <ZoningYieldTab initialAreaSqFt={activeSqFt} />
        )}

        {activeTab === "investment" && <MortgageInvestmentTab />}

        {activeTab === "ai_valuation" && (
          <AIValuationReportTab
            initialSqFt={activeSqFt}
            onSaveReportToPortfolio={handleSaveAIReport}
          />
        )}

        {activeTab === "portfolio" && (
          <PortfolioTab
            properties={properties}
            onDeleteProperty={handleDeleteProperty}
          />
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & AI Chat Drawer */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      <TerraBotChat
        isOpen={isTerraBotOpen}
        onClose={() => setIsTerraBotOpen(false)}
        propertyContext={{
          activeTab,
          activeSqFt,
          savedCount: properties.length,
        }}
      />

      <UniversityProjectDocsModal
        isOpen={isDocsModalOpen}
        onClose={() => setIsDocsModalOpen(false)}
      />
    </div>
  );
}
