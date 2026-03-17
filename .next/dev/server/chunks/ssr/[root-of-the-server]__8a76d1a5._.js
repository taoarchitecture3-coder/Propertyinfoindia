module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/src/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/src/data/constructionData.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v(JSON.parse("{\"last_updated\":\"2026-03\",\"cities\":[{\"city\":\"Pune\",\"state\":\"Maharashtra\",\"cost_low\":1800,\"cost_high\":2500,\"avg_cost\":2150,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"high\",\"sources\":[\"Bajaj Finserv Construction Cost Guide\",\"NoBroker Construction Cost Pune\"],\"last_verified\":\"2026-03\"},{\"city\":\"Mumbai\",\"state\":\"Maharashtra\",\"cost_low\":2700,\"cost_high\":4300,\"avg_cost\":3500,\"material_percent\":64,\"labor_percent\":36,\"confidence\":\"high\",\"sources\":[\"ConstructionEstimatorIndia Mumbai\",\"MemberOfArchitecture Mumbai Construction Guide\"],\"last_verified\":\"2026-03\"},{\"city\":\"Bengaluru\",\"state\":\"Karnataka\",\"cost_low\":1850,\"cost_high\":2550,\"avg_cost\":2200,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"high\",\"sources\":[\"Bajaj Finserv Bengaluru Construction Cost\",\"NoBroker Bengaluru Construction Guide\"],\"last_verified\":\"2026-03\"},{\"city\":\"Chennai\",\"state\":\"Tamil Nadu\",\"cost_low\":2100,\"cost_high\":3000,\"avg_cost\":2550,\"material_percent\":67,\"labor_percent\":33,\"confidence\":\"high\",\"sources\":[\"Impact Homes Chennai Construction Guide\",\"Bajaj Finserv Chennai Cost Guide\"],\"last_verified\":\"2026-03\"},{\"city\":\"Delhi\",\"state\":\"Delhi\",\"cost_low\":2200,\"cost_high\":3300,\"avg_cost\":2750,\"material_percent\":64,\"labor_percent\":36,\"confidence\":\"high\",\"sources\":[\"Bajaj Finserv Delhi Construction Cost\",\"ConstructionEstimatorIndia Delhi\"],\"last_verified\":\"2026-03\"},{\"city\":\"Hyderabad\",\"state\":\"Telangana\",\"cost_low\":1700,\"cost_high\":2800,\"avg_cost\":2450,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"high\",\"sources\":[\"NoBroker Hyderabad Construction Guide\"],\"last_verified\":\"2026-03\"},{\"city\":\"Ahmedabad\",\"state\":\"Gujarat\",\"cost_low\":1500,\"cost_high\":2600,\"avg_cost\":2050,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"high\",\"sources\":[\"NoBroker Ahmedabad Construction Cost\"],\"last_verified\":\"2026-03\"},{\"city\":\"Kolkata\",\"state\":\"West Bengal\",\"cost_low\":1600,\"cost_high\":2800,\"avg_cost\":2200,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"sources\":[\"SquareYards Construction Cost Kolkata\"],\"last_verified\":\"2026-03\"},{\"city\":\"Surat\",\"state\":\"Gujarat\",\"cost_low\":1400,\"cost_high\":2200,\"avg_cost\":1800,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"sources\":[\"Property.TodayPriceRates Surat\"],\"last_verified\":\"2026-03\"},{\"city\":\"Pimpri-Chinchwad\",\"state\":\"Maharashtra\",\"cost_low\":1600,\"cost_high\":2200,\"avg_cost\":1900,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"sources\":[\"Regional Maharashtra Contractor Estimates\"],\"last_verified\":\"2026-03\"},{\"city\":\"Jaipur\",\"state\":\"Rajasthan\",\"cost_low\":1400,\"cost_high\":2200,\"avg_cost\":1800,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"sources\":[\"ConstructionEstimatorIndia Jaipur\"],\"last_verified\":\"2026-03\"},{\"city\":\"Lucknow\",\"state\":\"Uttar Pradesh\",\"cost_low\":1300,\"cost_high\":2100,\"avg_cost\":1700,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"sources\":[\"ConstructionEstimatorIndia Lucknow\"],\"last_verified\":\"2026-03\"},{\"city\":\"Bhopal\",\"state\":\"Madhya Pradesh\",\"cost_low\":1400,\"cost_high\":1850,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"sources\":[\"Regional Builder Estimates\"],\"last_verified\":\"2026-03\"},{\"city\":\"Nagpur\",\"state\":\"Maharashtra\",\"cost_low\":1500,\"cost_high\":2050,\"avg_cost\":1775,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"sources\":[\"Regional Maharashtra Construction Estimates\"],\"last_verified\":\"2026-03\"},{\"city\":\"Indore\",\"state\":\"Madhya Pradesh\",\"cost_low\":1500,\"cost_high\":1950,\"avg_cost\":1725,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"sources\":[\"Regional Madhya Pradesh Estimates\"],\"last_verified\":\"2026-03\"},{\"city\":\"Thane\",\"state\":\"Maharashtra\",\"cost_low\":2100,\"cost_high\":2800,\"avg_cost\":2450,\"material_percent\":64,\"labor_percent\":36,\"confidence\":\"high\",\"sources\":[\"Mumbai Metropolitan Contractor Benchmarks\",\"ConstructionEstimatorIndia\"],\"last_verified\":\"2026-03\"},{\"city\":\"Visakhapatnam\",\"state\":\"Andhra Pradesh\",\"cost_low\":1500,\"cost_high\":2150,\"avg_cost\":1825,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"sources\":[\"Regional Builder Cost Reports\",\"Andhra Contractor Estimates\"],\"last_verified\":\"2026-03\"},{\"city\":\"Coimbatore\",\"state\":\"Tamil Nadu\",\"cost_low\":1750,\"cost_high\":2150,\"avg_cost\":1950,\"material_percent\":67,\"labor_percent\":33,\"confidence\":\"medium\",\"sources\":[\"Tamil Nadu Builder Guides\"],\"last_verified\":\"2026-03\"},{\"city\":\"Patna\",\"state\":\"Bihar\",\"cost_low\":1500,\"cost_high\":1950,\"avg_cost\":1725,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"sources\":[\"Regional Construction Guides\"],\"last_verified\":\"2026-03\"},{\"city\":\"Vadodara\",\"state\":\"Gujarat\",\"cost_low\":1500,\"cost_high\":1900,\"avg_cost\":1700,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"sources\":[\"Gujarat Contractor Estimates\"],\"last_verified\":\"2026-03\"},{\"city\":\"Ghaziabad\",\"state\":\"Uttar Pradesh\",\"cost_low\":1700,\"cost_high\":2300,\"avg_cost\":2000,\"material_percent\":64,\"labor_percent\":36,\"confidence\":\"medium\",\"sources\":[\"NCR Construction Guides\"],\"last_verified\":\"2026-03\"},{\"city\":\"Ludhiana\",\"state\":\"Punjab\",\"cost_low\":1650,\"cost_high\":2050,\"avg_cost\":1850,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"sources\":[\"Punjab Builder Reports\"],\"last_verified\":\"2026-03\"},{\"city\":\"Agra\",\"state\":\"Uttar Pradesh\",\"cost_low\":1400,\"cost_high\":1900,\"avg_cost\":1650,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"sources\":[\"UP Contractor Estimates\"],\"last_verified\":\"2026-03\"},{\"city\":\"Nashik\",\"state\":\"Maharashtra\",\"cost_low\":1500,\"cost_high\":2000,\"avg_cost\":1750,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"sources\":[\"Maharashtra Builder Estimates\"],\"last_verified\":\"2026-03\"},{\"city\":\"Faridabad\",\"state\":\"Haryana\",\"cost_low\":1700,\"cost_high\":2200,\"avg_cost\":1950,\"material_percent\":64,\"labor_percent\":36,\"confidence\":\"medium\",\"sources\":[\"NCR Construction Reports\"],\"last_verified\":\"2026-03\"},{\"city\":\"Meerut\",\"state\":\"Uttar Pradesh\",\"cost_low\":1500,\"cost_high\":1900,\"avg_cost\":1700,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"sources\":[\"UP Builder Estimates\"],\"last_verified\":\"2026-03\"},{\"city\":\"Rajkot\",\"state\":\"Gujarat\",\"cost_low\":1500,\"cost_high\":1900,\"avg_cost\":1700,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"sources\":[\"Gujarat Construction Guides\"],\"last_verified\":\"2026-03\"},{\"city\":\"Kalyan-Dombivli\",\"state\":\"Maharashtra\",\"cost_low\":2000,\"cost_high\":2400,\"avg_cost\":2200,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"sources\":[\"Mumbai Metropolitan Builder Data\"],\"last_verified\":\"2026-03\"},{\"city\":\"Vasai-Virar\",\"state\":\"Maharashtra\",\"cost_low\":1900,\"cost_high\":2300,\"avg_cost\":2100,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"sources\":[\"Mumbai Region Construction Estimates\"],\"last_verified\":\"2026-03\"},{\"city\":\"Varanasi\",\"state\":\"Uttar Pradesh\",\"cost_low\":1500,\"cost_high\":2050,\"avg_cost\":1775,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"sources\":[\"UP Construction Market Reports\"],\"last_verified\":\"2026-03\"},{\"city\":\"Srinagar\",\"state\":\"Jammu and Kashmir\",\"cost_low\":1700,\"cost_high\":2200,\"avg_cost\":1950,\"material_percent\":64,\"labor_percent\":36,\"confidence\":\"medium\",\"sources\":[\"North India Construction Guides\"],\"last_verified\":\"2026-03\"},{\"city\":\"Chhatrapati Sambhajinagar\",\"state\":\"Maharashtra\",\"cost_low\":1450,\"cost_high\":1950,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"sources\":[\"Maharashtra Regional Builders\"],\"last_verified\":\"2026-03\"},{\"city\":\"Dhanbad\",\"state\":\"Jharkhand\",\"cost_low\":1350,\"cost_high\":1750,\"avg_cost\":1550,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"sources\":[\"Eastern India Builder Reports\"],\"last_verified\":\"2026-03\"},{\"city\":\"Amritsar\",\"state\":\"Punjab\",\"cost_low\":1550,\"cost_high\":2000,\"avg_cost\":1775,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"sources\":[\"Punjab Construction Guides\"],\"last_verified\":\"2026-03\"},{\"city\":\"Navi Mumbai\",\"state\":\"Maharashtra\",\"cost_low\":2200,\"cost_high\":2900,\"avg_cost\":2550,\"material_percent\":64,\"labor_percent\":36,\"confidence\":\"high\",\"sources\":[\"Mumbai Region Construction Guides\"],\"last_verified\":\"2026-03\"},{\"city\":\"Allahabad (Prayagraj)\",\"state\":\"Uttar Pradesh\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Ranchi\",\"state\":\"Jharkhand\",\"cost_low\":1450,\"cost_high\":1950,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Howrah\",\"state\":\"West Bengal\",\"cost_low\":1400,\"cost_high\":1900,\"avg_cost\":1650,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Jabalpur\",\"state\":\"Madhya Pradesh\",\"cost_low\":1350,\"cost_high\":1800,\"avg_cost\":1575,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Gwalior\",\"state\":\"Madhya Pradesh\",\"cost_low\":1350,\"cost_high\":1800,\"avg_cost\":1575,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Vijayawada\",\"state\":\"Andhra Pradesh\",\"cost_low\":1550,\"cost_high\":2150,\"avg_cost\":1850,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Jodhpur\",\"state\":\"Rajasthan\",\"cost_low\":1450,\"cost_high\":1950,\"avg_cost\":1700,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Madurai\",\"state\":\"Tamil Nadu\",\"cost_low\":1500,\"cost_high\":2100,\"avg_cost\":1800,\"material_percent\":67,\"labor_percent\":33,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Raipur\",\"state\":\"Chhattisgarh\",\"cost_low\":1400,\"cost_high\":1850,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Kota\",\"state\":\"Rajasthan\",\"cost_low\":1400,\"cost_high\":1850,\"avg_cost\":1625,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Chandigarh\",\"state\":\"Chandigarh\",\"cost_low\":1800,\"cost_high\":2400,\"avg_cost\":2100,\"material_percent\":64,\"labor_percent\":36,\"confidence\":\"high\",\"last_verified\":\"2026-03\"},{\"city\":\"Guwahati\",\"state\":\"Assam\",\"cost_low\":1500,\"cost_high\":2250,\"avg_cost\":1875,\"material_percent\":64,\"labor_percent\":36,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Solapur\",\"state\":\"Maharashtra\",\"cost_low\":1400,\"cost_high\":1850,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Hubli-Dharwad\",\"state\":\"Karnataka\",\"cost_low\":1450,\"cost_high\":1950,\"avg_cost\":1700,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Mysuru\",\"state\":\"Karnataka\",\"cost_low\":1550,\"cost_high\":2150,\"avg_cost\":1850,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Tiruchirappalli\",\"state\":\"Tamil Nadu\",\"cost_low\":1500,\"cost_high\":2000,\"avg_cost\":1750,\"material_percent\":67,\"labor_percent\":33,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Bareilly\",\"state\":\"Uttar Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Aligarh\",\"state\":\"Uttar Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Tiruppur\",\"state\":\"Tamil Nadu\",\"cost_low\":1500,\"cost_high\":2100,\"avg_cost\":1800,\"material_percent\":67,\"labor_percent\":33,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Moradabad\",\"state\":\"Uttar Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Bhubaneswar\",\"state\":\"Odisha\",\"cost_low\":1500,\"cost_high\":2050,\"avg_cost\":1775,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Salem\",\"state\":\"Tamil Nadu\",\"cost_low\":1450,\"cost_high\":2000,\"avg_cost\":1725,\"material_percent\":67,\"labor_percent\":33,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Warangal\",\"state\":\"Telangana\",\"cost_low\":1400,\"cost_high\":1850,\"avg_cost\":1625,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Guntur\",\"state\":\"Andhra Pradesh\",\"cost_low\":1450,\"cost_high\":1950,\"avg_cost\":1700,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Bhiwandi\",\"state\":\"Maharashtra\",\"cost_low\":1500,\"cost_high\":2100,\"avg_cost\":1800,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Saharanpur\",\"state\":\"Uttar Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Gorakhpur\",\"state\":\"Uttar Pradesh\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bikaner\",\"state\":\"Rajasthan\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Amravati\",\"state\":\"Maharashtra\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Noida\",\"state\":\"Uttar Pradesh\",\"cost_low\":1700,\"cost_high\":2600,\"avg_cost\":2150,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Jamshedpur\",\"state\":\"Jharkhand\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bhilai\",\"state\":\"Chhattisgarh\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Cuttack\",\"state\":\"Odisha\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Firozabad\",\"state\":\"Uttar Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Kochi\",\"state\":\"Kerala\",\"cost_low\":1600,\"cost_high\":2400,\"avg_cost\":2000,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Dehradun\",\"state\":\"Uttarakhand\",\"cost_low\":1600,\"cost_high\":2300,\"avg_cost\":1950,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Durgapur\",\"state\":\"West Bengal\",\"cost_low\":1300,\"cost_high\":1850,\"avg_cost\":1575,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Asansol\",\"state\":\"West Bengal\",\"cost_low\":1300,\"cost_high\":1850,\"avg_cost\":1575,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Nanded\",\"state\":\"Maharashtra\",\"cost_low\":1300,\"cost_high\":1850,\"avg_cost\":1575,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Kolhapur\",\"state\":\"Maharashtra\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Ajmer\",\"state\":\"Rajasthan\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Gulbarga\",\"state\":\"Karnataka\",\"cost_low\":1300,\"cost_high\":1850,\"avg_cost\":1575,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Jamnagar\",\"state\":\"Gujarat\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Ujjain\",\"state\":\"Madhya Pradesh\",\"cost_low\":1300,\"cost_high\":1850,\"avg_cost\":1575,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Loni\",\"state\":\"Uttar Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Siliguri\",\"state\":\"West Bengal\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Jhansi\",\"state\":\"Uttar Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Ulhasnagar\",\"state\":\"Maharashtra\",\"cost_low\":1500,\"cost_high\":2100,\"avg_cost\":1800,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Jammu\",\"state\":\"Jammu and Kashmir\",\"cost_low\":1500,\"cost_high\":2100,\"avg_cost\":1800,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Sangli-Miraj & Kupwad\",\"state\":\"Maharashtra\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Mangalore\",\"state\":\"Karnataka\",\"cost_low\":1500,\"cost_high\":2200,\"avg_cost\":1850,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Erode\",\"state\":\"Tamil Nadu\",\"cost_low\":1450,\"cost_high\":2000,\"avg_cost\":1725,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Belgaum\",\"state\":\"Karnataka\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Ambattur\",\"state\":\"Tamil Nadu\",\"cost_low\":1600,\"cost_high\":2300,\"avg_cost\":1950,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Tirunelveli\",\"state\":\"Tamil Nadu\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Malegaon\",\"state\":\"Maharashtra\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Gaya\",\"state\":\"Bihar\",\"cost_low\":1350,\"cost_high\":1850,\"avg_cost\":1600,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Udaipur\",\"state\":\"Rajasthan\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Kakinada\",\"state\":\"Andhra Pradesh\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Davanagere\",\"state\":\"Karnataka\",\"cost_low\":1300,\"cost_high\":1850,\"avg_cost\":1575,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Kozhikode\",\"state\":\"Kerala\",\"cost_low\":1550,\"cost_high\":2250,\"avg_cost\":1900,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Maheshtala\",\"state\":\"West Bengal\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Rajpur Sonarpur\",\"state\":\"West Bengal\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Rajahmundry\",\"state\":\"Andhra Pradesh\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bokaro\",\"state\":\"Jharkhand\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"South Dumdum\",\"state\":\"West Bengal\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bellary\",\"state\":\"Karnataka\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Patiala\",\"state\":\"Punjab\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Gopalpur\",\"state\":\"West Bengal\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Agartala\",\"state\":\"Tripura\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bhagalpur\",\"state\":\"Bihar\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Muzaffarnagar\",\"state\":\"Uttar Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bhatpara\",\"state\":\"West Bengal\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Panihati\",\"state\":\"West Bengal\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Latur\",\"state\":\"Maharashtra\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Dhule\",\"state\":\"Maharashtra\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Tirupati\",\"state\":\"Andhra Pradesh\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Rohtak\",\"state\":\"Haryana\",\"cost_low\":1450,\"cost_high\":2100,\"avg_cost\":1775,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Sagar\",\"state\":\"Madhya Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Korba\",\"state\":\"Chhattisgarh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bhilwara\",\"state\":\"Rajasthan\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Berhampur\",\"state\":\"Odisha\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Muzaffarpur\",\"state\":\"Bihar\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Ahmednagar\",\"state\":\"Maharashtra\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Mathura\",\"state\":\"Uttar Pradesh\",\"cost_low\":1300,\"cost_high\":1850,\"avg_cost\":1575,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Kollam\",\"state\":\"Kerala\",\"cost_low\":1500,\"cost_high\":2200,\"avg_cost\":1850,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Avadi\",\"state\":\"Tamil Nadu\",\"cost_low\":1550,\"cost_high\":2200,\"avg_cost\":1875,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Kadapa\",\"state\":\"Andhra Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Kamarhati\",\"state\":\"West Bengal\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Sambalpur\",\"state\":\"Odisha\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bilaspur\",\"state\":\"Chhattisgarh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Shahjahanpur\",\"state\":\"Uttar Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Satara\",\"state\":\"Maharashtra\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bijapur\",\"state\":\"Karnataka\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Kurnool\",\"state\":\"Andhra Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Rampur\",\"state\":\"Uttar Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Shimoga\",\"state\":\"Karnataka\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Chandrapur\",\"state\":\"Maharashtra\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Junagadh\",\"state\":\"Gujarat\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Thrissur\",\"state\":\"Kerala\",\"cost_low\":1550,\"cost_high\":2200,\"avg_cost\":1875,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Alwar\",\"state\":\"Rajasthan\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bardhaman\",\"state\":\"West Bengal\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Kultali\",\"state\":\"West Bengal\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Nizamabad\",\"state\":\"Telangana\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Parbhani\",\"state\":\"Maharashtra\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Tumkur\",\"state\":\"Karnataka\",\"cost_low\":1300,\"cost_high\":1850,\"avg_cost\":1575,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Khammam\",\"state\":\"Telangana\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Ozhukarai\",\"state\":\"Puducherry\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bihar Sharif\",\"state\":\"Bihar\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Panipat\",\"state\":\"Haryana\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Darbhanga\",\"state\":\"Bihar\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bally\",\"state\":\"West Bengal\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Aizawl\",\"state\":\"Mizoram\",\"cost_low\":1500,\"cost_high\":2200,\"avg_cost\":1850,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Dewas\",\"state\":\"Madhya Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Ichalkaranji\",\"state\":\"Maharashtra\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Karnal\",\"state\":\"Haryana\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bathinda\",\"state\":\"Punjab\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Jalna\",\"state\":\"Maharashtra\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Eluru\",\"state\":\"Andhra Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Barasat\",\"state\":\"West Bengal\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Kirari Suleman Nagar\",\"state\":\"Delhi\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Purnia\",\"state\":\"Bihar\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Satna\",\"state\":\"Madhya Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Mau\",\"state\":\"Uttar Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Sonipat\",\"state\":\"Haryana\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Farrukhabad\",\"state\":\"Uttar Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Durg\",\"state\":\"Chhattisgarh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Imphal\",\"state\":\"Manipur\",\"cost_low\":1500,\"cost_high\":2200,\"avg_cost\":1850,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Ratlam\",\"state\":\"Madhya Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Hapur\",\"state\":\"Uttar Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Arrah\",\"state\":\"Bihar\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Anantapur\",\"state\":\"Andhra Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Karimnagar\",\"state\":\"Telangana\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Etawah\",\"state\":\"Uttar Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Ambarnath\",\"state\":\"Maharashtra\",\"cost_low\":1500,\"cost_high\":2100,\"avg_cost\":1800,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"North Dumdum\",\"state\":\"West Bengal\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bharatpur\",\"state\":\"Rajasthan\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Begusarai\",\"state\":\"Bihar\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"New Delhi\",\"state\":\"Delhi\",\"cost_low\":2000,\"cost_high\":3500,\"avg_cost\":2750,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Gandhidham\",\"state\":\"Gujarat\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Baranagar\",\"state\":\"West Bengal\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Tiruvottiyur\",\"state\":\"Tamil Nadu\",\"cost_low\":1500,\"cost_high\":2100,\"avg_cost\":1800,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Pondicherry\",\"state\":\"Puducherry\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Katni\",\"state\":\"Madhya Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Secunderabad\",\"state\":\"Telangana\",\"cost_low\":1600,\"cost_high\":2300,\"avg_cost\":1950,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Naihati\",\"state\":\"West Bengal\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Yamunanagar\",\"state\":\"Haryana\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bidhannagar\",\"state\":\"West Bengal\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Pallavaram\",\"state\":\"Tamil Nadu\",\"cost_low\":1500,\"cost_high\":2100,\"avg_cost\":1800,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bidar\",\"state\":\"Karnataka\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Munger\",\"state\":\"Bihar\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Panchkula\",\"state\":\"Haryana\",\"cost_low\":1500,\"cost_high\":2200,\"avg_cost\":1850,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Burhanpur\",\"state\":\"Madhya Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Raurkela Industrial Township\",\"state\":\"Odisha\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Kharagpur\",\"state\":\"West Bengal\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Dindigul\",\"state\":\"Tamil Nadu\",\"cost_low\":1400,\"cost_high\":1950,\"avg_cost\":1675,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Gandhinagar\",\"state\":\"Gujarat\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Hospet\",\"state\":\"Karnataka\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Nangloi Jat\",\"state\":\"Delhi\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Malda\",\"state\":\"West Bengal\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Ongole\",\"state\":\"Andhra Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Deoghar\",\"state\":\"Jharkhand\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Chapra\",\"state\":\"Bihar\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Haldia\",\"state\":\"West Bengal\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Khandwa\",\"state\":\"Madhya Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Nandyal\",\"state\":\"Andhra Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Chittoor\",\"state\":\"Andhra Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Morena\",\"state\":\"Madhya Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Amroha\",\"state\":\"Uttar Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Anand\",\"state\":\"Gujarat\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bhind\",\"state\":\"Madhya Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bhalswa Jahangir Pur\",\"state\":\"Delhi\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Madhyamgram\",\"state\":\"West Bengal\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bhiwani\",\"state\":\"Haryana\",\"cost_low\":1300,\"cost_high\":1850,\"avg_cost\":1575,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Navi Mumbai Panvel Raigad\",\"state\":\"Maharashtra\",\"cost_low\":1800,\"cost_high\":2800,\"avg_cost\":2300,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Baharampur\",\"state\":\"West Bengal\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Ambala\",\"state\":\"Haryana\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Morvi\",\"state\":\"Gujarat\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Fatehpur\",\"state\":\"Uttar Pradesh\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Rae Bareli\",\"state\":\"Uttar Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Khora, Ghaziabad\",\"state\":\"Uttar Pradesh\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bhusawal\",\"state\":\"Maharashtra\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Orai\",\"state\":\"Uttar Pradesh\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bahraich\",\"state\":\"Uttar Pradesh\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Vellore\",\"state\":\"Tamil Nadu\",\"cost_low\":1400,\"cost_high\":1950,\"avg_cost\":1675,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Mahesana\",\"state\":\"Gujarat\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Sambhal\",\"state\":\"Uttar Pradesh\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Raiganj\",\"state\":\"West Bengal\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Sirsa\",\"state\":\"Haryana\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Danapur\",\"state\":\"Bihar\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Serampore\",\"state\":\"West Bengal\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Sultan Pur Majra\",\"state\":\"Delhi\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Guna\",\"state\":\"Madhya Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Jaunpur\",\"state\":\"Uttar Pradesh\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Panvel\",\"state\":\"Maharashtra\",\"cost_low\":1600,\"cost_high\":2400,\"avg_cost\":2000,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Shivpuri\",\"state\":\"Madhya Pradesh\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Surendranagar Dudhrej\",\"state\":\"Gujarat\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Unnao\",\"state\":\"Uttar Pradesh\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Hugli-Chinsurah\",\"state\":\"West Bengal\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Alappuzha\",\"state\":\"Kerala\",\"cost_low\":1450,\"cost_high\":2050,\"avg_cost\":1750,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Kottayam\",\"state\":\"Kerala\",\"cost_low\":1500,\"cost_high\":2100,\"avg_cost\":1800,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Machilipatnam\",\"state\":\"Andhra Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Shimla\",\"state\":\"Himachal Pradesh\",\"cost_low\":1800,\"cost_high\":2600,\"avg_cost\":2200,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Adoni\",\"state\":\"Andhra Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Tenali\",\"state\":\"Andhra Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Proddatur\",\"state\":\"Andhra Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Saharsa\",\"state\":\"Bihar\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Hindupur\",\"state\":\"Andhra Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Sasaram\",\"state\":\"Bihar\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Hajipur\",\"state\":\"Bihar\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bhimavaram\",\"state\":\"Andhra Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Dehri\",\"state\":\"Bihar\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Madanapalle\",\"state\":\"Andhra Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Siwan\",\"state\":\"Bihar\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bettiah\",\"state\":\"Bihar\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Guntakal\",\"state\":\"Andhra Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Srikakulam\",\"state\":\"Andhra Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Motihari\",\"state\":\"Bihar\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Dharmavaram\",\"state\":\"Andhra Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Gudivada\",\"state\":\"Andhra Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Narasaraopet\",\"state\":\"Andhra Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bagaha\",\"state\":\"Bihar\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Tadipatri\",\"state\":\"Andhra Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Kishanganj\",\"state\":\"Bihar\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Jamalpur\",\"state\":\"Bihar\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Suryapet\",\"state\":\"Telangana\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Miryalaguda\",\"state\":\"Telangana\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Buxar\",\"state\":\"Bihar\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Jehanabad\",\"state\":\"Bihar\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Aurangabad\",\"state\":\"Bihar\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Gangtok\",\"state\":\"Sikkim\",\"cost_low\":1600,\"cost_high\":2400,\"avg_cost\":2000,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"}]}"));}),
"[project]/src/components/ConstructionCostCalculator.tsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/components/ConstructionCostCalculator.tsx <module evaluation> from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/ConstructionCostCalculator.tsx <module evaluation>", "default");
}),
"[project]/src/components/ConstructionCostCalculator.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/components/ConstructionCostCalculator.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/ConstructionCostCalculator.tsx", "default");
}),
"[project]/src/components/ConstructionCostCalculator.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ConstructionCostCalculator$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/src/components/ConstructionCostCalculator.tsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ConstructionCostCalculator$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/ConstructionCostCalculator.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ConstructionCostCalculator$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/src/app/cities/[city]/construction-cost/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CityConstructionCostPage,
    "generateMetadata",
    ()=>generateMetadata,
    "generateStaticParams",
    ()=>generateStaticParams
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$constructionData$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/src/data/constructionData.json (json)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ConstructionCostCalculator$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ConstructionCostCalculator.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.js [app-rsc] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$building$2d$2$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Building2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/building-2.js [app-rsc] (ecmascript) <export default as Building2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trending-up.js [app-rsc] (ecmascript) <export default as TrendingUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/info.js [app-rsc] (ecmascript) <export default as Info>");
;
;
;
;
;
;
async function generateStaticParams() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$constructionData$2e$json__$28$json$29$__["default"].cities.map((city)=>({
            city: city.city.toLowerCase()
        }));
}
async function generateMetadata({ params }) {
    const { city } = await params;
    const cityData = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$constructionData$2e$json__$28$json$29$__["default"].cities.find((c)=>c.city.toLowerCase() === city.toLowerCase());
    if (!cityData) {
        return {
            title: 'City Not Found'
        };
    }
    return {
        title: `Construction Cost in ${cityData.city} (2026) - Per Sq. Ft. Rates`,
        description: `Detailed construction cost analysis for ${cityData.city}. Material vs Labour breakdown, current market rates (₹${cityData.cost_low} - ₹${cityData.cost_high}/sq ft), and cost calculator.`
    };
}
async function CityConstructionCostPage({ params }) {
    const { city } = await params;
    const cityData = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$constructionData$2e$json__$28$json$29$__["default"].cities.find((c)=>c.city.toLowerCase() === city.toLowerCase());
    if (!cityData) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-background py-16 px-4 sm:px-6 lg:px-8",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-7xl mx-auto",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                    href: `/cities/${city.toLowerCase()}`,
                    className: "inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-8 text-sm font-medium group",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                            className: "h-4 w-4 mr-1 group-hover:-translate-x-1 transition-transform"
                        }, void 0, false, {
                            fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                            lineNumber: 46,
                            columnNumber: 11
                        }, this),
                        "Back to ",
                        cityData.city,
                        " Overview"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                    lineNumber: 45,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 lg:grid-cols-3 gap-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-2 space-y-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-card rounded-xl p-8 shadow-sm border border-border",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-3 mb-6",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "bg-secondary p-3 rounded-xl",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$building$2d$2$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Building2$3e$__["Building2"], {
                                                        className: "h-8 w-8 text-primary"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                        lineNumber: 56,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                    lineNumber: 55,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                            className: "text-3xl font-heading font-bold text-foreground",
                                                            children: [
                                                                "Construction Cost in ",
                                                                cityData.city
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                            lineNumber: 59,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-muted-foreground",
                                                            children: [
                                                                "Updated ",
                                                                cityData.last_verified ? new Date(cityData.last_verified).toLocaleDateString('en-US', {
                                                                    month: 'long',
                                                                    year: 'numeric'
                                                                }) : '2026',
                                                                " • residential properties"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                            lineNumber: 60,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                    lineNumber: 58,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                            lineNumber: 54,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "prose prose-slate max-w-none prose-headings:font-heading prose-headings:font-bold prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-li:text-muted-foreground",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-lg leading-relaxed text-muted-foreground",
                                                    children: [
                                                        "Planning to build a home in ",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                            children: [
                                                                cityData.city,
                                                                ", ",
                                                                cityData.state
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                            lineNumber: 66,
                                                            columnNumber: 47
                                                        }, this),
                                                        "? The average construction cost currently ranges from",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                            children: [
                                                                " ₹",
                                                                cityData.cost_low,
                                                                " to ₹",
                                                                cityData.cost_high,
                                                                " per sq ft"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                            lineNumber: 67,
                                                            columnNumber: 19
                                                        }, this),
                                                        '. This estimate covers standard "grey structure" and finishing costs.'
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                    lineNumber: 65,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "grid grid-cols-1 sm:grid-cols-3 gap-4 my-8 not-prose",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "bg-secondary/20 p-4 rounded-xl border border-border text-center",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-xs text-muted-foreground uppercase font-semibold mb-1",
                                                                    children: "Avg Rate"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                                    lineNumber: 73,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-2xl font-bold text-foreground",
                                                                    children: [
                                                                        "₹",
                                                                        cityData.avg_cost,
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-sm font-normal text-muted-foreground",
                                                                            children: "/sq ft"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                                            lineNumber: 74,
                                                                            columnNumber: 91
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                                    lineNumber: 74,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                            lineNumber: 72,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "bg-secondary/20 p-4 rounded-xl border border-border text-center",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-xs text-muted-foreground uppercase font-semibold mb-1",
                                                                    children: "Labour"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                                    lineNumber: 77,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-2xl font-bold text-blue-600",
                                                                    children: [
                                                                        cityData.labor_percent,
                                                                        "%"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                                    lineNumber: 78,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                            lineNumber: 76,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "bg-secondary/20 p-4 rounded-xl border border-border text-center",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-xs text-muted-foreground uppercase font-semibold mb-1",
                                                                    children: "Material"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                                    lineNumber: 81,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-2xl font-bold text-green-600",
                                                                    children: [
                                                                        cityData.material_percent,
                                                                        "%"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                                    lineNumber: 82,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                            lineNumber: 80,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                    lineNumber: 71,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    children: [
                                                        "Cost Breakdown for ",
                                                        cityData.city
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                    lineNumber: 86,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    children: [
                                                        "In ",
                                                        cityData.city,
                                                        ", material costs account for approximately ",
                                                        cityData.material_percent,
                                                        "% of the total budget, driven by prices of cement, steel, and sand. Labour charges make up the remaining ",
                                                        cityData.labor_percent,
                                                        "%."
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                    lineNumber: 87,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                    children: "Standard Quality:"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                                    lineNumber: 91,
                                                                    columnNumber: 23
                                                                }, this),
                                                                " ₹",
                                                                cityData.cost_low,
                                                                " - ₹",
                                                                cityData.avg_cost,
                                                                " / sq ft"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                            lineNumber: 91,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                    children: "Premium Quality:"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                                    lineNumber: 92,
                                                                    columnNumber: 23
                                                                }, this),
                                                                " ₹",
                                                                cityData.avg_cost,
                                                                " - ₹",
                                                                cityData.cost_high,
                                                                " / sq ft"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                            lineNumber: 92,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                    lineNumber: 90,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    children: "Local Factors"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                    lineNumber: 95,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    children: [
                                                        "Construction in ",
                                                        cityData.city,
                                                        " is influenced by local soil conditions, availability of river sand vs M-sand, and municipal regulations in ",
                                                        cityData.state,
                                                        "."
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                    lineNumber: 96,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                            lineNumber: 64,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                    lineNumber: 53,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-card rounded-xl shadow-sm border border-border p-6 md:p-8",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-2xl font-heading font-bold text-foreground mb-6",
                                            children: "Calculate Your Project Cost"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                            lineNumber: 103,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ConstructionCostCalculator$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                            selectedCity: cityData.city
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                            lineNumber: 104,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                    lineNumber: 102,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-blue-50/50 border border-blue-100 rounded-xl p-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-lg font-bold text-blue-900 mb-2 flex items-center gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__["Info"], {
                                                    className: "h-5 w-5"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                    lineNumber: 109,
                                                    columnNumber: 19
                                                }, this),
                                                "Did you know?"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                            lineNumber: 108,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-blue-800 text-sm",
                                            children: [
                                                "You can reduce construction costs in ",
                                                cityData.city,
                                                " by up to 15% by sourcing materials locally and planning your purchases during the non-monsoon season."
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                            lineNumber: 112,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                    lineNumber: 107,
                                    columnNumber: 14
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                            lineNumber: 52,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-card rounded-xl p-6 shadow-sm border border-border",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "font-semibold text-foreground mb-4 flex items-center gap-2 font-heading",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
                                                    className: "h-5 w-5 text-primary"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                    lineNumber: 122,
                                                    columnNumber: 17
                                                }, this),
                                                "Market Trends"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                            lineNumber: 121,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm text-muted-foreground mb-4",
                                            children: [
                                                "Material prices in ",
                                                cityData.state,
                                                " generally peak during pre-monsoon months."
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                            lineNumber: 125,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex justify-between items-center text-sm",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-muted-foreground",
                                                            children: "Cement (Bag)"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                            lineNumber: 130,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "font-medium text-foreground",
                                                            children: "₹380 - ₹450"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                            lineNumber: 131,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                    lineNumber: 129,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex justify-between items-center text-sm",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-muted-foreground",
                                                            children: "Steel (Kg)"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                            lineNumber: 134,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "font-medium text-foreground",
                                                            children: "₹65 - ₹75"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                            lineNumber: 135,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                    lineNumber: 133,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                            lineNumber: 128,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                    lineNumber: 120,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-card rounded-xl p-6 shadow-sm border border-border",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "font-semibold text-foreground mb-4 font-heading",
                                            children: "Related Tools"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                            lineNumber: 141,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            className: "space-y-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                                        href: "/tools/construction-material-calculator",
                                                        className: "text-sm text-primary hover:underline",
                                                        children: "Material Estimator"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                        lineNumber: 144,
                                                        columnNumber: 20
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                    lineNumber: 143,
                                                    columnNumber: 18
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                                        href: "/tools/land-area-converter",
                                                        className: "text-sm text-primary hover:underline",
                                                        children: "Land Area Converter"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                        lineNumber: 147,
                                                        columnNumber: 20
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                                    lineNumber: 146,
                                                    columnNumber: 18
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                            lineNumber: 142,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                                    lineNumber: 140,
                                    columnNumber: 14
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                            lineNumber: 119,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
                    lineNumber: 50,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
            lineNumber: 44,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/cities/[city]/construction-cost/page.tsx",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/cities/[city]/construction-cost/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/cities/[city]/construction-cost/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__8a76d1a5._.js.map