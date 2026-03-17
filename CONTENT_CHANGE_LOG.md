# Content Change Log

**Date:** 2026-03-13

## Version 1.1.0 - Pan-India Data Verification

### 1. Stamp Duty Data (`src/data/stampDutyData.json`)

Major updates to align with 2025 rates and female concessions.

| State | Male | Female | Reg Fee | Cap | Reason |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Tamil Nadu** | 7% | 7% | **4%** | None | Registration fee increased to 4%. |
| **Telangana** | **7%** | **7%** | 0.5% | None | Added 1.5% Transfer Duty to base rate. |
| **Andhra Pradesh** | **6.5%** | **6.5%** | 1% | None | Added 1.5% Transfer Duty. |
| **Kerala** | 8% | 8% | **2%** | None | Registration fee is 2%. |
| **Punjab** | 6% | **3%** | 1% | None | Verified 3% concession for women. |
| **Haryana** | 7% | 5% | 1% | **50k** | Added Cap of ₹50,000. |
| **Gujarat** | 4.9% | **3.9%** | 1% | None | Verified 1% concession. |
| **West Bengal** | **7%** | **7%** | 1.1% | None | Updated to Urban rates (>40L). |
| **Karnataka** | 5% | 5% | 1% | None | Removed Cap (Flat 1%). |

### 2. Construction Cost Data (`src/data/constructionData.json`)

Updated cost ranges (per sq ft) for Top 8 Metros based on 2025 market analysis.

| City | Old Range | New Range | Trend |
| :--- | :--- | :--- | :--- |
| **Mumbai** | 2000-3500 | **2500-4500** | Significant Increase |
| **Delhi** | 1900-3200 | **2200-3500** | Moderate Increase |
| **Bengaluru** | 1800-2800 | **1800-3000** | Stable Upper Limit |
| **Chennai** | 1700-2500 | **1900-3200** | Moderate Increase |
| **Hyderabad** | 1650-2400 | **1900-3000** | Moderate Increase |
| **Kolkata** | 1400-2100 | **1800-2600** | Significant Increase |
| **Pune** | 1600-2300 | **1700-2600** | Moderate Increase |
| **Ahmedabad** | 1500-2200 | **1600-2500** | Moderate Increase |

### Verification

*   **Verified by:** Trae (AI Assistant)
*   **Sources:** State IGR Websites, 99acres, MagicBricks, BigBloc, TimesProperty.
*   **Method:** Cross-referenced multiple independent sources for 2024-2025 period.
