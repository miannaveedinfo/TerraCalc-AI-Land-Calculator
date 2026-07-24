import React, { useState } from "react";
import {
  Compass,
  DollarSign,
  TrendingUp,
  Percent,
  Calculator,
  Calendar,
  CheckCircle2,
  PieChart,
} from "lucide-react";
import { InvestmentInputs } from "../types";
import { calculateInvestmentROI, formatCurrency, formatNumber } from "../utils/landCalculator";

export const MortgageInvestmentTab: React.FC = () => {
  const [purchasePrice, setPurchasePrice] = useState<number>(350000);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20);
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const [loanTermYears, setLoanTermYears] = useState<number>(30);
  const [propertyTaxRate, setPropertyTaxRate] = useState<number>(1.2);
  const [insuranceAnnual, setInsuranceAnnual] = useState<number>(1800);
  const [infrastructureCost, setInfrastructureCost] = useState<number>(45000);
  const [constructionPerSqFt, setConstructionPerSqFt] = useState<number>(125);
  const [plannedGFA, setPlannedGFA] = useState<number>(4500);
  const [monthlyRentPerSqFt, setMonthlyRentPerSqFt] = useState<number>(2.5);
  const [occupancyRate, setOccupancyRate] = useState<number>(95);
  const [operatingExpensesPercent, setOperatingExpensesPercent] = useState<number>(30);

  const inputs: InvestmentInputs = {
    landPurchasePrice: purchasePrice,
    downPaymentPercent,
    interestRateAnnual: interestRate,
    loanTermYears,
    propertyTaxRateAnnual: propertyTaxRate,
    insuranceAnnual,
    infrastructureCost,
    constructionCostPerSqFt: constructionPerSqFt,
    plannedGFASqFt: plannedGFA,
    estimatedMonthlyRentPerSqFt: monthlyRentPerSqFt,
    occupancyRatePercent: occupancyRate,
    annualOperatingExpensesPercent: operatingExpensesPercent,
  };

  const invRes = calculateInvestmentROI(inputs);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-blue-600 text-xs font-bold uppercase tracking-wider mb-1">
              <Compass className="w-4 h-4" />
              <span>Financial Feasibility & Mortgage Engine</span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Land Acquisition Mortgage & Investment ROI Forecaster
            </h1>
            <p className="text-xs text-slate-500 mt-1 max-w-2xl">
              Model debt financing, infrastructure capital costs, net operating income (NOI), Capitalization (Cap) rates, cash-on-cash returns, and project payback horizons.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Input Form (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Mortgage & Purchase Parameters */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center space-x-1.5">
              <DollarSign className="w-4 h-4 text-blue-600" />
              <span>Land Purchase & Debt Parameters</span>
            </h3>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Land Purchase Price ($)
              </label>
              <input
                type="number"
                value={purchasePrice}
                onChange={(e) => setPurchasePrice(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Down Payment (%)</label>
                <input
                  type="number"
                  value={downPaymentPercent}
                  onChange={(e) => setDownPaymentPercent(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Interest Rate (%)</label>
                <input
                  type="number"
                  step="0.1"
                  value={interestRate}
                  onChange={(e) => setInterestRate(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Loan Term (Years)</label>
                <input
                  type="number"
                  value={loanTermYears}
                  onChange={(e) => setLoanTermYears(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Property Tax Rate (%)</label>
                <input
                  type="number"
                  step="0.1"
                  value={propertyTaxRate}
                  onChange={(e) => setPropertyTaxRate(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                />
              </div>
            </div>
          </div>

          {/* Development & Rental Inputs */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center space-x-1.5">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              <span>Development & Revenue Assumptions</span>
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Site Infrastructure ($)</label>
                <input
                  type="number"
                  value={infrastructureCost}
                  onChange={(e) => setInfrastructureCost(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Build Cost ($/sq ft)</label>
                <input
                  type="number"
                  value={constructionPerSqFt}
                  onChange={(e) => setConstructionPerSqFt(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Planned GFA (sq ft)</label>
                <input
                  type="number"
                  value={plannedGFA}
                  onChange={(e) => setPlannedGFA(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-blue-600 mb-1">Monthly Rent ($/sq ft)</label>
                <input
                  type="number"
                  step="0.1"
                  value={monthlyRentPerSqFt}
                  onChange={(e) => setMonthlyRentPerSqFt(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-blue-300 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Key Financial Indicators & Amortization Dashboard (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          {/* Top Key Metrics Banner */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                Monthly Mortgage
              </span>
              <div className="text-2xl font-black text-slate-900 mt-1">
                {formatCurrency(invRes.totalMonthlyMortgagePayment)}
              </div>
              <span className="text-[10px] text-slate-500 mt-1 block">
                P&I: {formatCurrency(invRes.monthlyMortgagePrincipalInterest)}
              </span>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider block">
                Cap Rate
              </span>
              <div className="text-2xl font-black text-blue-600 mt-1">
                {formatNumber(invRes.capRatePercent, 2)}%
              </div>
              <span className="text-[10px] text-slate-500 mt-1 block">
                NOI: {formatCurrency(invRes.netOperatingIncomeNOI)} / yr
              </span>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <span className="text-[11px] font-bold text-amber-600 uppercase tracking-wider block">
                Cash-on-Cash Return
              </span>
              <div className="text-2xl font-black text-amber-600 mt-1">
                {formatNumber(invRes.cashOnCashReturnPercent, 2)}%
              </div>
              <span className="text-[10px] text-slate-500 mt-1 block">
                Payback: ~{invRes.paybackPeriodYears} Years
              </span>
            </div>
          </div>

          {/* Capital Allocation & Cash Flow Breakdown */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Project Capitalization & Cash Flow Breakdown
            </h3>

            <div className="space-y-3">
              <div className="flex justify-between text-xs py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Total Project Capital Investment</span>
                <span className="font-bold text-slate-900">{formatCurrency(invRes.totalProjectInvestment)}</span>
              </div>
              <div className="flex justify-between text-xs py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Down Payment Required ({downPaymentPercent}%)</span>
                <span className="font-bold text-slate-800">{formatCurrency(invRes.downPaymentAmount)}</span>
              </div>
              <div className="flex justify-between text-xs py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Total Loan Financing Amount</span>
                <span className="font-bold text-slate-800">{formatCurrency(invRes.loanAmount)}</span>
              </div>
              <div className="flex justify-between text-xs py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Infrastructure & Construction Cost</span>
                <span className="font-bold text-slate-800">{formatCurrency(invRes.totalDevelopmentCost)}</span>
              </div>
              <div className="flex justify-between text-xs py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Effective Gross Annual Income</span>
                <span className="font-bold text-blue-600">{formatCurrency(invRes.effectiveGrossAnnualIncome)}</span>
              </div>
              <div className="flex justify-between text-xs py-1.5 pt-2">
                <span className="text-slate-900 font-bold">Annual Net Cash Flow (After Debt)</span>
                <span className="font-extrabold text-amber-600">{formatCurrency(invRes.annualCashFlow)} / yr</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
