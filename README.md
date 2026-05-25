<div align="center">
<img width="1200" height="475" alt="Nexus.OS Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Nexus.OS — Intelligent Sales & Operations Dashboard

Nexus.OS is a premium, single-page sales operations console engineered with a custom high-contrast, industrial **neo-brutalist design system**. The application delivers real-time analytical calculations, dynamic transactional auditing, and auto-generated natural language strategic intel powered directly by the **Google Gemini 3 Flash API**.

> [!NOTE]
> **🎓 Google AI Professional Certificate Capstone Project**
> This project was developed as a flagship capstone implementation for the **Google AI Professional Certificate** program. It serves as a real-world demonstration of client-side LLM orchestration using the official `@google/genai` SDK, secure client-side API management, responsive responsive UI architectures, and advanced data visualization paradigms.

---

## 🌟 Key Features

*   **⚡ Real-Time Analytics Engine:** Zero-latency statistical processing of transaction values, volumes, average order values (AOV), and inventory velocity.
*   **🧠 Gemini AI Sales Diagnostic:** Integrates the official `@google/genai` SDK client-side to generate dynamic, contextual sales diagnostic summaries based on active search parameters, date range configurations, and metrics.
*   **📊 Premium Data Visualizations:** Custom Recharts charts styled to match the neo-brutalist aesthetic:
    *   *Live Revenue Stream:* Dynamic step-trend area visualization.
    *   *Payment Analysis:* Radial donut chart mapping payment method distribution.
    *   *Product Efficiency Matrix:* Horizontal bar chart isolating the top 5 highest grossing products.
*   **🔍 Granular Filter System:** Multi-parameter searches mapping transaction order numbers, items, date boundaries (`YYYY-MM-DD`), and payment methods in real-time.
*   **📋 Operational Transaction Grid:** Auditing list showcasing raw entries with functional multi-column header sorting algorithms (`▲` / `▼`).
*   **📱 Universal Fluid Responsiveness:** Responsive layout grids (`grid-cols-2 md:grid-cols-4`) and adaptive root containers that stack beautifully on narrow mobile viewports.

---

## 📅 Dataset Profile & Schema

The application is fully powered by a production-style retail dataset mapping transactions over a two-month cycle (**August 15, 2025 – October 07, 2025**). This dataset represents raw transactional ledger entries, capturing precise price points, dates, and consumer payment preferences.

### Core Order Schema
```typescript
export interface Order {
  orderNumber: string;                         // Unique receipt ID (e.g., 'TT-1001')
  product: string;                             // Name of the apparel item
  price: number;                               // Unit retail price in USD
  date: string;                                // ISO date format ('YYYY-MM-DD')
  paymentMethod: 'Credit Card' | 'Debit Card' | 'eWallet' | 'Cash';
}
```

### Dataset Summary Metrics
*   **Total Transactions:** 120 orders (TT-1001 through TT-1098)
*   **Date Window:** 2025-08-15 to 2025-10-07
*   **Unique Inventory SKUs:** 12 apparel products
*   **Accepted Payment Instruments:** Credit Card, Debit Card, eWallet, Cash

### Inventory Product Range & Pricing Matrix
| Product Item | Unit Price (USD) | Product Item | Unit Price (USD) |
| :--- | :--- | :--- | :--- |
| **Premium Tailored Trousers** | $175.00 | **Striped Seersucker Trousers** | $95.00 |
| **Tailored Wool Dress Trousers** | $145.00 | **Drawstring Linen Trousers** | $92.00 |
| **Classic Denim Overalls** | $115.00 | **Slim-Fit Denim Jeans** | $88.00 |
| **Flannel-Lined Canvas Work Pants** | $98.00 | **Relaxed Fit Corduroy Trousers** | $85.00 |
| **Double-Pleated Khaki Trousers** | $82.00 | **Classic Fit Chinos** | $78.00 |
| **Technical Performance Joggers** | $75.00 | **Multi-Pocket Cargo Shorts** | $58.00 |

<details>
<summary>🔍 Expand to View Complete Transactional Ledger</summary>

| Order Number | Product Item | Price | Transaction Date | Payment Method |
| :--- | :--- | :--- | :--- | :--- |
| TT-1001 | Slim-Fit Denim Jeans | $88.00 | 2025-08-15 | Credit Card |
| TT-1001 | Technical Performance Joggers | $75.00 | 2025-08-15 | Credit Card |
| TT-1002 | Classic Fit Chinos | $78.00 | 2025-08-15 | eWallet |
| TT-1003 | Flannel-Lined Canvas Work Pants | $98.00 | 2025-08-16 | Cash |
| TT-1004 | Double-Pleated Khaki Trousers | $82.00 | 2025-08-16 | Credit Card |
| TT-1005 | Relaxed Fit Corduroy Trousers | $85.00 | 2025-08-17 | Debit Card |
| TT-1005 | Multi-Pocket Cargo Shorts | $58.00 | 2025-08-17 | eWallet |
| TT-1006 | Premium Tailored Trousers | $175.00 | 2025-08-18 | Credit Card |
| TT-1007 | Classic Denim Overalls | $115.00 | 2025-08-18 | eWallet |
| TT-1008 | Drawstring Linen Trousers | $92.00 | 2025-08-19 | Debit Card |
| TT-1009 | Slim-Fit Denim Jeans | $88.00 | 2025-08-19 | Credit Card |
| TT-1009 | Classic Fit Chinos | $78.00 | 2025-08-19 | Cash |
| TT-1010 | Tailored Wool Dress Trousers | $145.00 | 2025-08-20 | Cash |
| TT-1011 | Technical Performance Joggers | $75.00 | 2025-08-20 | eWallet |
| TT-1012 | Multi-Pocket Cargo Shorts | $58.00 | 2025-08-21 | Cash |
| TT-1013 | Striped Seersucker Trousers | $95.00 | 2025-08-21 | Debit Card |
| TT-1014 | Slim-Fit Denim Jeans | $88.00 | 2025-08-22 | Debit Card |
| TT-1015 | Flannel-Lined Canvas Work Pants | $98.00 | 2025-08-22 | eWallet |
| TT-1015 | Classic Fit Chinos | $78.00 | 2025-08-22 | Debit Card |
| TT-1016 | Drawstring Linen Trousers | $92.00 | 2025-08-23 | Credit Card |
| TT-1017 | Premium Tailored Trousers | $175.00 | 2025-08-24 | Credit Card |
| TT-1018 | Double-Pleated Khaki Trousers | $82.00 | 2025-08-24 | Cash |
| TT-1018 | Relaxed Fit Corduroy Trousers | $85.00 | 2025-08-24 | Cash |
| TT-1019 | Technical Performance Joggers | $75.00 | 2025-08-25 | Debit Card |
| TT-1020 | Classic Denim Overalls | $115.00 | 2025-08-25 | Credit Card |
| TT-1021 | Multi-Pocket Cargo Shorts | $58.00 | 2025-08-26 | Credit Card |
| TT-1022 | Classic Fit Chinos | $78.00 | 2025-08-26 | Debit Card |
| TT-1023 | Slim-Fit Denim Jeans | $88.00 | 2025-08-27 | Debit Card |
| TT-1024 | Tailored Wool Dress Trousers | $145.00 | 2025-08-27 | eWallet |
| TT-1025 | Flannel-Lined Canvas Work Pants | $98.00 | 2025-08-28 | eWallet |
| TT-1025 | Multi-Pocket Cargo Shorts | $58.00 | 2025-08-28 | Debit Card |
| TT-1026 | Drawstring Linen Trousers | $92.00 | 2025-08-29 | Debit Card |
| TT-1027 | Striped Seersucker Trousers | $95.00 | 2025-08-29 | Credit Card |
| TT-1028 | Relaxed Fit Corduroy Trousers | $85.00 | 2025-08-30 | eWallet |
| TT-1029 | Premium Tailored Trousers | $175.00 | 2025-08-30 | Debit Card |
| TT-1029 | Classic Fit Chinos | $78.00 | 2025-08-30 | Debit Card |
| TT-1030 | Technical Performance Joggers | $75.00 | 2025-08-31 | Credit Card |
| TT-1031 | Slim-Fit Denim Jeans | $88.00 | 2025-09-01 | eWallet |
| TT-1032 | Double-Pleated Khaki Trousers | $82.00 | 2025-09-01 | Credit Card |
| TT-1033 | Classic Denim Overalls | $115.00 | 2025-09-02 | eWallet |
| TT-1034 | Flannel-Lined Canvas Work Pants | $98.00 | 2025-09-02 | Cash |
| TT-1034 | Classic Fit Chinos | $78.00 | 2025-09-02 | Cash |
| TT-1035 | Multi-Pocket Cargo Shorts | $58.00 | 2025-09-03 | Debit Card |
| TT-1036 | Drawstring Linen Trousers | $92.00 | 2025-09-03 | Credit Card |
| TT-1037 | Tailored Wool Dress Trousers | $145.00 | 2025-09-04 | Debit Card |
| TT-1038 | Striped Seersucker Trousers | $95.00 | 2025-09-04 | eWallet |
| TT-1039 | Technical Performance Joggers | $75.00 | 2025-09-05 | Cash |
| TT-1040 | Slim-Fit Denim Jeans | $88.00 | 2025-09-05 | Debit Card |
| TT-1040 | Relaxed Fit Corduroy Trousers | $85.00 | 2025-09-05 | eWallet |
| TT-1041 | Classic Fit Chinos | $78.00 | 2025-09-06 | Cash |
| TT-1042 | Premium Tailored Trousers | $175.00 | 2025-09-06 | Credit Card |
| TT-1043 | Flannel-Lined Canvas Work Pants | $98.00 | 2025-09-07 | Credit Card |
| TT-1044 | Double-Pleated Khaki Trousers | $82.00 | 2025-09-08 | Cash |
| TT-1045 | Multi-Pocket Cargo Shorts | $58.00 | 2025-09-08 | eWallet |
| TT-1046 | Classic Denim Overalls | $115.00 | 2025-09-09 | Cash |
| TT-1047 | Tailored Wool Dress Trousers | $145.00 | 2025-09-09 | eWallet |
| TT-1047 | Classic Fit Chinos | $78.00 | 2025-09-09 | Cash |
| TT-1048 | Drawstring Linen Trousers | $92.00 | 2025-09-10 | Credit Card |
| TT-1049 | Slim-Fit Denim Jeans | $88.00 | 2025-09-10 | Cash |
| TT-1050 | Technical Performance Joggers | $75.00 | 2025-09-11 | Debit Card |
| TT-1051 | Striped Seersucker Trousers | $95.00 | 2025-09-12 | Debit Card |
| TT-1052 | Relaxed Fit Corduroy Trousers | $85.00 | 2025-09-12 | eWallet |
| TT-1053 | Premium Tailored Trousers | $175.00 | 2025-09-13 | eWallet |
| TT-1054 | Flannel-Lined Canvas Work Pants | $98.00 | 2025-09-13 | Cash |
| TT-1054 | Multi-Pocket Cargo Shorts | $58.00 | 2025-09-13 | Credit Card |
| TT-1055 | Double-Pleated Khaki Trousers | $82.00 | 2025-09-14 | eWallet |
| TT-1056 | Classic Fit Chinos | $78.00 | 2025-09-14 | Debit Card |
| TT-1057 | Slim-Fit Denim Jeans | $88.00 | 2025-09-15 | eWallet |
| TT-1058 | Classic Denim Overalls | $115.00 | 2025-09-16 | Debit Card |
| TT-1059 | Drawstring Linen Trousers | $92.00 | 2025-09-16 | Debit Card |
| TT-1059 | Technical Performance Joggers | $75.00 | 2025-09-16 | Debit Card |
| TT-1060 | Tailored Wool Dress Trousers | $145.00 | 2025-09-17 | Cash |
| TT-1061 | Striped Seersucker Trousers | $95.00 | 2025-09-17 | Credit Card |
| TT-1062 | Relaxed Fit Corduroy Trousers | $85.00 | 2025-09-18 | eWallet |
| TT-1063 | Premium Tailored Trousers | $175.00 | 2025-09-18 | Credit Card |
| TT-1064 | Slim-Fit Denim Jeans | $88.00 | 2025-09-19 | Credit Card |
| TT-1065 | Flannel-Lined Canvas Work Pants | $98.00 | 2025-09-19 | eWallet |
| TT-1065 | Classic Fit Chinos | $78.00 | 2025-09-19 | eWallet |
| TT-1066 | Double-Pleated Khaki Trousers | $82.00 | 2025-09-20 | eWallet |
| TT-1067 | Multi-Pocket Cargo Shorts | $58.00 | 2025-09-21 | eWallet |
| TT-1068 | Technical Performance Joggers | $75.00 | 2025-09-21 | Credit Card |
| TT-1069 | Classic Denim Overalls | $115.00 | 2025-09-22 | eWallet |
| TT-1070 | Drawstring Linen Trousers | $92.00 | 2025-09-22 | Cash |
| TT-1071 | Tailored Wool Dress Trousers | $145.00 | 2025-09-23 | Credit Card |
| TT-1072 | Slim-Fit Denim Jeans | $88.00 | 2025-09-23 | eWallet |
| TT-1072 | Striped Seersucker Trousers | $95.00 | 2025-09-23 | eWallet |
| TT-1073 | Relaxed Fit Corduroy Trousers | $85.00 | 2025-09-24 | Credit Card |
| TT-1074 | Classic Fit Chinos | $78.00 | 2025-09-24 | Debit Card |
| TT-1075 | Premium Tailored Trousers | $175.00 | 2025-09-25 | Cash |
| TT-1076 | Flannel-Lined Canvas Work Pants | $98.00 | 2025-09-26 | Cash |
| TT-1077 | Double-Pleated Khaki Trousers | $82.00 | 2025-09-26 | Cash |
| TT-1078 | Multi-Pocket Cargo Shorts | $58.00 | 2025-09-27 | Cash |
| TT-1079 | Technical Performance Joggers | $75.00 | 2025-09-27 | Debit Card |
| TT-1079 | Drawstring Linen Trousers | $92.00 | 2025-09-27 | Cash |
| TT-1080 | Classic Denim Overalls | $115.00 | 2025-09-28 | Debit Card |
| TT-1081 | Tailored Wool Dress Trousers | $145.00 | 2025-09-28 | Cash |
| TT-1082 | Slim-Fit Denim Jeans | $88.00 | 2025-09-29 | Cash |
| TT-1083 | Striped Seersucker Trousers | $95.00 | 2025-09-29 | eWallet |
| TT-1084 | Relaxed Fit Corduroy Trousers | $85.00 | 2025-09-30 | eWallet |
| TT-1084 | Classic Fit Chinos | $78.00 | 2025-09-30 | Debit Card |
| TT-1085 | Premium Tailored Trousers | $175.00 | 2025-10-01 | Credit Card |
| TT-1086 | Double-Pleated Khaki Trousers | $82.00 | 2025-10-01 | Credit Card |
| TT-1087 | Flannel-Lined Canvas Work Pants | $98.00 | 2025-10-02 | eWallet |
| TT-1088 | Technical Performance Joggers | $75.00 | 2025-10-02 | Cash |
| TT-1089 | Multi-Pocket Cargo Shorts | $58.00 | 2025-10-03 | Credit Card |
| TT-1090 | Drawstring Linen Trousers | $92.00 | 2025-10-03 | Credit Card |
| TT-1091 | Classic Denim Overalls | $115.00 | 2025-10-04 | Cash |
| TT-1092 | Tailored Wool Dress Trousers | $145.00 | 2025-10-04 | Cash |
| TT-1092 | Classic Fit Chinos | $78.00 | 2025-10-04 | Debit Card |
| TT-1093 | Slim-Fit Denim Jeans | $88.00 | 2025-10-05 | Debit Card |
| TT-1094 | Striped Seersucker Trousers | $95.00 | 2025-10-05 | Cash |
| TT-1095 | Relaxed Fit Corduroy Trousers | $85.00 | 2025-10-06 | eWallet |
| TT-1096 | Premium Tailored Trousers | $175.00 | 2025-10-06 | Cash |
| TT-1097 | Flannel-Lined Canvas Work Pants | $98.00 | 2025-10-07 | Credit Card |
| TT-1097 | Slim-Fit Denim Jeans | $88.00 | 2025-10-07 | Debit Card |
| TT-1098 | Double-Pleated Khaki Trousers | $82.00 | 2025-10-07 | eWallet |

</details>

---

## 🏗️ Architecture & Component Design

The codebase follows a highly modular layout with decoupled component states managed by React:

```
src/
├── components/
│   ├── AISalesDiagnostic.tsx  # Gemini SDK integration and AI panel UI
│   ├── ControlsBar.tsx        # Filters, date range controls, and reset states
│   ├── Header.tsx             # Global layout banner and database search input
│   ├── KPIGrid.tsx            # Statistical Metrics grid cards
│   ├── OrdersTable.tsx        # Responsive transaction list with clickable headers
│   └── Sidebar.tsx            # View state controller (Dashboard vs Table)
├── lib/
│   └── utils.ts               # Core helpers (currency formatting, class merging)
├── App.tsx                    # Main layout shell and Recharts engines
├── data.ts                    # Transactional database array
├── types.ts                   # Core interfaces and types
├── index.css                  # Brutalist styles and Google Font integrations
└── main.tsx                   # StrictMode mount orchestrator
```

---

## 📊 Data Flow & Visual Architecture

The application processes the transactional database dynamically through optimized `useMemo` hooks, converting live data streams into rich chart geometries:

```mermaid
graph TD
    A[data.ts: Raw Order ledger] --> B(useMemo: Active filters applied)
    B --> C[Filtered Order Array]
    
    C --> D(KPIGrid: Reducer stats)
    D --> D1[Total Revenue / Vol / AOV / Top Product]
    
    C --> E(Area Chart: Live Revenue)
    E --> E1[Daily Accumulated chronological sums]
    
    C --> F(Pie Chart: Payment Share)
    F --> F1[Categorized volume percentage splits]
    
    C --> G(Bar Chart: Product Matrix)
    G --> G1[Revenue sums mapped by item - Top 5 Desc]
    
    C --> H(AI Telemetry Panel)
    H --> H1[Gemini 3 Flash prompt compiler]
```

### 📈 Chart Data Transformations

1.  **Live Revenue Stream (Area Chart):** Accumulates the revenue (`price`) for each distinct day (`date`) present in the filtered transactions, then sorts the dates chronologically. The chart renders using the brutalist step style (`type="stepAfter"`) to illustrate day-over-day cash flows clearly.
2.  **Payment Analysis (Donut Pie Chart):** Groups the filtered transactions by `paymentMethod` and counts the volume of transactions for each method (Credit Card, Debit Card, eWallet, Cash) to show transaction method share.
3.  **Product Efficiency Matrix (Horizontal Bar Chart):** Accumulates the total revenue (`price`) generated by each distinct `product` type, sorts them descending, and takes the top 5 highest grossing products to show efficiency.
4.  **AI Sales Diagnostic (Gemini):** Takes the computed summary metrics (Total Revenue, Volume, AOV, Top Selling Product) along with active filter states and date range contexts, feeds it dynamically to the Gemini 3 Flash model, and renders the natural-language strategic summary.

---

## 🚀 Local Installation & Execution

### Prerequisites
Make sure you have **Node.js** (v18+) installed on your machine.

1.  **Clone the Repository & Navigate to Workspace:**
    ```bash
    cd nexus-sales-dashboard
    ```

2.  **Install Dependencies:**
    ```bash
    npm install
    ```

3.  **Configure Environment Secrets:**
    Create a secure `.env` file in the project's root folder:
    ```env
    GEMINI_API_KEY="YOUR_GOOGLE_GEMINI_API_KEY"
    APP_URL="http://localhost:3000"
    ```
    *Note: The applet securely consumes this key on the local dev server using Vite's internal loader configuration.*

4.  **Launch the Development Server:**
    ```bash
    npm run dev
    ```
    The console will boot on [http://localhost:3000](http://localhost:3000).

5.  **Run Build Check Linting:**
    Verify the TypeScript build:
    ```bash
    npm run lint
    ```
