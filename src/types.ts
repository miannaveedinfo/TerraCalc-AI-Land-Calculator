export type AreaUnit =
  | "sq_ft"
  | "sq_m"
  | "acre"
  | "hectare"
  | "marla"
  | "kanal"
  | "sq_yd"
  | "sq_rod";

export interface Point2D {
  x: number;
  y: number;
}

export type GeometryShape =
  | "rectangle"
  | "trapezoid"
  | "triangle"
  | "irregular_quad"
  | "polygon_canvas";

export type ZoningClass =
  | "R1_LowDensityRes"
  | "R2_MultiFamilyRes"
  | "C1_CommercialRetail"
  | "C2_HighDensityComm"
  | "M1_LightIndustrial"
  | "A1_Agricultural"
  | "MX_MixedUse";

export interface LandCalculationResult {
  sqFt: number;
  sqMeters: number;
  acres: number;
  hectares: number;
  marlas: number;
  kanals: number;
  sqYards: number;
  sqRods: number;
  perimeterFeet: number;
}

export interface ZoningInputs {
  plotLengthFt: number;
  plotWidthFt: number;
  totalAreaSqFt: number;
  zoningClass: ZoningClass;
  frontSetbackFt: number;
  backSetbackFt: number;
  sideSetback1Ft: number;
  sideSetback2Ft: number;
  farLimit: number; // Floor Area Ratio (e.g. 2.5)
  maxHeightFt: number;
  targetFloorHeightFt: number;
  residentialUnitsCount?: number;
}

export interface ZoningYieldResult {
  buildableLengthFt: number;
  buildableWidthFt: number;
  buildableFootprintSqFt: number;
  maxAllowableGFASqFt: number; // Gross Floor Area
  maxFloorsByHeight: number;
  maxFloorsByGFA: number;
  recommendedFloors: number;
  totalAchievableGFASqFt: number;
  coveragePercentage: number;
  openSpaceSqFt: number;
  openSpacePercentage: number;
  estimatedParkingSpots: number;
}

export interface InvestmentInputs {
  landPurchasePrice: number;
  downPaymentPercent: number;
  interestRateAnnual: number;
  loanTermYears: number;
  propertyTaxRateAnnual: number;
  insuranceAnnual: number;
  infrastructureCost: number; // site grading, utilities, permits
  constructionCostPerSqFt: number;
  plannedGFASqFt: number;
  estimatedMonthlyRentPerSqFt: number;
  occupancyRatePercent: number;
  annualOperatingExpensesPercent: number;
}

export interface InvestmentResult {
  downPaymentAmount: number;
  loanAmount: number;
  monthlyMortgagePrincipalInterest: number;
  monthlyPropertyTax: number;
  monthlyInsurance: number;
  totalMonthlyMortgagePayment: number;
  totalDevelopmentCost: number;
  totalProjectInvestment: number;
  potentialGrossAnnualIncome: number;
  effectiveGrossAnnualIncome: number;
  annualOperatingExpenses: number;
  netOperatingIncomeNOI: number;
  capRatePercent: number;
  annualCashFlow: number;
  cashOnCashReturnPercent: number;
  paybackPeriodYears: number;
}

export interface AIValuationReport {
  estimatedValuationLow: number;
  estimatedValuationHigh: number;
  currencySymbol: string;
  pricePerUnitText: string;
  feasibilityScore: number; // 0 - 100
  marketOutlook: string;
  zoningCompliance: string;
  recommendedUse: string;
  developmentStrategy: string[];
  risksAndMitigations: { risk: string; mitigation: string }[];
  financialHighlights: {
    estimatedBuildCost: string;
    projectedGFA: string;
    estimatedROI: string;
    paybackPeriodYears: string;
  };
  summaryNarrative: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}

export interface SavedPropertyItem {
  id: string;
  title: string;
  address: string;
  city: string;
  dateCreated: string;
  landAreaSqFt: number;
  landAreaAcres: number;
  shapeType: GeometryShape;
  zoningClass: ZoningClass;
  estimatedValuationUSD?: number;
  aiReport?: AIValuationReport;
  notes?: string;
  tags: string[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: "Student" | "Real Estate Surveyor" | "Urban Planner" | "Property Investor" | "Guest";
  institution?: string;
  bio?: string;
  avatarUrl?: string;
  savedPropertiesCount: number;
  isLoggedIn: boolean;
}
