import {
  AreaUnit,
  LandCalculationResult,
  Point2D,
  ZoningInputs,
  ZoningYieldResult,
  InvestmentInputs,
  InvestmentResult,
} from "../types";

// Unit conversion factors relative to 1 Square Foot
export const SQFT_CONVERSIONS: Record<AreaUnit, number> = {
  sq_ft: 1,
  sq_m: 10.76391041671, // 1 sq meter = ~10.7639 sq ft
  acre: 43560, // 1 acre = 43,560 sq ft
  hectare: 107639.104, // 1 hectare = 10,000 sq m = ~107,639.1 sq ft
  marla: 272.25, // Standard Pakistani/Indian Marla = 272.25 sq ft
  kanal: 5445, // 1 Kanal = 20 Marla = 5,445 sq ft
  sq_yd: 9, // 1 sq yard = 9 sq ft
  sq_rod: 272.25, // 1 sq rod = 272.25 sq ft
};

export const UNIT_LABELS: Record<AreaUnit, string> = {
  sq_ft: "Sq Ft (ft²)",
  sq_m: "Sq Meters (m²)",
  acre: "Acres",
  hectare: "Hectares (ha)",
  marla: "Marla",
  kanal: "Kanal",
  sq_yd: "Sq Yards (yd²)",
  sq_rod: "Sq Rods",
};

/**
 * Converts a value from any source unit to all supported land measurement units
 */
export function convertSqFtToAllResult(
  sqFt: number,
  perimeterFeet: number = 0
): LandCalculationResult {
  const validSqFt = Math.max(0, sqFt);
  return {
    sqFt: validSqFt,
    sqMeters: validSqFt / SQFT_CONVERSIONS.sq_m,
    acres: validSqFt / SQFT_CONVERSIONS.acre,
    hectares: validSqFt / SQFT_CONVERSIONS.hectare,
    marlas: validSqFt / SQFT_CONVERSIONS.marla,
    kanals: validSqFt / SQFT_CONVERSIONS.kanal,
    sqYards: validSqFt / SQFT_CONVERSIONS.sq_yd,
    sqRods: validSqFt / SQFT_CONVERSIONS.sq_rod,
    perimeterFeet: Math.max(0, perimeterFeet),
  };
}

export function convertValueToSqFt(value: number, unit: AreaUnit): number {
  return Math.max(0, value) * SQFT_CONVERSIONS[unit];
}

/**
 * Geometry Area Calculators
 */

// 1. Rectangle
export function calculateRectangleArea(lengthFt: number, widthFt: number) {
  const l = Math.max(0, lengthFt);
  const w = Math.max(0, widthFt);
  const area = l * w;
  const perimeter = 2 * (l + w);
  return convertSqFtToAllResult(area, perimeter);
}

// 2. Trapezoid (Two parallel bases + height between them)
export function calculateTrapezoidArea(
  base1Ft: number,
  base2Ft: number,
  heightFt: number,
  side1Ft?: number,
  side2Ft?: number
) {
  const b1 = Math.max(0, base1Ft);
  const b2 = Math.max(0, base2Ft);
  const h = Math.max(0, heightFt);
  const area = ((b1 + b2) / 2) * h;
  const s1 = side1Ft && side1Ft > 0 ? side1Ft : Math.hypot(Math.abs(b1 - b2) / 2, h);
  const s2 = side2Ft && side2Ft > 0 ? side2Ft : s1;
  const perimeter = b1 + b2 + s1 + s2;
  return convertSqFtToAllResult(area, perimeter);
}

// 3. Triangle using Heron's Formula (a, b, c)
export function calculateTriangleAreaHeron(sideA: number, sideB: number, sideC: number) {
  const a = Math.max(0, sideA);
  const b = Math.max(0, sideB);
  const c = Math.max(0, sideC);

  // Check triangle inequality
  if (a + b <= c || a + c <= b || b + c <= a) {
    return {
      isValid: false,
      result: convertSqFtToAllResult(0, 0),
      errorMessage: "Invalid triangle side lengths. The sum of any two sides must exceed the third.",
    };
  }

  const s = (a + b + c) / 2;
  const area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
  const perimeter = a + b + c;

  return {
    isValid: true,
    result: convertSqFtToAllResult(area, perimeter),
    errorMessage: "",
  };
}

// 4. Irregular Quadrilateral (4 sides a, b, c, d + diagonal length k connecting corners)
export function calculateIrregularQuadArea(
  sideA: number,
  sideB: number,
  sideC: number,
  sideD: number,
  diagonalK: number
) {
  // Triangle 1: sides sideA, sideB, diagonalK
  const tri1 = calculateTriangleAreaHeron(sideA, sideB, diagonalK);
  // Triangle 2: sides sideC, sideD, diagonalK
  const tri2 = calculateTriangleAreaHeron(sideC, sideD, diagonalK);

  if (!tri1.isValid || !tri2.isValid) {
    return {
      isValid: false,
      result: convertSqFtToAllResult(0, 0),
      errorMessage: tri1.errorMessage || tri2.errorMessage || "Invalid quadrilateral dimensions.",
    };
  }

  const totalSqFt = tri1.result.sqFt + tri2.result.sqFt;
  const perimeter = sideA + sideB + sideC + sideD;
  return {
    isValid: true,
    result: convertSqFtToAllResult(totalSqFt, perimeter),
    errorMessage: "",
  };
}

// 5. Polygon Shoelace Formula on 2D coordinates (scaled in feet or meters)
export function calculatePolygonShoelace(points: Point2D[], scaleFtPerPixel: number = 1.0) {
  if (points.length < 3) {
    return {
      sqFt: 0,
      perimeterFeet: 0,
      result: convertSqFtToAllResult(0, 0),
    };
  }

  let areaSum = 0;
  let perimeterPixels = 0;
  const n = points.length;

  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    areaSum += points[i].x * points[j].y;
    areaSum -= points[j].x * points[i].y;

    const dx = points[j].x - points[i].x;
    const dy = points[j].y - points[i].y;
    perimeterPixels += Math.hypot(dx, dy);
  }

  const areaPixels = Math.abs(areaSum) / 2;
  const areaSqFt = areaPixels * Math.pow(scaleFtPerPixel, 2);
  const perimeterFeet = perimeterPixels * scaleFtPerPixel;

  return {
    sqFt: areaSqFt,
    perimeterFeet,
    result: convertSqFtToAllResult(areaSqFt, perimeterFeet),
  };
}

/**
 * Zoning & Building Yield Estimator
 */
export function calculateZoningYield(inputs: ZoningInputs): ZoningYieldResult {
  const {
    plotLengthFt,
    plotWidthFt,
    totalAreaSqFt,
    frontSetbackFt,
    backSetbackFt,
    sideSetback1Ft,
    sideSetback2Ft,
    farLimit,
    maxHeightFt,
    targetFloorHeightFt,
  } = inputs;

  const area = totalAreaSqFt > 0 ? totalAreaSqFt : plotLengthFt * plotWidthFt;

  const buildableLengthFt = Math.max(0, plotLengthFt - frontSetbackFt - backSetbackFt);
  const buildableWidthFt = Math.max(0, plotWidthFt - sideSetback1Ft - sideSetback2Ft);
  const buildableFootprintSqFt = buildableLengthFt * buildableWidthFt;

  const maxAllowableGFASqFt = area * (farLimit > 0 ? farLimit : 1.0);

  const floorHeight = targetFloorHeightFt > 0 ? targetFloorHeightFt : 10;
  const maxFloorsByHeight = Math.floor((maxHeightFt > 0 ? maxHeightFt : 40) / floorHeight);

  let maxFloorsByGFA = 1;
  if (buildableFootprintSqFt > 0) {
    maxFloorsByGFA = Math.floor(maxAllowableGFASqFt / buildableFootprintSqFt);
  }

  const recommendedFloors = Math.max(
    1,
    Math.min(maxFloorsByHeight > 0 ? maxFloorsByHeight : 5, maxFloorsByGFA > 0 ? maxFloorsByGFA : 5)
  );

  const totalAchievableGFASqFt = Math.min(
    buildableFootprintSqFt * recommendedFloors,
    maxAllowableGFASqFt
  );

  const coveragePercentage = area > 0 ? (buildableFootprintSqFt / area) * 100 : 0;
  const openSpaceSqFt = Math.max(0, area - buildableFootprintSqFt);
  const openSpacePercentage = area > 0 ? (openSpaceSqFt / area) * 100 : 0;

  // Estimate parking requirements (~1 space per 500 sq ft GFA or 1.5 per res unit)
  const estimatedParkingSpots = Math.max(
    2,
    Math.ceil(totalAchievableGFASqFt / 450)
  );

  return {
    buildableLengthFt,
    buildableWidthFt,
    buildableFootprintSqFt,
    maxAllowableGFASqFt,
    maxFloorsByHeight,
    maxFloorsByGFA,
    recommendedFloors,
    totalAchievableGFASqFt,
    coveragePercentage,
    openSpaceSqFt,
    openSpacePercentage,
    estimatedParkingSpots,
  };
}

/**
 * Mortgage & Investment ROI Calculator
 */
export function calculateInvestmentROI(inputs: InvestmentInputs): InvestmentResult {
  const {
    landPurchasePrice,
    downPaymentPercent,
    interestRateAnnual,
    loanTermYears,
    propertyTaxRateAnnual,
    insuranceAnnual,
    infrastructureCost,
    constructionCostPerSqFt,
    plannedGFASqFt,
    estimatedMonthlyRentPerSqFt,
    occupancyRatePercent,
    annualOperatingExpensesPercent,
  } = inputs;

  const price = Math.max(0, landPurchasePrice);
  const downPaymentAmount = price * (Math.min(100, Math.max(0, downPaymentPercent)) / 100);
  const loanAmount = Math.max(0, price - downPaymentAmount);

  // Monthly mortgage calculation (P & I)
  const monthlyRate = (interestRateAnnual > 0 ? interestRateAnnual : 6.5) / 100 / 12;
  const numPayments = (loanTermYears > 0 ? loanTermYears : 30) * 12;

  let monthlyMortgagePrincipalInterest = 0;
  if (loanAmount > 0 && monthlyRate > 0) {
    monthlyMortgagePrincipalInterest =
      (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numPayments))) /
      (Math.pow(1 + monthlyRate, numPayments) - 1);
  }

  const annualTax = price * ((propertyTaxRateAnnual > 0 ? propertyTaxRateAnnual : 1.2) / 100);
  const monthlyPropertyTax = annualTax / 12;
  const monthlyInsurance = (insuranceAnnual > 0 ? insuranceAnnual : 1200) / 12;

  const totalMonthlyMortgagePayment =
    monthlyMortgagePrincipalInterest + monthlyPropertyTax + monthlyInsurance;

  const totalConstructionCost = plannedGFASqFt * (constructionCostPerSqFt > 0 ? constructionCostPerSqFt : 120);
  const totalDevelopmentCost = infrastructureCost + totalConstructionCost;
  const totalProjectInvestment = price + totalDevelopmentCost;

  // Income calculations
  const grossMonthlyRent = plannedGFASqFt * estimatedMonthlyRentPerSqFt;
  const potentialGrossAnnualIncome = grossMonthlyRent * 12;
  const occupancyFactor = Math.min(100, Math.max(0, occupancyRatePercent)) / 100;
  const effectiveGrossAnnualIncome = potentialGrossAnnualIncome * occupancyFactor;

  const operatingExpenseFactor = Math.min(100, Math.max(0, annualOperatingExpensesPercent)) / 100;
  const annualOperatingExpenses = effectiveGrossAnnualIncome * operatingExpenseFactor;

  const netOperatingIncomeNOI = Math.max(0, effectiveGrossAnnualIncome - annualOperatingExpenses);

  const capRatePercent =
    totalProjectInvestment > 0 ? (netOperatingIncomeNOI / totalProjectInvestment) * 100 : 0;

  const annualDebtService = totalMonthlyMortgagePayment * 12;
  const annualCashFlow = netOperatingIncomeNOI - annualDebtService;

  const initialEquityInvested = downPaymentAmount + totalDevelopmentCost;
  const cashOnCashReturnPercent =
    initialEquityInvested > 0 ? (annualCashFlow / initialEquityInvested) * 100 : 0;

  const paybackPeriodYears =
    annualCashFlow > 0 ? Math.round((initialEquityInvested / annualCashFlow) * 10) / 10 : 99;

  return {
    downPaymentAmount,
    loanAmount,
    monthlyMortgagePrincipalInterest,
    monthlyPropertyTax,
    monthlyInsurance,
    totalMonthlyMortgagePayment,
    totalDevelopmentCost,
    totalProjectInvestment,
    potentialGrossAnnualIncome,
    effectiveGrossAnnualIncome,
    annualOperatingExpenses,
    netOperatingIncomeNOI,
    capRatePercent,
    annualCashFlow,
    cashOnCashReturnPercent,
    paybackPeriodYears,
  };
}

/**
 * Format Currency Helper
 */
export function formatCurrency(amount: number, symbol: string = "$"): string {
  if (isNaN(amount)) return `${symbol}0`;
  return `${symbol}${amount.toLocaleString("en-US", {
    maximumFractionDigits: 0,
  })}`;
}

export function formatNumber(value: number, decimals: number = 2): string {
  if (isNaN(value)) return "0";
  return value.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
}
