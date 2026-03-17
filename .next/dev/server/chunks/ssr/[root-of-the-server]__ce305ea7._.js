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
"[project]/src/app/cities/[city]/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CityHubPage,
    "generateMetadata",
    ()=>generateMetadata,
    "generateStaticParams",
    ()=>generateStaticParams
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$constructionData$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/src/data/constructionData.json (json)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.js [app-rsc] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-rsc] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$building$2d$2$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Building2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/building-2.js [app-rsc] (ecmascript) <export default as Building2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.js [app-rsc] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trending-up.js [app-rsc] (ecmascript) <export default as TrendingUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calculator$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Calculator$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calculator.js [app-rsc] (ecmascript) <export default as Calculator>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-text.js [app-rsc] (ecmascript) <export default as FileText>");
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
        title: `Property Information for ${cityData.city}, ${cityData.state}`,
        description: `Complete property guide for ${cityData.city}. Construction costs, stamp duty charges, property tax, and market trends.`
    };
}
async function CityHubPage({ params }) {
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
                    href: "/cities",
                    className: "inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-8 text-sm font-medium group",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                            className: "h-4 w-4 mr-1 group-hover:-translate-x-1 transition-transform"
                        }, void 0, false, {
                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                            lineNumber: 45,
                            columnNumber: 11
                        }, this),
                        "Back to All Cities"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                    lineNumber: 44,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-card rounded-2xl p-8 shadow-sm border border-border mb-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-4 mb-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-secondary p-4 rounded-2xl",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                        className: "h-10 w-10 text-primary"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/cities/[city]/page.tsx",
                                        lineNumber: 52,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                    lineNumber: 51,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                            className: "text-4xl font-heading font-bold text-foreground",
                                            children: cityData.city
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                            lineNumber: 55,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-lg text-muted-foreground",
                                            children: [
                                                cityData.state,
                                                ", India"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                            lineNumber: 56,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                    lineNumber: 54,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                            lineNumber: 50,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-muted-foreground text-lg max-w-3xl leading-relaxed",
                            children: [
                                "Explore property rates, construction costs, and legal charges for real estate in ",
                                cityData.city,
                                ". Whether you are building a new home or buying an apartment, find all the data you need here."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                            lineNumber: 59,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                    lineNumber: 49,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "text-2xl font-heading font-bold text-foreground mb-6",
                    children: [
                        "Tools & Data for ",
                        cityData.city
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                    lineNumber: 65,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 md:grid-cols-3 gap-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            href: `/cities/${city.toLowerCase()}/construction-cost`,
                            className: "group bg-card p-6 rounded-xl shadow-sm border border-border hover:shadow-md hover:border-primary/20 transition-all",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-secondary w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$building$2d$2$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Building2$3e$__["Building2"], {
                                        className: "h-6 w-6 text-primary"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/cities/[city]/page.tsx",
                                        lineNumber: 71,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                    lineNumber: 70,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-xl font-heading font-bold text-foreground mb-2 group-hover:text-primary transition-colors",
                                    children: "Construction Cost"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                    lineNumber: 73,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-muted-foreground mb-4",
                                    children: [
                                        "Range: ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "font-semibold text-foreground",
                                            children: [
                                                "₹",
                                                cityData.cost_low,
                                                " - ₹",
                                                cityData.cost_high,
                                                "/sq ft"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                            lineNumber: 75,
                                            columnNumber: 22
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                    lineNumber: 74,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-sm font-medium text-primary group-hover:translate-x-1 inline-flex items-center transition-transform",
                                    children: [
                                        "View Detailed Analysis ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                            className: "h-3 w-3 ml-1"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                            lineNumber: 77,
                                            columnNumber: 159
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                    lineNumber: 77,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                            lineNumber: 69,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            href: "/tools/stamp-duty-calculator",
                            className: "group bg-card p-6 rounded-xl shadow-sm border border-border hover:shadow-md hover:border-primary/20 transition-all",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-secondary w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                        className: "h-6 w-6 text-primary"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/cities/[city]/page.tsx",
                                        lineNumber: 83,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                    lineNumber: 82,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-xl font-heading font-bold text-foreground mb-2 group-hover:text-primary transition-colors",
                                    children: "Stamp Duty & Charges"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                    lineNumber: 85,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-muted-foreground mb-4",
                                    children: [
                                        "Calculate registration fees and stamp duty for property in ",
                                        cityData.state,
                                        "."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                    lineNumber: 86,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-sm font-medium text-primary group-hover:translate-x-1 inline-flex items-center transition-transform",
                                    children: [
                                        "Calculate Now ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                            className: "h-3 w-3 ml-1"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                            lineNumber: 89,
                                            columnNumber: 150
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                    lineNumber: 89,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                            lineNumber: 81,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            href: "/tools/home-loan-emi-calculator",
                            className: "group bg-card p-6 rounded-xl shadow-sm border border-border hover:shadow-md hover:border-primary/20 transition-all",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-secondary w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calculator$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Calculator$3e$__["Calculator"], {
                                        className: "h-6 w-6 text-primary"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/cities/[city]/page.tsx",
                                        lineNumber: 95,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                    lineNumber: 94,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-xl font-heading font-bold text-foreground mb-2 group-hover:text-primary transition-colors",
                                    children: "Home Loan EMI"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                    lineNumber: 97,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-muted-foreground mb-4",
                                    children: [
                                        "Plan your budget for buying a home in ",
                                        cityData.city,
                                        "."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                    lineNumber: 98,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-sm font-medium text-primary group-hover:translate-x-1 inline-flex items-center transition-transform",
                                    children: [
                                        "Check Eligibility ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                            className: "h-3 w-3 ml-1"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                            lineNumber: 101,
                                            columnNumber: 154
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                    lineNumber: 101,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                            lineNumber: 93,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                    lineNumber: 66,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-12",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-2xl font-heading font-bold text-foreground mb-6",
                            children: "Market Insights"
                        }, void 0, false, {
                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                            lineNumber: 107,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-secondary/10 rounded-2xl p-8 border border-border",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 md:grid-cols-2 gap-8",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-lg font-bold text-foreground mb-4",
                                                children: [
                                                    "Why invest in ",
                                                    cityData.city,
                                                    "?"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                lineNumber: 111,
                                                columnNumber: 18
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                className: "space-y-3 text-muted-foreground",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex items-start gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
                                                                className: "h-5 w-5 text-green-600 shrink-0 mt-0.5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                                lineNumber: 114,
                                                                columnNumber: 22
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: [
                                                                    "Growing infrastructure and connectivity in ",
                                                                    cityData.state,
                                                                    "."
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                                lineNumber: 115,
                                                                columnNumber: 22
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                        lineNumber: 113,
                                                        columnNumber: 20
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex items-start gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
                                                                className: "h-5 w-5 text-green-600 shrink-0 mt-0.5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                                lineNumber: 118,
                                                                columnNumber: 22
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: "Steady appreciation in residential property rates."
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                                lineNumber: 119,
                                                                columnNumber: 22
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                        lineNumber: 117,
                                                        columnNumber: 20
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex items-start gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
                                                                className: "h-5 w-5 text-green-600 shrink-0 mt-0.5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                                lineNumber: 122,
                                                                columnNumber: 22
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: "Availability of affordable housing options."
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                                lineNumber: 123,
                                                                columnNumber: 22
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                        lineNumber: 121,
                                                        columnNumber: 20
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                lineNumber: 112,
                                                columnNumber: 18
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/cities/[city]/page.tsx",
                                        lineNumber: 110,
                                        columnNumber: 16
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-lg font-bold text-foreground mb-4",
                                                children: "Quick Facts"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                lineNumber: 128,
                                                columnNumber: 18
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "grid grid-cols-2 gap-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "bg-card p-4 rounded-lg shadow-sm border border-border",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-xs text-muted-foreground uppercase font-semibold",
                                                                children: "State"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                                lineNumber: 131,
                                                                columnNumber: 22
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "font-medium text-foreground",
                                                                children: cityData.state
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                                lineNumber: 132,
                                                                columnNumber: 22
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                        lineNumber: 130,
                                                        columnNumber: 20
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "bg-card p-4 rounded-lg shadow-sm border border-border",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-xs text-muted-foreground uppercase font-semibold",
                                                                children: "Material Cost"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                                lineNumber: 135,
                                                                columnNumber: 22
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "font-medium text-foreground",
                                                                children: [
                                                                    cityData.material_percent,
                                                                    "% of total"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                                lineNumber: 136,
                                                                columnNumber: 22
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                        lineNumber: 134,
                                                        columnNumber: 20
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "bg-card p-4 rounded-lg shadow-sm border border-border",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-xs text-muted-foreground uppercase font-semibold",
                                                                children: "Labour Cost"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                                lineNumber: 139,
                                                                columnNumber: 22
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "font-medium text-foreground",
                                                                children: [
                                                                    cityData.labor_percent,
                                                                    "% of total"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                                lineNumber: 140,
                                                                columnNumber: 22
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                        lineNumber: 138,
                                                        columnNumber: 20
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                lineNumber: 129,
                                                columnNumber: 18
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/cities/[city]/page.tsx",
                                        lineNumber: 127,
                                        columnNumber: 16
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/cities/[city]/page.tsx",
                                lineNumber: 109,
                                columnNumber: 14
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                            lineNumber: 108,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                    lineNumber: 106,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/cities/[city]/page.tsx",
            lineNumber: 43,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/cities/[city]/page.tsx",
        lineNumber: 42,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/cities/[city]/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/cities/[city]/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__ce305ea7._.js.map