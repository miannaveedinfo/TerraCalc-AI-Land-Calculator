import React, { useState } from "react";
import {
  Compass,
  MapPin,
  Building2,
  Calculator,
  Sparkles,
  Bookmark,
  Bot,
  User,
  GraduationCap,
  LogOut,
  ChevronDown,
  Layers,
  ArrowRightLeft,
} from "lucide-react";
import { UserProfile } from "../types";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: UserProfile;
  onOpenAuth: () => void;
  onLogout: () => void;
  onToggleTerraBot: () => void;
  onToggleDocsModal: () => void;
  onToggleUnitConverter: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  user,
  onOpenAuth,
  onLogout,
  onToggleTerraBot,
  onToggleDocsModal,
  onToggleUnitConverter,
}) => {
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  const navItems = [
    { id: "calculator", label: "Land Calculator", icon: Calculator },
    { id: "gis_canvas", label: "GIS Polygon Mapper", icon: MapPin },
    { id: "zoning", label: "Zoning & Footprint", icon: Building2 },
    { id: "investment", label: "Mortgage & ROI", icon: Compass },
    { id: "ai_valuation", label: "AI Valuation (AVM)", icon: Sparkles, highlight: true },
    { id: "portfolio", label: "Saved Portfolio", icon: Bookmark, badge: user.savedPropertiesCount },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 text-slate-900 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo & Capstone Title */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab("calculator")}>
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xl font-bold tracking-tight text-slate-900">
                  TerraCalc<span className="text-blue-600">AI</span>
                </span>
                <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-200 rounded-full">
                  Capstone AI
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">Land Calculator & Property Assistant</p>
            </div>
          </div>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-blue-50 text-blue-700 border border-blue-200/80 shadow-2xs"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-blue-600" : "text-slate-400"}`} />
                  <span>{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="ml-1 px-1.5 py-0.2 text-[10px] font-bold bg-blue-600 text-white rounded-full">
                      {item.badge}
                    </span>
                  )}
                  {item.highlight && (
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action Buttons & Auth */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Quick Unit Converter Shortcut */}
            <button
              onClick={onToggleUnitConverter}
              className="flex items-center space-x-1 px-2.5 py-1.5 text-xs font-medium bg-white hover:bg-slate-50 text-slate-700 hover:text-blue-600 rounded-xl border border-slate-200 shadow-xs transition"
              title="Quick Area Converter"
            >
              <ArrowRightLeft className="w-3.5 h-3.5 text-blue-600" />
              <span className="hidden md:inline">Units</span>
            </button>

            {/* Academic Capstone Docs Button */}
            <button
              onClick={onToggleDocsModal}
              className="flex items-center space-x-1 px-2.5 py-1.5 text-xs font-medium bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 rounded-xl border border-slate-200 shadow-xs transition"
              title="University Capstone Project Details"
            >
              <GraduationCap className="w-4 h-4 text-amber-500" />
              <span className="hidden md:inline">Project Docs</span>
            </button>

            {/* AI Assistant Drawer Trigger */}
            <button
              onClick={onToggleTerraBot}
              className="relative flex items-center space-x-1.5 px-3 py-1.5 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-md shadow-blue-500/20 transition active:scale-95"
            >
              <Bot className="w-4 h-4" />
              <span className="hidden sm:inline">TerraBot AI</span>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
            </button>

            {/* User Auth Profile */}
            <div className="relative">
              {user.isLoggedIn ? (
                <button
                  onClick={() => setShowUserDropdown(!showUserDropdown)}
                  className="flex items-center space-x-2 p-1.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-xl transition"
                >
                  <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs shadow-xs">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-xs font-semibold text-slate-800 hidden xl:inline max-w-[100px] truncate">
                    {user.name}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                </button>
              ) : (
                <button
                  onClick={onOpenAuth}
                  className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-medium bg-white hover:bg-slate-50 text-slate-700 rounded-xl border border-slate-200 shadow-xs transition"
                >
                  <User className="w-3.5 h-3.5 text-slate-500" />
                  <span>Sign In</span>
                </button>
              )}

              {/* Profile Dropdown */}
              {showUserDropdown && user.isLoggedIn && (
                <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl p-2 z-50 animate-in fade-in slide-in-from-top-2 text-slate-800">
                  <div className="px-3 py-2 border-b border-slate-100">
                    <p className="text-xs font-bold text-slate-900 truncate">{user.name}</p>
                    <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-200 rounded-full">
                      {user.role}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setActiveTab("portfolio");
                      setShowUserDropdown(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition flex items-center justify-between"
                  >
                    <span>My Property Portfolio</span>
                    <span className="text-blue-600 font-bold">{user.savedPropertiesCount}</span>
                  </button>
                  <button
                    onClick={() => {
                      onLogout();
                      setShowUserDropdown(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs text-red-600 hover:bg-red-50 rounded-xl transition flex items-center space-x-2 mt-1"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Navigation Row */}
        <div className="lg:hidden flex items-center overflow-x-auto py-2 space-x-2 scrollbar-none border-t border-slate-200">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                  isActive
                    ? "bg-blue-50 text-blue-700 border border-blue-200"
                    : "text-slate-600 hover:text-slate-900 bg-slate-100"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
