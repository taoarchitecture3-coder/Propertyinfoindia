module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/src/data/materialPrices.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v({"last_updated":"2026-03","materials":{"Maharashtra":{"cement_bag":360,"steel_per_kg":72,"sand_per_ton":1400,"brick_per_1000":6500},"Karnataka":{"cement_bag":355,"steel_per_kg":71,"sand_per_ton":1350,"brick_per_1000":6300},"Tamil Nadu":{"cement_bag":370,"steel_per_kg":73,"sand_per_ton":1450,"brick_per_1000":6600},"Telangana":{"cement_bag":350,"steel_per_kg":70,"sand_per_ton":1350,"brick_per_1000":6200},"Gujarat":{"cement_bag":345,"steel_per_kg":69,"sand_per_ton":1300,"brick_per_1000":6100},"Uttar Pradesh":{"cement_bag":350,"steel_per_kg":70,"sand_per_ton":1250,"brick_per_1000":6000},"Rajasthan":{"cement_bag":340,"steel_per_kg":68,"sand_per_ton":1200,"brick_per_1000":5900},"Punjab":{"cement_bag":350,"steel_per_kg":71,"sand_per_ton":1300,"brick_per_1000":6100},"West Bengal":{"cement_bag":355,"steel_per_kg":70,"sand_per_ton":1350,"brick_per_1000":6200},"Kerala":{"cement_bag":380,"steel_per_kg":74,"sand_per_ton":1500,"brick_per_1000":6700}}});}),
"[project]/src/app/api/material-prices/[state]/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$materialPrices$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/src/data/materialPrices.json (json)");
;
async function GET(request, { params }) {
    const { state } = await params;
    // Use type assertion since we know the structure of materialPrices
    const prices = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$materialPrices$2e$json__$28$json$29$__["default"].materials;
    const data = prices[state];
    if (!data) {
        return Response.json({
            error: "State not found"
        }, {
            status: 404
        });
    }
    return Response.json({
        state,
        ...data,
        last_updated: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$materialPrices$2e$json__$28$json$29$__["default"].last_updated
    });
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__198744a9._.js.map