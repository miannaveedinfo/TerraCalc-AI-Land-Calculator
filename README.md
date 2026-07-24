# TerraCalc AI — Intelligent Land Calculator & Property Assistant 🏞️📐✨

> **Final University Capstone Project**  
> *Department of Civil Engineering & Computer Science*  
> **Grade Target:** A+ (End-to-End AI Web Application)

---

## 🌐 Live Production Application
**Live URL:** [https://ai-land-calculator-property-assistant.ai.studio](https://ai-land-calculator-property-assistant.ai.studio)

---

## 📌 Problem Statement

Real estate surveyors, urban planners, civil engineers, and land buyers face critical inefficiencies due to:
1. **Regional Unit Discrepancies**: Inconsistent measurement units across jurisdictions (e.g., converting South Asian **Marla** and **Kanal** to international **Acres**, **Hectares**, and **Square Feet**).
2. **Irregular Land Geometries**: Difficulty in accurately computing land areas for non-rectangular or multi-sided irregular plots without complex GIS desktop software.
3. **Zoning & Building Yield Ambiguity**: Lack of instant calculation for Setbacks, Floor Area Ratio (**FAR**), and maximum allowable Gross Floor Area (**GFA**).
4. **Opaque Valuation & Financial Planning**: Delayed financial feasibility assessments for land acquisition mortgages, Cap Rates, and ROI.

**TerraCalc AI** solves this by unifying mathematical land geometry engines, an interactive vector GIS canvas, urban zoning algorithms, mortgage debt forecasters, and an **Automated Valuation Model (AVM) powered by Google's Gemini 3.6 Flash AI**.

---

## ✨ Complete Feature Matrix

### 1. 📐 Multi-Shape Land Geometry Engine
- **Rectangle / Square**: Length × Width perimeter and area.
- **Trapezoid**: Parallel bases + perpendicular depth.
- **Triangle (Heron's Theorem)**: Calculates irregular 3-sided plots with strict triangle inequality validation:
  $$s = \frac{a + b + c}{2}, \quad \text{Area} = \sqrt{s(s-a)(s-b)(s-c)}$$
- **4-Sided Irregular Quadrilateral**: Solves non-parallel 4-side plots using a diagonal bisector.
- **Instant Unit Conversion Matrix**: Converts land measurements dynamically across 8 real estate units:
  - Square Feet ($ft^2$)
  - Square Meters ($m^2$)
  - Acres ($1 \text{ Acre} = 43,560 \text{ sq ft}$)
  - Hectares ($ha$)
  - Marla ($1 \text{ Marla} = 272.25 \text{ sq ft}$)
  - Kanal ($1 \text{ Kanal} = 20 \text{ Marla} = 5,445 \text{ sq ft}$)
  - Square Yards ($yd^2$)
  - Square Rods

### 2. 🗺️ Interactive GIS Polygon Boundary Mapper
- **HTML5 Vector Canvas**: Click to drop custom boundary vertices directly on a grid viewport.
- **Shoelace Polygon Algorithm**: Computes exact enclosed spatial area for $N$-sided polygons:
  $$\text{Area} = \frac{1}{2} \left| \sum_{i=1}^{n} (x_i y_{i+1} - x_{i+1} y_i) \right|$$
- Drag-and-drop vertices, snap-to-grid controls, customizable map scale factors ($ft/px$), and preset land plot geometries.

### 3. 🏢 Urban Planning Zoning, Setback & FAR Yield Estimator
- Computes buildable footprint after deducting **Front, Rear, and Side Setbacks**.
- Calculates allowable **Floor Area Ratio (FAR)** cap, recommended floor height stack, open space ratio percentage, and required parking bay capacity.
- **3D Extruded Building Envelope Visualizer** showing buildable boundary vs setbacks.

### 4. 📈 Land Mortgage & Financial Investment ROI Forecaster
- **Mortgage Debt Calculator**: Monthly Principal & Interest ($P\&I$), Property Taxes, and Insurance ($PITI$).
- **Investment Metrics**: Net Operating Income (**NOI**), Capitalization Rate (**Cap Rate %**), Cash-on-Cash Return (**CoC %**), and Payback Horizon (Years).

### 5. 🤖 Automated Valuation Model (AVM) Powered by Gemini 3.6 Flash
- Generates comprehensive real estate appraisal reports including:
  - Estimated Valuation Range & Market Price per Sq Ft
  - Feasibility Score Gauge ($0-100\%$)
  - Recommended Highest-and-Best-Use Strategy
  - Strategic 5-Step Development Roadmap
  - Risk Mitigation Matrix
  - Printable PDF Report generation

### 6. 💬 TerraBot AI Assistant
- Interactive AI property consultation chatbot with prompt recommendations, real-time streaming, and property context awareness.

### 7. 🗄️ Saved Portfolio Database & Comparative Matrix
- Persistent LocalStorage database with search, filter, CSV/JSON export, and side-by-side comparison for up to 3 land plots.

### 8. 🔐 User Authentication & Academic Profiles
- Form-validated Registration, Sign In, and Guest Evaluator mode with password strength validation and role selection.

---

## 🧠 AI Feature Explanation & System Prompt

The AI Valuation Model utilizes Google's official `@google/genai` TypeScript SDK executing **server-side** on Express using `gemini-3.6-flash`.

### Server-Side Integration (`server.ts`):
```typescript
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: { "User-Agent": "aistudio-build" },
  },
});
```

### System Prompt:
```text
You are TerraCalc AI, an authoritative, data-driven real estate land surveyor and investment analyst.
Analyze land size, topography, current zoning class, access road width, and proposed usage.

Return a structured JSON report with:
- estimatedValuationLow (number)
- estimatedValuationHigh (number)
- currencySymbol (string)
- pricePerUnitText (string)
- feasibilityScore (integer 0-100)
- marketOutlook (string)
- zoningCompliance (string)
- recommendedUse (string)
- developmentStrategy (array of strings)
- risksAndMitigations (array of objects { risk, mitigation })
- financialHighlights (object { estimatedBuildCost, projectedGFA, estimatedROI, paybackPeriodYears })
- summaryNarrative (string)
```

---

## 🛠️ Technology Stack

| Category | Technologies |
| :--- | :--- |
| **Frontend Framework** | React 19, TypeScript, Vite 6 |
| **Styling & UI** | Tailwind CSS v4, Lucide React Icons, Motion |
| **Backend Framework** | Node.js, Express v4, TSX, ESBuild |
| **AI Integration** | Google `@google/genai` SDK (`gemini-3.6-flash`) |
| **Data Visualization** | HTML5 Canvas API, SVG Vector Diagrams |
| **Deployment** | Vercel, Google Cloud Run, GitHub Actions |

---

## 🚀 Local Installation & Setup

### Prerequisites
- Node.js >= 18.0.0
- npm >= 9.0.0

### Step-by-Step Instructions

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/your-username/ai-land-calculator-property-assistant.git
   cd ai-land-calculator-property-assistant
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory (based on `.env.example`):
   ```env
   GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
   PORT=3000
   ```

4. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:3000`.

5. **Build for Production**:
   ```bash
   npm run build
   npm start
   ```

---

## 📦 Deployment Instructions

### Deploying to Vercel
1. Push your code to a GitHub repository.
2. Import the repository in [Vercel Dashboard](https://vercel.com).
3. Set Environment Variable: `GEMINI_API_KEY`.
4. Click **Deploy**. Vercel will build the frontend and serve the Express serverless API routes using `vercel.json`.

---

## 📸 Screenshots & UI Placeholders

### Screenshot 1: Interactive Land Geometry Calculator
![Screenshot 1: Land Geometry Engine](https://placehold.co/800x450/0f172a/10b981?text=TerraCalc+AI+-+Land+Geometry+Engine)
*Figure 1: Multi-shape land area calculator showing real-time vector shape diagrams, Heron's formula calculations, and unit breakdown matrix.*

### Screenshot 2: GIS Polygon Boundary Mapper
![Screenshot 2: GIS Boundary Mapper](https://placehold.co/800x450/0f172a/38bdf8?text=TerraCalc+AI+-+GIS+Polygon+Mapper)
*Figure 2: Vector HTML5 canvas allowing users to place vertices, adjust map scale factor, and calculate acreage via the Shoelace formula.*

### Screenshot 3: AI Valuation Model (AVM) Report & TerraBot Chat
![Screenshot 3: AI Valuation Report](https://placehold.co/800x450/0f172a/f59e0b?text=TerraCalc+AI+-+Gemini+Valuation+Report)
*Figure 3: Automated Valuation Report generated by Gemini 3.6 Flash featuring appraisal price ranges, feasibility score gauge, and TerraBot AI chat assistant.*

---

## 🎓 Academic License & Credits
Developed as a Final University Capstone Project. Distributed under the Apache 2.0 License.
