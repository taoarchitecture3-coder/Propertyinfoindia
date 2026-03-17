module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/src/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/src/data/constructionData.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v(JSON.parse("{\"cities\":[{\"city\":\"Pune\",\"state\":\"Maharashtra\",\"costLow\":1600,\"costHigh\":2300,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1950},{\"city\":\"Mumbai\",\"state\":\"Maharashtra\",\"costLow\":2000,\"costHigh\":3500,\"labourPct\":35,\"materialPct\":65,\"averageCost\":2750},{\"city\":\"Bengaluru\",\"state\":\"Karnataka\",\"costLow\":1800,\"costHigh\":2800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":2300},{\"city\":\"Chennai\",\"state\":\"Tamil Nadu\",\"costLow\":1700,\"costHigh\":2500,\"labourPct\":35,\"materialPct\":65,\"averageCost\":2100},{\"city\":\"Delhi\",\"state\":\"Delhi\",\"costLow\":1900,\"costHigh\":3200,\"labourPct\":35,\"materialPct\":65,\"averageCost\":2550},{\"city\":\"Hyderabad\",\"state\":\"Telangana\",\"costLow\":1650,\"costHigh\":2400,\"labourPct\":35,\"materialPct\":65,\"averageCost\":2025},{\"city\":\"Ahmedabad\",\"state\":\"Gujarat\",\"costLow\":1500,\"costHigh\":2200,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1850},{\"city\":\"Kolkata\",\"state\":\"West Bengal\",\"costLow\":1400,\"costHigh\":2100,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1750},{\"city\":\"Surat\",\"state\":\"Gujarat\",\"costLow\":1450,\"costHigh\":2150,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1800},{\"city\":\"Pimpri-Chinchwad\",\"state\":\"Maharashtra\",\"costLow\":1550,\"costHigh\":2250,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1900},{\"city\":\"Jaipur\",\"state\":\"Rajasthan\",\"costLow\":1500,\"costHigh\":2100,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1800},{\"city\":\"Lucknow\",\"state\":\"Uttar Pradesh\",\"costLow\":1400,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1700},{\"city\":\"Bhopal\",\"state\":\"Madhya Pradesh\",\"costLow\":1350,\"costHigh\":1900,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1625},{\"city\":\"Nagpur\",\"state\":\"Maharashtra\",\"costLow\":1450,\"costHigh\":2100,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1775},{\"city\":\"Indore\",\"state\":\"Madhya Pradesh\",\"costLow\":1400,\"costHigh\":2050,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1725},{\"city\":\"Thane\",\"state\":\"Maharashtra\",\"costLow\":1900,\"costHigh\":3000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":2450},{\"city\":\"Visakhapatnam\",\"state\":\"Andhra Pradesh\",\"costLow\":1500,\"costHigh\":2150,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1825},{\"city\":\"Coimbatore\",\"state\":\"Tamil Nadu\",\"costLow\":1600,\"costHigh\":2300,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1950},{\"city\":\"Patna\",\"state\":\"Bihar\",\"costLow\":1450,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1725},{\"city\":\"Vadodara\",\"state\":\"Gujarat\",\"costLow\":1400,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1700},{\"city\":\"Ghaziabad\",\"state\":\"Uttar Pradesh\",\"costLow\":1600,\"costHigh\":2400,\"labourPct\":35,\"materialPct\":65,\"averageCost\":2000},{\"city\":\"Ludhiana\",\"state\":\"Punjab\",\"costLow\":1500,\"costHigh\":2200,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1850},{\"city\":\"Agra\",\"state\":\"Uttar Pradesh\",\"costLow\":1350,\"costHigh\":1950,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1650},{\"city\":\"Nashik\",\"state\":\"Maharashtra\",\"costLow\":1450,\"costHigh\":2050,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1750},{\"city\":\"Faridabad\",\"state\":\"Haryana\",\"costLow\":1600,\"costHigh\":2300,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1950},{\"city\":\"Meerut\",\"state\":\"Uttar Pradesh\",\"costLow\":1400,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1700},{\"city\":\"Rajkot\",\"state\":\"Gujarat\",\"costLow\":1400,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1700},{\"city\":\"Kalyan-Dombivli\",\"state\":\"Maharashtra\",\"costLow\":1800,\"costHigh\":2600,\"labourPct\":35,\"materialPct\":65,\"averageCost\":2200},{\"city\":\"Vasai-Virar\",\"state\":\"Maharashtra\",\"costLow\":1700,\"costHigh\":2500,\"labourPct\":35,\"materialPct\":65,\"averageCost\":2100},{\"city\":\"Varanasi\",\"state\":\"Uttar Pradesh\",\"costLow\":1450,\"costHigh\":2100,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1775},{\"city\":\"Srinagar\",\"state\":\"Jammu and Kashmir\",\"costLow\":1600,\"costHigh\":2300,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1950},{\"city\":\"Aurangabad\",\"state\":\"Maharashtra\",\"costLow\":1400,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1700},{\"city\":\"Dhanbad\",\"state\":\"Jharkhand\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Amritsar\",\"state\":\"Punjab\",\"costLow\":1450,\"costHigh\":2100,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1775},{\"city\":\"Navi Mumbai\",\"state\":\"Maharashtra\",\"costLow\":1900,\"costHigh\":3200,\"labourPct\":35,\"materialPct\":65,\"averageCost\":2550},{\"city\":\"Allahabad\",\"state\":\"Uttar Pradesh\",\"costLow\":1400,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1700},{\"city\":\"Ranchi\",\"state\":\"Jharkhand\",\"costLow\":1400,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1700},{\"city\":\"Howrah\",\"state\":\"West Bengal\",\"costLow\":1350,\"costHigh\":1950,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1650},{\"city\":\"Jabalpur\",\"state\":\"Madhya Pradesh\",\"costLow\":1300,\"costHigh\":1850,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1575},{\"city\":\"Gwalior\",\"state\":\"Madhya Pradesh\",\"costLow\":1300,\"costHigh\":1850,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1575},{\"city\":\"Vijayawada\",\"state\":\"Andhra Pradesh\",\"costLow\":1500,\"costHigh\":2200,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1850},{\"city\":\"Jodhpur\",\"state\":\"Rajasthan\",\"costLow\":1400,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1700},{\"city\":\"Madurai\",\"state\":\"Tamil Nadu\",\"costLow\":1500,\"costHigh\":2100,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1800},{\"city\":\"Raipur\",\"state\":\"Chhattisgarh\",\"costLow\":1350,\"costHigh\":1900,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1625},{\"city\":\"Kota\",\"state\":\"Rajasthan\",\"costLow\":1350,\"costHigh\":1900,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1625},{\"city\":\"Chandigarh\",\"state\":\"Chandigarh\",\"costLow\":1700,\"costHigh\":2500,\"labourPct\":35,\"materialPct\":65,\"averageCost\":2100},{\"city\":\"Guwahati\",\"state\":\"Assam\",\"costLow\":1550,\"costHigh\":2200,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1875},{\"city\":\"Solapur\",\"state\":\"Maharashtra\",\"costLow\":1350,\"costHigh\":1900,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1625},{\"city\":\"Hubli-Dharwad\",\"state\":\"Karnataka\",\"costLow\":1400,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1700},{\"city\":\"Mysuru\",\"state\":\"Karnataka\",\"costLow\":1500,\"costHigh\":2200,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1850},{\"city\":\"Tiruchirappalli\",\"state\":\"Tamil Nadu\",\"costLow\":1450,\"costHigh\":2050,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1750},{\"city\":\"Bareilly\",\"state\":\"Uttar Pradesh\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Aligarh\",\"state\":\"Uttar Pradesh\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Tiruppur\",\"state\":\"Tamil Nadu\",\"costLow\":1500,\"costHigh\":2100,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1800},{\"city\":\"Moradabad\",\"state\":\"Uttar Pradesh\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Bhubaneswar\",\"state\":\"Odisha\",\"costLow\":1450,\"costHigh\":2100,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1775},{\"city\":\"Salem\",\"state\":\"Tamil Nadu\",\"costLow\":1450,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1725},{\"city\":\"Warangal\",\"state\":\"Telangana\",\"costLow\":1350,\"costHigh\":1900,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1625},{\"city\":\"Guntur\",\"state\":\"Andhra Pradesh\",\"costLow\":1400,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1700},{\"city\":\"Bhiwandi\",\"state\":\"Maharashtra\",\"costLow\":1500,\"costHigh\":2100,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1800},{\"city\":\"Saharanpur\",\"state\":\"Uttar Pradesh\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Gorakhpur\",\"state\":\"Uttar Pradesh\",\"costLow\":1350,\"costHigh\":1900,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1625},{\"city\":\"Bikaner\",\"state\":\"Rajasthan\",\"costLow\":1350,\"costHigh\":1900,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1625},{\"city\":\"Amravati\",\"state\":\"Maharashtra\",\"costLow\":1350,\"costHigh\":1900,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1625},{\"city\":\"Noida\",\"state\":\"Uttar Pradesh\",\"costLow\":1700,\"costHigh\":2600,\"labourPct\":35,\"materialPct\":65,\"averageCost\":2150},{\"city\":\"Jamshedpur\",\"state\":\"Jharkhand\",\"costLow\":1400,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1700},{\"city\":\"Bhilai\",\"state\":\"Chhattisgarh\",\"costLow\":1350,\"costHigh\":1900,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1625},{\"city\":\"Cuttack\",\"state\":\"Odisha\",\"costLow\":1350,\"costHigh\":1900,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1625},{\"city\":\"Firozabad\",\"state\":\"Uttar Pradesh\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Kochi\",\"state\":\"Kerala\",\"costLow\":1600,\"costHigh\":2400,\"labourPct\":35,\"materialPct\":65,\"averageCost\":2000},{\"city\":\"Dehradun\",\"state\":\"Uttarakhand\",\"costLow\":1600,\"costHigh\":2300,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1950},{\"city\":\"Durgapur\",\"state\":\"West Bengal\",\"costLow\":1300,\"costHigh\":1850,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1575},{\"city\":\"Asansol\",\"state\":\"West Bengal\",\"costLow\":1300,\"costHigh\":1850,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1575},{\"city\":\"Nanded\",\"state\":\"Maharashtra\",\"costLow\":1300,\"costHigh\":1850,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1575},{\"city\":\"Kolhapur\",\"state\":\"Maharashtra\",\"costLow\":1400,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1700},{\"city\":\"Ajmer\",\"state\":\"Rajasthan\",\"costLow\":1350,\"costHigh\":1900,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1625},{\"city\":\"Gulbarga\",\"state\":\"Karnataka\",\"costLow\":1300,\"costHigh\":1850,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1575},{\"city\":\"Jamnagar\",\"state\":\"Gujarat\",\"costLow\":1350,\"costHigh\":1900,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1625},{\"city\":\"Ujjain\",\"state\":\"Madhya Pradesh\",\"costLow\":1300,\"costHigh\":1850,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1575},{\"city\":\"Loni\",\"state\":\"Uttar Pradesh\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Siliguri\",\"state\":\"West Bengal\",\"costLow\":1350,\"costHigh\":1900,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1625},{\"city\":\"Jhansi\",\"state\":\"Uttar Pradesh\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Ulhasnagar\",\"state\":\"Maharashtra\",\"costLow\":1500,\"costHigh\":2100,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1800},{\"city\":\"Jammu\",\"state\":\"Jammu and Kashmir\",\"costLow\":1500,\"costHigh\":2100,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1800},{\"city\":\"Sangli-Miraj & Kupwad\",\"state\":\"Maharashtra\",\"costLow\":1350,\"costHigh\":1900,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1625},{\"city\":\"Mangalore\",\"state\":\"Karnataka\",\"costLow\":1500,\"costHigh\":2200,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1850},{\"city\":\"Erode\",\"state\":\"Tamil Nadu\",\"costLow\":1450,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1725},{\"city\":\"Belgaum\",\"state\":\"Karnataka\",\"costLow\":1350,\"costHigh\":1900,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1625},{\"city\":\"Ambattur\",\"state\":\"Tamil Nadu\",\"costLow\":1600,\"costHigh\":2300,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1950},{\"city\":\"Tirunelveli\",\"state\":\"Tamil Nadu\",\"costLow\":1400,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1700},{\"city\":\"Malegaon\",\"state\":\"Maharashtra\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Gaya\",\"state\":\"Bihar\",\"costLow\":1350,\"costHigh\":1850,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1600},{\"city\":\"Udaipur\",\"state\":\"Rajasthan\",\"costLow\":1400,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1700},{\"city\":\"Kakinada\",\"state\":\"Andhra Pradesh\",\"costLow\":1400,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1700},{\"city\":\"Davanagere\",\"state\":\"Karnataka\",\"costLow\":1300,\"costHigh\":1850,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1575},{\"city\":\"Kozhikode\",\"state\":\"Kerala\",\"costLow\":1550,\"costHigh\":2250,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1900},{\"city\":\"Maheshtala\",\"state\":\"West Bengal\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Rajpur Sonarpur\",\"state\":\"West Bengal\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Rajahmundry\",\"state\":\"Andhra Pradesh\",\"costLow\":1350,\"costHigh\":1900,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1625},{\"city\":\"Bokaro\",\"state\":\"Jharkhand\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"South Dumdum\",\"state\":\"West Bengal\",\"costLow\":1350,\"costHigh\":1900,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1625},{\"city\":\"Bellary\",\"state\":\"Karnataka\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Patiala\",\"state\":\"Punjab\",\"costLow\":1400,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1700},{\"city\":\"Gopalpur\",\"state\":\"West Bengal\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Agartala\",\"state\":\"Tripura\",\"costLow\":1400,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1700},{\"city\":\"Bhagalpur\",\"state\":\"Bihar\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Muzaffarnagar\",\"state\":\"Uttar Pradesh\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Bhatpara\",\"state\":\"West Bengal\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Panihati\",\"state\":\"West Bengal\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Latur\",\"state\":\"Maharashtra\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Dhule\",\"state\":\"Maharashtra\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Tirupati\",\"state\":\"Andhra Pradesh\",\"costLow\":1400,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1700},{\"city\":\"Rohtak\",\"state\":\"Haryana\",\"costLow\":1450,\"costHigh\":2100,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1775},{\"city\":\"Sagar\",\"state\":\"Madhya Pradesh\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Korba\",\"state\":\"Chhattisgarh\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Bhilwara\",\"state\":\"Rajasthan\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Berhampur\",\"state\":\"Odisha\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Muzaffarpur\",\"state\":\"Bihar\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Ahmednagar\",\"state\":\"Maharashtra\",\"costLow\":1350,\"costHigh\":1900,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1625},{\"city\":\"Mathura\",\"state\":\"Uttar Pradesh\",\"costLow\":1300,\"costHigh\":1850,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1575},{\"city\":\"Kollam\",\"state\":\"Kerala\",\"costLow\":1500,\"costHigh\":2200,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1850},{\"city\":\"Avadi\",\"state\":\"Tamil Nadu\",\"costLow\":1550,\"costHigh\":2200,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1875},{\"city\":\"Kadapa\",\"state\":\"Andhra Pradesh\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Kamarhati\",\"state\":\"West Bengal\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Sambalpur\",\"state\":\"Odisha\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Bilaspur\",\"state\":\"Chhattisgarh\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Shahjahanpur\",\"state\":\"Uttar Pradesh\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Satara\",\"state\":\"Maharashtra\",\"costLow\":1350,\"costHigh\":1900,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1625},{\"city\":\"Bijapur\",\"state\":\"Karnataka\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Kurnool\",\"state\":\"Andhra Pradesh\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Rampur\",\"state\":\"Uttar Pradesh\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Shimoga\",\"state\":\"Karnataka\",\"costLow\":1350,\"costHigh\":1900,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1625},{\"city\":\"Chandrapur\",\"state\":\"Maharashtra\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Junagadh\",\"state\":\"Gujarat\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Thrissur\",\"state\":\"Kerala\",\"costLow\":1550,\"costHigh\":2200,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1875},{\"city\":\"Alwar\",\"state\":\"Rajasthan\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Bardhaman\",\"state\":\"West Bengal\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Kultali\",\"state\":\"West Bengal\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Nizamabad\",\"state\":\"Telangana\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Parbhani\",\"state\":\"Maharashtra\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Tumkur\",\"state\":\"Karnataka\",\"costLow\":1300,\"costHigh\":1850,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1575},{\"city\":\"Khammam\",\"state\":\"Telangana\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Ozhukarai\",\"state\":\"Puducherry\",\"costLow\":1400,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1700},{\"city\":\"Bihar Sharif\",\"state\":\"Bihar\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Panipat\",\"state\":\"Haryana\",\"costLow\":1400,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1700},{\"city\":\"Darbhanga\",\"state\":\"Bihar\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Bally\",\"state\":\"West Bengal\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Aizawl\",\"state\":\"Mizoram\",\"costLow\":1500,\"costHigh\":2200,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1850},{\"city\":\"Dewas\",\"state\":\"Madhya Pradesh\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Ichalkaranji\",\"state\":\"Maharashtra\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Karnal\",\"state\":\"Haryana\",\"costLow\":1400,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1700},{\"city\":\"Bathinda\",\"state\":\"Punjab\",\"costLow\":1350,\"costHigh\":1900,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1625},{\"city\":\"Jalna\",\"state\":\"Maharashtra\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Eluru\",\"state\":\"Andhra Pradesh\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Barasat\",\"state\":\"West Bengal\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Kirari Suleman Nagar\",\"state\":\"Delhi\",\"costLow\":1400,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1700},{\"city\":\"Purnia\",\"state\":\"Bihar\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Satna\",\"state\":\"Madhya Pradesh\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Mau\",\"state\":\"Uttar Pradesh\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Sonipat\",\"state\":\"Haryana\",\"costLow\":1400,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1700},{\"city\":\"Farrukhabad\",\"state\":\"Uttar Pradesh\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Durg\",\"state\":\"Chhattisgarh\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Imphal\",\"state\":\"Manipur\",\"costLow\":1500,\"costHigh\":2200,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1850},{\"city\":\"Ratlam\",\"state\":\"Madhya Pradesh\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Hapur\",\"state\":\"Uttar Pradesh\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Arrah\",\"state\":\"Bihar\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Anantapur\",\"state\":\"Andhra Pradesh\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Karimnagar\",\"state\":\"Telangana\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Etawah\",\"state\":\"Uttar Pradesh\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Ambarnath\",\"state\":\"Maharashtra\",\"costLow\":1500,\"costHigh\":2100,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1800},{\"city\":\"North Dumdum\",\"state\":\"West Bengal\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Bharatpur\",\"state\":\"Rajasthan\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Begusarai\",\"state\":\"Bihar\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"New Delhi\",\"state\":\"Delhi\",\"costLow\":2000,\"costHigh\":3500,\"labourPct\":35,\"materialPct\":65,\"averageCost\":2750},{\"city\":\"Gandhidham\",\"state\":\"Gujarat\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Baranagar\",\"state\":\"West Bengal\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Tiruvottiyur\",\"state\":\"Tamil Nadu\",\"costLow\":1500,\"costHigh\":2100,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1800},{\"city\":\"Pondicherry\",\"state\":\"Puducherry\",\"costLow\":1400,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1700},{\"city\":\"Katni\",\"state\":\"Madhya Pradesh\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Secunderabad\",\"state\":\"Telangana\",\"costLow\":1600,\"costHigh\":2300,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1950},{\"city\":\"Naihati\",\"state\":\"West Bengal\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Yamunanagar\",\"state\":\"Haryana\",\"costLow\":1350,\"costHigh\":1900,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1625},{\"city\":\"Bidhannagar\",\"state\":\"West Bengal\",\"costLow\":1400,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1700},{\"city\":\"Pallavaram\",\"state\":\"Tamil Nadu\",\"costLow\":1500,\"costHigh\":2100,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1800},{\"city\":\"Bidar\",\"state\":\"Karnataka\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Munger\",\"state\":\"Bihar\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Panchkula\",\"state\":\"Haryana\",\"costLow\":1500,\"costHigh\":2200,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1850},{\"city\":\"Burhanpur\",\"state\":\"Madhya Pradesh\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Raurkela Industrial Township\",\"state\":\"Odisha\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Kharagpur\",\"state\":\"West Bengal\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Dindigul\",\"state\":\"Tamil Nadu\",\"costLow\":1400,\"costHigh\":1950,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1675},{\"city\":\"Gandhinagar\",\"state\":\"Gujarat\",\"costLow\":1400,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1700},{\"city\":\"Hospet\",\"state\":\"Karnataka\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Nangloi Jat\",\"state\":\"Delhi\",\"costLow\":1400,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1700},{\"city\":\"Malda\",\"state\":\"West Bengal\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Ongole\",\"state\":\"Andhra Pradesh\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Deoghar\",\"state\":\"Jharkhand\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Chapra\",\"state\":\"Bihar\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Haldia\",\"state\":\"West Bengal\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Khandwa\",\"state\":\"Madhya Pradesh\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Nandyal\",\"state\":\"Andhra Pradesh\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Chittoor\",\"state\":\"Andhra Pradesh\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Morena\",\"state\":\"Madhya Pradesh\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Amroha\",\"state\":\"Uttar Pradesh\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Anand\",\"state\":\"Gujarat\",\"costLow\":1350,\"costHigh\":1900,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1625},{\"city\":\"Bhind\",\"state\":\"Madhya Pradesh\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Bhalswa Jahangir Pur\",\"state\":\"Delhi\",\"costLow\":1350,\"costHigh\":1900,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1625},{\"city\":\"Madhyamgram\",\"state\":\"West Bengal\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Bhiwani\",\"state\":\"Haryana\",\"costLow\":1300,\"costHigh\":1850,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1575},{\"city\":\"Navi Mumbai Panvel Raigad\",\"state\":\"Maharashtra\",\"costLow\":1800,\"costHigh\":2800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":2300},{\"city\":\"Baharampur\",\"state\":\"West Bengal\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Ambala\",\"state\":\"Haryana\",\"costLow\":1350,\"costHigh\":1900,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1625},{\"city\":\"Morvi\",\"state\":\"Gujarat\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Fatehpur\",\"state\":\"Uttar Pradesh\",\"costLow\":1200,\"costHigh\":1700,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1450},{\"city\":\"Rae Bareli\",\"state\":\"Uttar Pradesh\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Khora, Ghaziabad\",\"state\":\"Uttar Pradesh\",\"costLow\":1400,\"costHigh\":2000,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1700},{\"city\":\"Bhusawal\",\"state\":\"Maharashtra\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Orai\",\"state\":\"Uttar Pradesh\",\"costLow\":1200,\"costHigh\":1700,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1450},{\"city\":\"Bahraich\",\"state\":\"Uttar Pradesh\",\"costLow\":1200,\"costHigh\":1700,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1450},{\"city\":\"Vellore\",\"state\":\"Tamil Nadu\",\"costLow\":1400,\"costHigh\":1950,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1675},{\"city\":\"Mahesana\",\"state\":\"Gujarat\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Sambhal\",\"state\":\"Uttar Pradesh\",\"costLow\":1200,\"costHigh\":1700,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1450},{\"city\":\"Raiganj\",\"state\":\"West Bengal\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Sirsa\",\"state\":\"Haryana\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Danapur\",\"state\":\"Bihar\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Serampore\",\"state\":\"West Bengal\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Sultan Pur Majra\",\"state\":\"Delhi\",\"costLow\":1350,\"costHigh\":1900,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1625},{\"city\":\"Guna\",\"state\":\"Madhya Pradesh\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Jaunpur\",\"state\":\"Uttar Pradesh\",\"costLow\":1200,\"costHigh\":1700,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1450},{\"city\":\"Panvel\",\"state\":\"Maharashtra\",\"costLow\":1600,\"costHigh\":2400,\"labourPct\":35,\"materialPct\":65,\"averageCost\":2000},{\"city\":\"Shivpuri\",\"state\":\"Madhya Pradesh\",\"costLow\":1200,\"costHigh\":1700,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1450},{\"city\":\"Surendranagar Dudhrej\",\"state\":\"Gujarat\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Unnao\",\"state\":\"Uttar Pradesh\",\"costLow\":1200,\"costHigh\":1700,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1450},{\"city\":\"Hugli-Chinsurah\",\"state\":\"West Bengal\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Alappuzha\",\"state\":\"Kerala\",\"costLow\":1450,\"costHigh\":2050,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1750},{\"city\":\"Kottayam\",\"state\":\"Kerala\",\"costLow\":1500,\"costHigh\":2100,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1800},{\"city\":\"Machilipatnam\",\"state\":\"Andhra Pradesh\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Shimla\",\"state\":\"Himachal Pradesh\",\"costLow\":1800,\"costHigh\":2600,\"labourPct\":35,\"materialPct\":65,\"averageCost\":2200},{\"city\":\"Adoni\",\"state\":\"Andhra Pradesh\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Tenali\",\"state\":\"Andhra Pradesh\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Proddatur\",\"state\":\"Andhra Pradesh\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Saharsa\",\"state\":\"Bihar\",\"costLow\":1200,\"costHigh\":1700,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1450},{\"city\":\"Hindupur\",\"state\":\"Andhra Pradesh\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Sasaram\",\"state\":\"Bihar\",\"costLow\":1200,\"costHigh\":1700,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1450},{\"city\":\"Hajipur\",\"state\":\"Bihar\",\"costLow\":1200,\"costHigh\":1700,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1450},{\"city\":\"Bhimavaram\",\"state\":\"Andhra Pradesh\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Dehri\",\"state\":\"Bihar\",\"costLow\":1200,\"costHigh\":1700,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1450},{\"city\":\"Madanapalle\",\"state\":\"Andhra Pradesh\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Siwan\",\"state\":\"Bihar\",\"costLow\":1200,\"costHigh\":1700,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1450},{\"city\":\"Bettiah\",\"state\":\"Bihar\",\"costLow\":1200,\"costHigh\":1700,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1450},{\"city\":\"Guntakal\",\"state\":\"Andhra Pradesh\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Srikakulam\",\"state\":\"Andhra Pradesh\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Motihari\",\"state\":\"Bihar\",\"costLow\":1200,\"costHigh\":1700,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1450},{\"city\":\"Dharmavaram\",\"state\":\"Andhra Pradesh\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Gudivada\",\"state\":\"Andhra Pradesh\",\"costLow\":1300,\"costHigh\":1800,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1550},{\"city\":\"Narasaraopet\",\"state\":\"Andhra Pradesh\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Bagaha\",\"state\":\"Bihar\",\"costLow\":1200,\"costHigh\":1700,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1450},{\"city\":\"Tadipatri\",\"state\":\"Andhra Pradesh\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Kishanganj\",\"state\":\"Bihar\",\"costLow\":1200,\"costHigh\":1700,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1450},{\"city\":\"Jamalpur\",\"state\":\"Bihar\",\"costLow\":1200,\"costHigh\":1700,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1450},{\"city\":\"Suryapet\",\"state\":\"Telangana\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Miryalaguda\",\"state\":\"Telangana\",\"costLow\":1250,\"costHigh\":1750,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1500},{\"city\":\"Buxar\",\"state\":\"Bihar\",\"costLow\":1200,\"costHigh\":1700,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1450},{\"city\":\"Jehanabad\",\"state\":\"Bihar\",\"costLow\":1200,\"costHigh\":1700,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1450},{\"city\":\"Aurangabad\",\"state\":\"Bihar\",\"costLow\":1200,\"costHigh\":1700,\"labourPct\":35,\"materialPct\":65,\"averageCost\":1450},{\"city\":\"Gangtok\",\"state\":\"Sikkim\",\"costLow\":1600,\"costHigh\":2400,\"labourPct\":35,\"materialPct\":65,\"averageCost\":2000}]}"));}),
"[project]/src/components/ConstructionCostCalculator.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calculator$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Calculator$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calculator.js [app-rsc] (ecmascript) <export default as Calculator>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/house.js [app-rsc] (ecmascript) <export default as Home>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wrench$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Wrench$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/wrench.js [app-rsc] (ecmascript) <export default as Wrench>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/package.js [app-rsc] (ecmascript) <export default as Package>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/info.js [app-rsc] (ecmascript) <export default as Info>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$PieChart$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/chart/PieChart.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$polar$2f$Pie$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/polar/Pie.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Cell$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/component/Cell.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/component/ResponsiveContainer.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/component/Tooltip.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Legend$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/recharts/es6/component/Legend.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$constructionData$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/src/data/constructionData.json (json)");
;
;
;
;
;
const ConstructionCostCalculator = ({ selectedCity })=>{
    const [city, setCity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useState"])(selectedCity || '');
    const [area, setArea] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useState"])('');
    const [quality, setQuality] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useState"])('standard');
    const [totalCost, setTotalCost] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useState"])(0);
    const [labourCost, setLabourCost] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useState"])(0);
    const [materialCost, setMaterialCost] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useState"])(0);
    const cities = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$constructionData$2e$json__$28$json$29$__["default"].cities;
    const selectedCityData = cities.find((c)=>c.city === city);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (selectedCity) {
            setCity(selectedCity);
        }
    }, [
        selectedCity
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (city && area && selectedCityData) {
            const areaInSqft = parseFloat(area);
            if (!isNaN(areaInSqft) && areaInSqft > 0) {
                let costPerSqft = selectedCityData.averageCost;
                // Adjust cost based on quality
                if (quality === 'basic') {
                    costPerSqft = selectedCityData.costLow;
                } else if (quality === 'premium') {
                    costPerSqft = selectedCityData.costHigh;
                }
                const total = areaInSqft * costPerSqft;
                const labour = total * (selectedCityData.labourPct / 100);
                const material = total * (selectedCityData.materialPct / 100);
                setTotalCost(Math.round(total));
                setLabourCost(Math.round(labour));
                setMaterialCost(Math.round(material));
            }
        } else {
            setTotalCost(0);
            setLabourCost(0);
            setMaterialCost(0);
        }
    }, [
        city,
        area,
        quality,
        selectedCityData
    ]);
    const chartData = [
        {
            name: 'Material Cost',
            value: materialCost
        },
        {
            name: 'Labour Cost',
            value: labourCost
        }
    ];
    const COLORS = [
        '#22c55e',
        '#3b82f6'
    ]; // green-500, blue-500
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center mb-8 pb-4 border-b border-slate-100",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-primary-50 p-3 rounded-full mr-4",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calculator$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Calculator$3e$__["Calculator"], {
                            className: "h-6 w-6 text-primary-600"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                            lineNumber: 65,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                        lineNumber: 64,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-2xl font-bold text-slate-800",
                                children: "Construction Cost Estimator"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                lineNumber: 68,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-slate-500 text-sm",
                                children: "Get a detailed breakdown of material and labour costs"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                lineNumber: 69,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                        lineNumber: 67,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                lineNumber: 63,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 md:grid-cols-2 gap-8 mb-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        htmlFor: "city-select",
                                        className: "block text-sm font-semibold text-slate-700 mb-2",
                                        children: "Where is your property located?"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                        lineNumber: 76,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__["Home"], {
                                                className: "absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                lineNumber: 80,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                id: "city-select",
                                                value: city,
                                                onChange: (e)=>setCity(e.target.value),
                                                className: "input-field pl-10 cursor-pointer",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "",
                                                        children: "Select your city"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                        lineNumber: 87,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    cities.map((cityData)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: cityData.city,
                                                            children: [
                                                                cityData.city,
                                                                ", ",
                                                                cityData.state
                                                            ]
                                                        }, cityData.city, true, {
                                                            fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                            lineNumber: 89,
                                                            columnNumber: 19
                                                        }, ("TURBOPACK compile-time value", void 0)))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                lineNumber: 81,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                        lineNumber: 79,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                lineNumber: 75,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        htmlFor: "area-input",
                                        className: "block text-sm font-semibold text-slate-700 mb-2",
                                        children: "What is the total build area?"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                        lineNumber: 98,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__["Package"], {
                                                className: "absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                lineNumber: 102,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                id: "area-input",
                                                type: "number",
                                                value: area,
                                                onChange: (e)=>setArea(e.target.value),
                                                placeholder: "e.g. 1500",
                                                className: "input-field pl-10",
                                                min: "1"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                lineNumber: 103,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium",
                                                children: "sq ft"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                lineNumber: 112,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                        lineNumber: 101,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                lineNumber: 97,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        htmlFor: "quality-select",
                                        className: "block text-sm font-semibold text-slate-700 mb-2",
                                        children: "Desired construction quality"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                        lineNumber: 117,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wrench$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Wrench$3e$__["Wrench"], {
                                                className: "absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                lineNumber: 121,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                id: "quality-select",
                                                value: quality,
                                                onChange: (e)=>setQuality(e.target.value),
                                                className: "input-field pl-10 cursor-pointer",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "basic",
                                                        children: "Basic (Essential finishes)"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                        lineNumber: 128,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "standard",
                                                        children: "Standard (Good quality materials)"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                        lineNumber: 129,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "premium",
                                                        children: "Premium (High-end finishes)"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                        lineNumber: 130,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                lineNumber: 122,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                        lineNumber: 120,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                lineNumber: 116,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                        lineNumber: 74,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-slate-50 rounded-xl p-6 border border-slate-100 h-full flex flex-col justify-center",
                        children: selectedCityData ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "font-semibold text-slate-800 mb-4 flex items-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__["Info"], {
                                            className: "h-4 w-4 text-primary-500"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                            lineNumber: 140,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        "Market Rates in ",
                                        city
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                    lineNumber: 139,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex justify-between items-center pb-3 border-b border-slate-200",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-slate-600",
                                                    children: "Average Rate"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                    lineNumber: 145,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-semibold text-slate-900",
                                                    children: [
                                                        "₹",
                                                        selectedCityData.averageCost.toLocaleString(),
                                                        "/sq ft"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                    lineNumber: 146,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                            lineNumber: 144,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex justify-between items-center pb-3 border-b border-slate-200",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-slate-600",
                                                    children: "Price Range"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                    lineNumber: 149,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-medium text-slate-700",
                                                    children: [
                                                        "₹",
                                                        selectedCityData.costLow.toLocaleString(),
                                                        " - ₹",
                                                        selectedCityData.costHigh.toLocaleString()
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                    lineNumber: 150,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                            lineNumber: 148,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex gap-2 pt-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex-1 bg-blue-100 rounded-lg p-2 text-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-xs text-blue-600 font-semibold uppercase",
                                                            children: "Labour"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                            lineNumber: 154,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-blue-800 font-bold",
                                                            children: [
                                                                selectedCityData.labourPct,
                                                                "%"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                            lineNumber: 155,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                    lineNumber: 153,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex-1 bg-green-100 rounded-lg p-2 text-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-xs text-green-600 font-semibold uppercase",
                                                            children: "Material"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                            lineNumber: 158,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-green-800 font-bold",
                                                            children: [
                                                                selectedCityData.materialPct,
                                                                "%"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                            lineNumber: 159,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                    lineNumber: 157,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                            lineNumber: 152,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                    lineNumber: 143,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-center text-slate-400 py-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__["Home"], {
                                    className: "h-12 w-12 mx-auto mb-3 opacity-20"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                    lineNumber: 166,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: "Select a city to view current market rates and construction trends."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                    lineNumber: 167,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                            lineNumber: 165,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                        lineNumber: 136,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                lineNumber: 73,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            totalCost > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "animate-fade-in",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-8 text-white shadow-xl mb-8 relative overflow-hidden",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                lineNumber: 176,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-lg font-medium text-slate-300 mb-6 relative z-10",
                                children: "Estimated Project Cost"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                lineNumber: 178,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10 items-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "border-r border-slate-700/50 pr-8",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-slate-400 mb-1",
                                                children: "Total Cost"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                lineNumber: 182,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-4xl font-bold text-white tracking-tight",
                                                children: [
                                                    "₹",
                                                    totalCost.toLocaleString()
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                lineNumber: 183,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs text-slate-400 mt-2",
                                                children: [
                                                    "For ",
                                                    area,
                                                    " sq ft built-up area"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                lineNumber: 184,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                        lineNumber: 181,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "col-span-2 h-48 w-full",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
                                            width: "100%",
                                            height: "100%",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$PieChart$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PieChart"], {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$polar$2f$Pie$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Pie"], {
                                                        data: chartData,
                                                        cx: "50%",
                                                        cy: "50%",
                                                        innerRadius: 60,
                                                        outerRadius: 80,
                                                        fill: "#8884d8",
                                                        paddingAngle: 5,
                                                        dataKey: "value",
                                                        children: chartData.map((entry, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Cell$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Cell"], {
                                                                fill: COLORS[index % COLORS.length]
                                                            }, `cell-${index}`, false, {
                                                                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                                lineNumber: 201,
                                                                columnNumber: 25
                                                            }, ("TURBOPACK compile-time value", void 0)))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                        lineNumber: 190,
                                                        columnNumber: 21
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Tooltip"], {
                                                        formatter: (value)=>`₹${value.toLocaleString()}`,
                                                        contentStyle: {
                                                            backgroundColor: '#1e293b',
                                                            border: 'none',
                                                            borderRadius: '8px',
                                                            color: '#fff'
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                        lineNumber: 204,
                                                        columnNumber: 21
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Legend$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Legend"], {
                                                        verticalAlign: "bottom",
                                                        height: 36,
                                                        iconType: "circle",
                                                        wrapperStyle: {
                                                            color: '#cbd5e1'
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                        lineNumber: 208,
                                                        columnNumber: 21
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                lineNumber: 189,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                            lineNumber: 188,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                        lineNumber: 187,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                lineNumber: 180,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-2 gap-4 mt-6 border-t border-slate-700/50 pt-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2 mb-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "w-2 h-2 rounded-full bg-blue-500"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                        lineNumber: 217,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-sm text-slate-300",
                                                        children: "Labour Share"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                        lineNumber: 218,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                lineNumber: 216,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xl font-semibold text-blue-200",
                                                children: [
                                                    "₹",
                                                    labourCost.toLocaleString()
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                lineNumber: 220,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                        lineNumber: 215,
                                        columnNumber: 16
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2 mb-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "w-2 h-2 rounded-full bg-green-500"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                        lineNumber: 225,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-sm text-slate-300",
                                                        children: "Material Share"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                        lineNumber: 226,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                lineNumber: 224,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xl font-semibold text-green-200",
                                                children: [
                                                    "₹",
                                                    materialCost.toLocaleString()
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                                lineNumber: 228,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                        lineNumber: 223,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                lineNumber: 214,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                        lineNumber: 175,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-orange-50 border border-orange-100 rounded-xl p-4 flex gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__["Info"], {
                                className: "h-5 w-5 text-orange-500 shrink-0 mt-0.5"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                lineNumber: 234,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-orange-800 leading-relaxed",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: "Pro Tip:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                        lineNumber: 236,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    ' This estimate covers "grey structure" and standard finishing. Interior design, furniture, and government approval fees are typically extra. Always keep a 10-15% contingency fund for unexpected expenses.'
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                                lineNumber: 235,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                        lineNumber: 233,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
                lineNumber: 174,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ConstructionCostCalculator.tsx",
        lineNumber: 62,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = ConstructionCostCalculator;
}),
"[project]/src/app/cities/[city]/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CityPage,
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.js [app-rsc] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trending-up.js [app-rsc] (ecmascript) <export default as TrendingUp>");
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
        title: `Construction Cost in ${cityData.city} (${new Date().getFullYear()}) - PropertyInfoIndia`,
        description: `Calculate house construction cost in ${cityData.city}. Current market rates: ₹${cityData.costLow} - ₹${cityData.costHigh} per sq ft. Detailed material and labour cost breakdown.`
    };
}
async function CityPage({ params }) {
    const { city } = await params;
    const cityData = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$constructionData$2e$json__$28$json$29$__["default"].cities.find((c)=>c.city.toLowerCase() === city.toLowerCase());
    if (!cityData) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-7xl mx-auto",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                    href: "/cities",
                    className: "inline-flex items-center text-slate-500 hover:text-primary-600 mb-8 transition-colors",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                            className: "h-4 w-4 mr-1"
                        }, void 0, false, {
                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                            lineNumber: 46,
                            columnNumber: 11
                        }, this),
                        "Back to all cities"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/cities/[city]/page.tsx",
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
                                    className: "bg-white rounded-2xl p-8 shadow-sm border border-slate-100",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-3 mb-6",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "bg-primary-100 p-3 rounded-xl",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                                        className: "h-8 w-8 text-primary-600"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                        lineNumber: 56,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                    lineNumber: 55,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                            className: "text-3xl font-bold text-slate-900",
                                                            children: [
                                                                "Construction Cost in ",
                                                                cityData.city
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                            lineNumber: 59,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-slate-500",
                                                            children: [
                                                                "Updated for ",
                                                                new Date().getFullYear()
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                            lineNumber: 60,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                    lineNumber: 58,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                            lineNumber: 54,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "prose prose-slate max-w-none",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-lg leading-relaxed text-slate-700",
                                                    children: [
                                                        "The average construction cost in ",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                            children: [
                                                                cityData.city,
                                                                ", ",
                                                                cityData.state
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                            lineNumber: 66,
                                                            columnNumber: 52
                                                        }, this),
                                                        " currently ranges from",
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                            children: [
                                                                " ₹",
                                                                cityData.costLow,
                                                                " to ₹",
                                                                cityData.costHigh,
                                                                " per sq ft"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                            lineNumber: 67,
                                                            columnNumber: 19
                                                        }, this),
                                                        ". This estimate includes material and labour costs for a standard quality residential construction."
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                    lineNumber: 65,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "grid grid-cols-1 sm:grid-cols-3 gap-4 my-8 not-prose",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "bg-slate-50 p-4 rounded-xl border border-slate-100 text-center",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-xs text-slate-500 uppercase font-semibold mb-1",
                                                                    children: "Average Rate"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                                    lineNumber: 73,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-2xl font-bold text-slate-900",
                                                                    children: [
                                                                        "₹",
                                                                        cityData.averageCost,
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-sm font-normal text-slate-500",
                                                                            children: "/sq ft"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                                            lineNumber: 74,
                                                                            columnNumber: 93
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                                    lineNumber: 74,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                            lineNumber: 72,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "bg-slate-50 p-4 rounded-xl border border-slate-100 text-center",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-xs text-slate-500 uppercase font-semibold mb-1",
                                                                    children: "Labour Share"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                                    lineNumber: 77,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-2xl font-bold text-blue-600",
                                                                    children: [
                                                                        cityData.labourPct,
                                                                        "%"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                                    lineNumber: 78,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                            lineNumber: 76,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "bg-slate-50 p-4 rounded-xl border border-slate-100 text-center",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-xs text-slate-500 uppercase font-semibold mb-1",
                                                                    children: "Material Share"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                                    lineNumber: 81,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-2xl font-bold text-green-600",
                                                                    children: [
                                                                        cityData.materialPct,
                                                                        "%"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                                    lineNumber: 82,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                            lineNumber: 80,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                    lineNumber: 71,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    children: [
                                                        "Factors Affecting Cost in ",
                                                        cityData.city
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                    lineNumber: 86,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                    children: "Location:"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                                    lineNumber: 88,
                                                                    columnNumber: 23
                                                                }, this),
                                                                " Transportation of materials to remote areas in ",
                                                                cityData.state,
                                                                " may increase costs."
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                            lineNumber: 88,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                    children: "Soil Quality:"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                                    lineNumber: 89,
                                                                    columnNumber: 23
                                                                }, this),
                                                                " ",
                                                                cityData.city,
                                                                "'s soil conditions may require specific foundation reinforcement."
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                            lineNumber: 89,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                    children: "Material Quality:"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                                    lineNumber: 90,
                                                                    columnNumber: 23
                                                                }, this),
                                                                " Using premium brands for cement, steel, and fittings will push the rate towards ₹",
                                                                cityData.costHigh,
                                                                "/sq ft."
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                            lineNumber: 90,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                    lineNumber: 87,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                            lineNumber: 64,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                    lineNumber: 53,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-white rounded-2xl shadow-card border border-slate-100 p-6 md:p-8",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-2xl font-bold text-slate-900 mb-6",
                                            children: "Calculate Your Project Cost"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                            lineNumber: 96,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ConstructionCostCalculator$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                            selectedCity: cityData.city
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                            lineNumber: 97,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                    lineNumber: 95,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                            lineNumber: 52,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-white rounded-xl p-6 shadow-sm border border-slate-100",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "font-semibold text-slate-900 mb-4 flex items-center gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
                                                    className: "h-5 w-5 text-primary-500"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                    lineNumber: 105,
                                                    columnNumber: 17
                                                }, this),
                                                "Market Trends"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                            lineNumber: 104,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm text-slate-600 mb-4",
                                            children: [
                                                "Construction costs in ",
                                                cityData.city,
                                                " have seen a steady rise due to increasing cement and steel prices."
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                            lineNumber: 108,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex justify-between items-center text-sm",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-slate-500",
                                                            children: "Cement (50kg bag)"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                            lineNumber: 113,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "font-medium",
                                                            children: "₹380 - ₹450"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                            lineNumber: 114,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                    lineNumber: 112,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex justify-between items-center text-sm",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-slate-500",
                                                            children: "Steel (per kg)"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                            lineNumber: 117,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "font-medium",
                                                            children: "₹65 - ₹75"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                            lineNumber: 118,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                    lineNumber: 116,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex justify-between items-center text-sm",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-slate-500",
                                                            children: "Sand (per cubic ft)"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                            lineNumber: 121,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "font-medium",
                                                            children: "₹55 - ₹65"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                            lineNumber: 122,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                                    lineNumber: 120,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                            lineNumber: 111,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                    lineNumber: 103,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-primary-50 rounded-xl p-6 border border-primary-100",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "font-semibold text-primary-900 mb-2",
                                            children: "Need Professional Help?"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                            lineNumber: 128,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm text-primary-700 mb-4",
                                            children: [
                                                "Connect with verified contractors and architects in ",
                                                cityData.city,
                                                "."
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                            lineNumber: 129,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            className: "w-full btn-primary py-2 text-sm",
                                            children: "Find Contractors"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                                            lineNumber: 132,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                                    lineNumber: 127,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/cities/[city]/page.tsx",
                            lineNumber: 102,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/cities/[city]/page.tsx",
                    lineNumber: 50,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/cities/[city]/page.tsx",
            lineNumber: 44,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/cities/[city]/page.tsx",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/cities/[city]/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/cities/[city]/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__7b23585f._.js.map