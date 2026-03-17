module.exports = [
"[project]/src/lib/utils.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-ssr] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
}),
"[project]/src/components/calculator/CalculatorShell.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CalculatorInputs",
    ()=>CalculatorInputs,
    "CalculatorResults",
    ()=>CalculatorResults,
    "CalculatorShell",
    ()=>CalculatorShell
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-ssr] (ecmascript)");
;
;
const CalculatorShell = ({ title, description, icon, children, className })=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("w-full space-y-8 animate-fade-in", className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-4 pb-6 border-b border-border",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-3 bg-secondary rounded-xl text-primary shadow-sm",
                        children: icon
                    }, void 0, false, {
                        fileName: "[project]/src/components/calculator/CalculatorShell.tsx",
                        lineNumber: 22,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-2xl font-heading font-bold text-foreground",
                                children: title
                            }, void 0, false, {
                                fileName: "[project]/src/components/calculator/CalculatorShell.tsx",
                                lineNumber: 26,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-muted-foreground",
                                children: description
                            }, void 0, false, {
                                fileName: "[project]/src/components/calculator/CalculatorShell.tsx",
                                lineNumber: 27,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/calculator/CalculatorShell.tsx",
                        lineNumber: 25,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/calculator/CalculatorShell.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 lg:grid-cols-12 gap-8",
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/calculator/CalculatorShell.tsx",
                lineNumber: 30,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/calculator/CalculatorShell.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
const CalculatorInputs = ({ children, className })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("lg:col-span-5 space-y-6", className),
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/calculator/CalculatorShell.tsx",
        lineNumber: 38,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
const CalculatorResults = ({ children, className })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("lg:col-span-7 space-y-6", className),
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/calculator/CalculatorShell.tsx",
        lineNumber: 44,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
}),
"[project]/src/components/calculator/ResultCard.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ResultCard",
    ()=>ResultCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-ssr] (ecmascript)");
;
;
const ResultCard = ({ label, value, subtext, variant = 'default', className, icon })=>{
    const variants = {
        primary: "bg-primary text-primary-foreground border-primary",
        secondary: "bg-secondary text-secondary-foreground border-border",
        accent: "bg-accent text-accent-foreground border-accent",
        default: "bg-card text-card-foreground border-border"
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("p-6 rounded-xl border shadow-sm transition-all duration-300 hover:shadow-md", variants[variant], className),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-start justify-between",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("text-xs font-bold uppercase tracking-wider mb-1", variant === 'primary' ? "text-primary-foreground/70" : "text-muted-foreground"),
                            children: label
                        }, void 0, false, {
                            fileName: "[project]/src/components/calculator/ResultCard.tsx",
                            lineNumber: 36,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-2xl md:text-3xl font-bold tracking-tight",
                            children: value
                        }, void 0, false, {
                            fileName: "[project]/src/components/calculator/ResultCard.tsx",
                            lineNumber: 41,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        subtext && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("text-xs mt-2 font-medium", variant === 'primary' ? "text-primary-foreground/60" : "text-muted-foreground"),
                            children: subtext
                        }, void 0, false, {
                            fileName: "[project]/src/components/calculator/ResultCard.tsx",
                            lineNumber: 45,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/calculator/ResultCard.tsx",
                    lineNumber: 35,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                icon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("p-2 rounded-lg", variant === 'primary' ? "bg-white/10 text-white" : "bg-secondary text-primary"),
                    children: icon
                }, void 0, false, {
                    fileName: "[project]/src/components/calculator/ResultCard.tsx",
                    lineNumber: 53,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/calculator/ResultCard.tsx",
            lineNumber: 34,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/calculator/ResultCard.tsx",
        lineNumber: 29,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
}),
"[project]/src/components/ui/Input.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Input",
    ()=>Input
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-ssr] (ecmascript)");
;
;
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
const Input = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"])(({ className, label, error, icon, helperText, ...props }, ref)=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full",
        children: [
            label && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "block text-sm font-medium text-foreground mb-2",
                children: label
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Input.tsx",
                lineNumber: 21,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative",
                children: [
                    icon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none",
                        children: icon
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Input.tsx",
                        lineNumber: 27,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        className: cn("input-field", icon && "pl-10", error && "border-destructive focus:border-destructive focus:ring-destructive/20", className),
                        ref: ref,
                        ...props
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Input.tsx",
                        lineNumber: 31,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Input.tsx",
                lineNumber: 25,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            helperText && !error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-1.5 text-xs text-muted-foreground",
                children: helperText
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Input.tsx",
                lineNumber: 43,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0)),
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-1.5 text-xs text-destructive font-medium",
                children: error
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Input.tsx",
                lineNumber: 46,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/Input.tsx",
        lineNumber: 19,
        columnNumber: 7
    }, ("TURBOPACK compile-time value", void 0));
});
Input.displayName = "Input";
;
}),
"[project]/src/components/ui/Select.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Select",
    ()=>Select
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-ssr] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
const Select = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"])(({ className, label, error, icon, helperText, options, value, onChange, placeholder = "Select an option", disabled, name, id, ...props }, ref)=>{
    const [isOpen, setIsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const selectedOption = options.find((opt)=>opt.value === value);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const handleClickOutside = (event)=>{
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return ()=>document.removeEventListener('mousedown', handleClickOutside);
    }, []);
    const handleSelect = (optionValue)=>{
        if (onChange) {
            onChange({
                target: {
                    value: optionValue,
                    name
                }
            });
        }
        setIsOpen(false);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full",
        ref: containerRef,
        children: [
            label && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "block text-sm font-medium text-foreground mb-2",
                children: label
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Select.tsx",
                lineNumber: 51,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>!disabled && setIsOpen(!isOpen),
                        className: cn("input-field flex items-center justify-between text-left cursor-pointer relative min-h-[46px]", icon && "pl-10", error && "border-destructive focus:border-destructive focus:ring-destructive/20", disabled && "opacity-50 cursor-not-allowed bg-slate-100", className),
                        disabled: disabled,
                        ref: ref,
                        id: id,
                        name: name,
                        ...props,
                        children: [
                            icon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none",
                                children: icon
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/Select.tsx",
                                lineNumber: 73,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: cn("block truncate pr-6", !selectedOption || value === "" ? "text-muted-foreground" : "text-foreground"),
                                children: selectedOption ? selectedOption.label : placeholder
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/Select.tsx",
                                lineNumber: 77,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                className: cn("absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-transform duration-200", isOpen && "rotate-180")
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/Select.tsx",
                                lineNumber: 80,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/Select.tsx",
                        lineNumber: 56,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                        children: isOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                            initial: {
                                opacity: 0,
                                y: -8,
                                scale: 0.98
                            },
                            animate: {
                                opacity: 1,
                                y: 0,
                                scale: 1
                            },
                            exit: {
                                opacity: 0,
                                y: -8,
                                scale: 0.98
                            },
                            transition: {
                                duration: 0.15,
                                ease: "easeOut"
                            },
                            className: "absolute z-50 w-full mt-1.5 bg-white border border-slate-200 rounded-xl shadow-xl max-h-64 overflow-y-auto focus:outline-none scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent p-1",
                            children: options.map((option)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    onClick: ()=>handleSelect(option.value),
                                    className: cn("px-3 py-2.5 rounded-lg cursor-pointer flex items-center justify-between group transition-colors", option.value === value ? "bg-primary/5 text-primary" : "hover:bg-slate-50 text-slate-700"),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-col",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: cn("font-medium text-sm", option.value === value && "font-semibold"),
                                                    children: option.label
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/Select.tsx",
                                                    lineNumber: 104,
                                                    columnNumber: 23
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                option.subtext && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: cn("text-xs mt-0.5", option.value === value ? "text-primary/70" : "text-slate-400"),
                                                    children: option.subtext
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ui/Select.tsx",
                                                    lineNumber: 108,
                                                    columnNumber: 25
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ui/Select.tsx",
                                            lineNumber: 103,
                                            columnNumber: 21
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        option.value === value && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                            className: "h-4 w-4 text-primary shrink-0 ml-2"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ui/Select.tsx",
                                            lineNumber: 114,
                                            columnNumber: 23
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, option.value, true, {
                                    fileName: "[project]/src/components/ui/Select.tsx",
                                    lineNumber: 93,
                                    columnNumber: 19
                                }, ("TURBOPACK compile-time value", void 0)))
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/Select.tsx",
                            lineNumber: 85,
                            columnNumber: 15
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/Select.tsx",
                        lineNumber: 83,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/Select.tsx",
                lineNumber: 55,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            helperText && !error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-1.5 text-xs text-muted-foreground",
                children: helperText
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Select.tsx",
                lineNumber: 123,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0)),
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-1.5 text-xs text-destructive font-medium",
                children: error
            }, void 0, false, {
                fileName: "[project]/src/components/ui/Select.tsx",
                lineNumber: 126,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/Select.tsx",
        lineNumber: 49,
        columnNumber: 7
    }, ("TURBOPACK compile-time value", void 0));
});
Select.displayName = "Select";
;
}),
"[project]/src/data/constructionData.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v(JSON.parse("{\"last_updated\":\"2026-03\",\"cities\":[{\"city\":\"Pune\",\"state\":\"Maharashtra\",\"cost_low\":1800,\"cost_high\":2500,\"avg_cost\":2150,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"high\",\"sources\":[\"Bajaj Finserv Construction Cost Guide\",\"NoBroker Construction Cost Pune\"],\"last_verified\":\"2026-03\"},{\"city\":\"Mumbai\",\"state\":\"Maharashtra\",\"cost_low\":2700,\"cost_high\":4300,\"avg_cost\":3500,\"material_percent\":64,\"labor_percent\":36,\"confidence\":\"high\",\"sources\":[\"ConstructionEstimatorIndia Mumbai\",\"MemberOfArchitecture Mumbai Construction Guide\"],\"last_verified\":\"2026-03\"},{\"city\":\"Bengaluru\",\"state\":\"Karnataka\",\"cost_low\":1850,\"cost_high\":2550,\"avg_cost\":2200,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"high\",\"sources\":[\"Bajaj Finserv Bengaluru Construction Cost\",\"NoBroker Bengaluru Construction Guide\"],\"last_verified\":\"2026-03\"},{\"city\":\"Chennai\",\"state\":\"Tamil Nadu\",\"cost_low\":2100,\"cost_high\":3000,\"avg_cost\":2550,\"material_percent\":67,\"labor_percent\":33,\"confidence\":\"high\",\"sources\":[\"Impact Homes Chennai Construction Guide\",\"Bajaj Finserv Chennai Cost Guide\"],\"last_verified\":\"2026-03\"},{\"city\":\"Delhi\",\"state\":\"Delhi\",\"cost_low\":2200,\"cost_high\":3300,\"avg_cost\":2750,\"material_percent\":64,\"labor_percent\":36,\"confidence\":\"high\",\"sources\":[\"Bajaj Finserv Delhi Construction Cost\",\"ConstructionEstimatorIndia Delhi\"],\"last_verified\":\"2026-03\"},{\"city\":\"Hyderabad\",\"state\":\"Telangana\",\"cost_low\":1700,\"cost_high\":2800,\"avg_cost\":2450,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"high\",\"sources\":[\"NoBroker Hyderabad Construction Guide\"],\"last_verified\":\"2026-03\"},{\"city\":\"Ahmedabad\",\"state\":\"Gujarat\",\"cost_low\":1500,\"cost_high\":2600,\"avg_cost\":2050,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"high\",\"sources\":[\"NoBroker Ahmedabad Construction Cost\"],\"last_verified\":\"2026-03\"},{\"city\":\"Kolkata\",\"state\":\"West Bengal\",\"cost_low\":1600,\"cost_high\":2800,\"avg_cost\":2200,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"sources\":[\"SquareYards Construction Cost Kolkata\"],\"last_verified\":\"2026-03\"},{\"city\":\"Surat\",\"state\":\"Gujarat\",\"cost_low\":1400,\"cost_high\":2200,\"avg_cost\":1800,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"sources\":[\"Property.TodayPriceRates Surat\"],\"last_verified\":\"2026-03\"},{\"city\":\"Pimpri-Chinchwad\",\"state\":\"Maharashtra\",\"cost_low\":1600,\"cost_high\":2200,\"avg_cost\":1900,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"sources\":[\"Regional Maharashtra Contractor Estimates\"],\"last_verified\":\"2026-03\"},{\"city\":\"Jaipur\",\"state\":\"Rajasthan\",\"cost_low\":1400,\"cost_high\":2200,\"avg_cost\":1800,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"sources\":[\"ConstructionEstimatorIndia Jaipur\"],\"last_verified\":\"2026-03\"},{\"city\":\"Lucknow\",\"state\":\"Uttar Pradesh\",\"cost_low\":1300,\"cost_high\":2100,\"avg_cost\":1700,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"sources\":[\"ConstructionEstimatorIndia Lucknow\"],\"last_verified\":\"2026-03\"},{\"city\":\"Bhopal\",\"state\":\"Madhya Pradesh\",\"cost_low\":1400,\"cost_high\":1850,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"sources\":[\"Regional Builder Estimates\"],\"last_verified\":\"2026-03\"},{\"city\":\"Nagpur\",\"state\":\"Maharashtra\",\"cost_low\":1500,\"cost_high\":2050,\"avg_cost\":1775,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"sources\":[\"Regional Maharashtra Construction Estimates\"],\"last_verified\":\"2026-03\"},{\"city\":\"Indore\",\"state\":\"Madhya Pradesh\",\"cost_low\":1500,\"cost_high\":1950,\"avg_cost\":1725,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"sources\":[\"Regional Madhya Pradesh Estimates\"],\"last_verified\":\"2026-03\"},{\"city\":\"Thane\",\"state\":\"Maharashtra\",\"cost_low\":2100,\"cost_high\":2800,\"avg_cost\":2450,\"material_percent\":64,\"labor_percent\":36,\"confidence\":\"high\",\"sources\":[\"Mumbai Metropolitan Contractor Benchmarks\",\"ConstructionEstimatorIndia\"],\"last_verified\":\"2026-03\"},{\"city\":\"Visakhapatnam\",\"state\":\"Andhra Pradesh\",\"cost_low\":1500,\"cost_high\":2150,\"avg_cost\":1825,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"sources\":[\"Regional Builder Cost Reports\",\"Andhra Contractor Estimates\"],\"last_verified\":\"2026-03\"},{\"city\":\"Coimbatore\",\"state\":\"Tamil Nadu\",\"cost_low\":1750,\"cost_high\":2150,\"avg_cost\":1950,\"material_percent\":67,\"labor_percent\":33,\"confidence\":\"medium\",\"sources\":[\"Tamil Nadu Builder Guides\"],\"last_verified\":\"2026-03\"},{\"city\":\"Patna\",\"state\":\"Bihar\",\"cost_low\":1500,\"cost_high\":1950,\"avg_cost\":1725,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"sources\":[\"Regional Construction Guides\"],\"last_verified\":\"2026-03\"},{\"city\":\"Vadodara\",\"state\":\"Gujarat\",\"cost_low\":1500,\"cost_high\":1900,\"avg_cost\":1700,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"sources\":[\"Gujarat Contractor Estimates\"],\"last_verified\":\"2026-03\"},{\"city\":\"Ghaziabad\",\"state\":\"Uttar Pradesh\",\"cost_low\":1700,\"cost_high\":2300,\"avg_cost\":2000,\"material_percent\":64,\"labor_percent\":36,\"confidence\":\"medium\",\"sources\":[\"NCR Construction Guides\"],\"last_verified\":\"2026-03\"},{\"city\":\"Ludhiana\",\"state\":\"Punjab\",\"cost_low\":1650,\"cost_high\":2050,\"avg_cost\":1850,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"sources\":[\"Punjab Builder Reports\"],\"last_verified\":\"2026-03\"},{\"city\":\"Agra\",\"state\":\"Uttar Pradesh\",\"cost_low\":1400,\"cost_high\":1900,\"avg_cost\":1650,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"sources\":[\"UP Contractor Estimates\"],\"last_verified\":\"2026-03\"},{\"city\":\"Nashik\",\"state\":\"Maharashtra\",\"cost_low\":1500,\"cost_high\":2000,\"avg_cost\":1750,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"sources\":[\"Maharashtra Builder Estimates\"],\"last_verified\":\"2026-03\"},{\"city\":\"Faridabad\",\"state\":\"Haryana\",\"cost_low\":1700,\"cost_high\":2200,\"avg_cost\":1950,\"material_percent\":64,\"labor_percent\":36,\"confidence\":\"medium\",\"sources\":[\"NCR Construction Reports\"],\"last_verified\":\"2026-03\"},{\"city\":\"Meerut\",\"state\":\"Uttar Pradesh\",\"cost_low\":1500,\"cost_high\":1900,\"avg_cost\":1700,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"sources\":[\"UP Builder Estimates\"],\"last_verified\":\"2026-03\"},{\"city\":\"Rajkot\",\"state\":\"Gujarat\",\"cost_low\":1500,\"cost_high\":1900,\"avg_cost\":1700,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"sources\":[\"Gujarat Construction Guides\"],\"last_verified\":\"2026-03\"},{\"city\":\"Kalyan-Dombivli\",\"state\":\"Maharashtra\",\"cost_low\":2000,\"cost_high\":2400,\"avg_cost\":2200,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"sources\":[\"Mumbai Metropolitan Builder Data\"],\"last_verified\":\"2026-03\"},{\"city\":\"Vasai-Virar\",\"state\":\"Maharashtra\",\"cost_low\":1900,\"cost_high\":2300,\"avg_cost\":2100,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"sources\":[\"Mumbai Region Construction Estimates\"],\"last_verified\":\"2026-03\"},{\"city\":\"Varanasi\",\"state\":\"Uttar Pradesh\",\"cost_low\":1500,\"cost_high\":2050,\"avg_cost\":1775,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"sources\":[\"UP Construction Market Reports\"],\"last_verified\":\"2026-03\"},{\"city\":\"Srinagar\",\"state\":\"Jammu and Kashmir\",\"cost_low\":1700,\"cost_high\":2200,\"avg_cost\":1950,\"material_percent\":64,\"labor_percent\":36,\"confidence\":\"medium\",\"sources\":[\"North India Construction Guides\"],\"last_verified\":\"2026-03\"},{\"city\":\"Chhatrapati Sambhajinagar\",\"state\":\"Maharashtra\",\"cost_low\":1450,\"cost_high\":1950,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"sources\":[\"Maharashtra Regional Builders\"],\"last_verified\":\"2026-03\"},{\"city\":\"Dhanbad\",\"state\":\"Jharkhand\",\"cost_low\":1350,\"cost_high\":1750,\"avg_cost\":1550,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"sources\":[\"Eastern India Builder Reports\"],\"last_verified\":\"2026-03\"},{\"city\":\"Amritsar\",\"state\":\"Punjab\",\"cost_low\":1550,\"cost_high\":2000,\"avg_cost\":1775,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"sources\":[\"Punjab Construction Guides\"],\"last_verified\":\"2026-03\"},{\"city\":\"Navi Mumbai\",\"state\":\"Maharashtra\",\"cost_low\":2200,\"cost_high\":2900,\"avg_cost\":2550,\"material_percent\":64,\"labor_percent\":36,\"confidence\":\"high\",\"sources\":[\"Mumbai Region Construction Guides\"],\"last_verified\":\"2026-03\"},{\"city\":\"Allahabad (Prayagraj)\",\"state\":\"Uttar Pradesh\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Ranchi\",\"state\":\"Jharkhand\",\"cost_low\":1450,\"cost_high\":1950,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Howrah\",\"state\":\"West Bengal\",\"cost_low\":1400,\"cost_high\":1900,\"avg_cost\":1650,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Jabalpur\",\"state\":\"Madhya Pradesh\",\"cost_low\":1350,\"cost_high\":1800,\"avg_cost\":1575,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Gwalior\",\"state\":\"Madhya Pradesh\",\"cost_low\":1350,\"cost_high\":1800,\"avg_cost\":1575,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Vijayawada\",\"state\":\"Andhra Pradesh\",\"cost_low\":1550,\"cost_high\":2150,\"avg_cost\":1850,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Jodhpur\",\"state\":\"Rajasthan\",\"cost_low\":1450,\"cost_high\":1950,\"avg_cost\":1700,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Madurai\",\"state\":\"Tamil Nadu\",\"cost_low\":1500,\"cost_high\":2100,\"avg_cost\":1800,\"material_percent\":67,\"labor_percent\":33,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Raipur\",\"state\":\"Chhattisgarh\",\"cost_low\":1400,\"cost_high\":1850,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Kota\",\"state\":\"Rajasthan\",\"cost_low\":1400,\"cost_high\":1850,\"avg_cost\":1625,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Chandigarh\",\"state\":\"Chandigarh\",\"cost_low\":1800,\"cost_high\":2400,\"avg_cost\":2100,\"material_percent\":64,\"labor_percent\":36,\"confidence\":\"high\",\"last_verified\":\"2026-03\"},{\"city\":\"Guwahati\",\"state\":\"Assam\",\"cost_low\":1500,\"cost_high\":2250,\"avg_cost\":1875,\"material_percent\":64,\"labor_percent\":36,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Solapur\",\"state\":\"Maharashtra\",\"cost_low\":1400,\"cost_high\":1850,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Hubli-Dharwad\",\"state\":\"Karnataka\",\"cost_low\":1450,\"cost_high\":1950,\"avg_cost\":1700,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Mysuru\",\"state\":\"Karnataka\",\"cost_low\":1550,\"cost_high\":2150,\"avg_cost\":1850,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Tiruchirappalli\",\"state\":\"Tamil Nadu\",\"cost_low\":1500,\"cost_high\":2000,\"avg_cost\":1750,\"material_percent\":67,\"labor_percent\":33,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Bareilly\",\"state\":\"Uttar Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Aligarh\",\"state\":\"Uttar Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Tiruppur\",\"state\":\"Tamil Nadu\",\"cost_low\":1500,\"cost_high\":2100,\"avg_cost\":1800,\"material_percent\":67,\"labor_percent\":33,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Moradabad\",\"state\":\"Uttar Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Bhubaneswar\",\"state\":\"Odisha\",\"cost_low\":1500,\"cost_high\":2050,\"avg_cost\":1775,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Salem\",\"state\":\"Tamil Nadu\",\"cost_low\":1450,\"cost_high\":2000,\"avg_cost\":1725,\"material_percent\":67,\"labor_percent\":33,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Warangal\",\"state\":\"Telangana\",\"cost_low\":1400,\"cost_high\":1850,\"avg_cost\":1625,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Guntur\",\"state\":\"Andhra Pradesh\",\"cost_low\":1450,\"cost_high\":1950,\"avg_cost\":1700,\"material_percent\":66,\"labor_percent\":34,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Bhiwandi\",\"state\":\"Maharashtra\",\"cost_low\":1500,\"cost_high\":2100,\"avg_cost\":1800,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"medium\",\"last_verified\":\"2026-03\"},{\"city\":\"Saharanpur\",\"state\":\"Uttar Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Gorakhpur\",\"state\":\"Uttar Pradesh\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bikaner\",\"state\":\"Rajasthan\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Amravati\",\"state\":\"Maharashtra\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Noida\",\"state\":\"Uttar Pradesh\",\"cost_low\":1700,\"cost_high\":2600,\"avg_cost\":2150,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Jamshedpur\",\"state\":\"Jharkhand\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bhilai\",\"state\":\"Chhattisgarh\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Cuttack\",\"state\":\"Odisha\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Firozabad\",\"state\":\"Uttar Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Kochi\",\"state\":\"Kerala\",\"cost_low\":1600,\"cost_high\":2400,\"avg_cost\":2000,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Dehradun\",\"state\":\"Uttarakhand\",\"cost_low\":1600,\"cost_high\":2300,\"avg_cost\":1950,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Durgapur\",\"state\":\"West Bengal\",\"cost_low\":1300,\"cost_high\":1850,\"avg_cost\":1575,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Asansol\",\"state\":\"West Bengal\",\"cost_low\":1300,\"cost_high\":1850,\"avg_cost\":1575,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Nanded\",\"state\":\"Maharashtra\",\"cost_low\":1300,\"cost_high\":1850,\"avg_cost\":1575,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Kolhapur\",\"state\":\"Maharashtra\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Ajmer\",\"state\":\"Rajasthan\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Gulbarga\",\"state\":\"Karnataka\",\"cost_low\":1300,\"cost_high\":1850,\"avg_cost\":1575,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Jamnagar\",\"state\":\"Gujarat\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Ujjain\",\"state\":\"Madhya Pradesh\",\"cost_low\":1300,\"cost_high\":1850,\"avg_cost\":1575,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Loni\",\"state\":\"Uttar Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Siliguri\",\"state\":\"West Bengal\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Jhansi\",\"state\":\"Uttar Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Ulhasnagar\",\"state\":\"Maharashtra\",\"cost_low\":1500,\"cost_high\":2100,\"avg_cost\":1800,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Jammu\",\"state\":\"Jammu and Kashmir\",\"cost_low\":1500,\"cost_high\":2100,\"avg_cost\":1800,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Sangli-Miraj & Kupwad\",\"state\":\"Maharashtra\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Mangalore\",\"state\":\"Karnataka\",\"cost_low\":1500,\"cost_high\":2200,\"avg_cost\":1850,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Erode\",\"state\":\"Tamil Nadu\",\"cost_low\":1450,\"cost_high\":2000,\"avg_cost\":1725,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Belgaum\",\"state\":\"Karnataka\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Ambattur\",\"state\":\"Tamil Nadu\",\"cost_low\":1600,\"cost_high\":2300,\"avg_cost\":1950,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Tirunelveli\",\"state\":\"Tamil Nadu\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Malegaon\",\"state\":\"Maharashtra\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Gaya\",\"state\":\"Bihar\",\"cost_low\":1350,\"cost_high\":1850,\"avg_cost\":1600,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Udaipur\",\"state\":\"Rajasthan\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Kakinada\",\"state\":\"Andhra Pradesh\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Davanagere\",\"state\":\"Karnataka\",\"cost_low\":1300,\"cost_high\":1850,\"avg_cost\":1575,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Kozhikode\",\"state\":\"Kerala\",\"cost_low\":1550,\"cost_high\":2250,\"avg_cost\":1900,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Maheshtala\",\"state\":\"West Bengal\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Rajpur Sonarpur\",\"state\":\"West Bengal\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Rajahmundry\",\"state\":\"Andhra Pradesh\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bokaro\",\"state\":\"Jharkhand\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"South Dumdum\",\"state\":\"West Bengal\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bellary\",\"state\":\"Karnataka\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Patiala\",\"state\":\"Punjab\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Gopalpur\",\"state\":\"West Bengal\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Agartala\",\"state\":\"Tripura\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bhagalpur\",\"state\":\"Bihar\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Muzaffarnagar\",\"state\":\"Uttar Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bhatpara\",\"state\":\"West Bengal\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Panihati\",\"state\":\"West Bengal\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Latur\",\"state\":\"Maharashtra\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Dhule\",\"state\":\"Maharashtra\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Tirupati\",\"state\":\"Andhra Pradesh\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Rohtak\",\"state\":\"Haryana\",\"cost_low\":1450,\"cost_high\":2100,\"avg_cost\":1775,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Sagar\",\"state\":\"Madhya Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Korba\",\"state\":\"Chhattisgarh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bhilwara\",\"state\":\"Rajasthan\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Berhampur\",\"state\":\"Odisha\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Muzaffarpur\",\"state\":\"Bihar\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Ahmednagar\",\"state\":\"Maharashtra\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Mathura\",\"state\":\"Uttar Pradesh\",\"cost_low\":1300,\"cost_high\":1850,\"avg_cost\":1575,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Kollam\",\"state\":\"Kerala\",\"cost_low\":1500,\"cost_high\":2200,\"avg_cost\":1850,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Avadi\",\"state\":\"Tamil Nadu\",\"cost_low\":1550,\"cost_high\":2200,\"avg_cost\":1875,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Kadapa\",\"state\":\"Andhra Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Kamarhati\",\"state\":\"West Bengal\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Sambalpur\",\"state\":\"Odisha\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bilaspur\",\"state\":\"Chhattisgarh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Shahjahanpur\",\"state\":\"Uttar Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Satara\",\"state\":\"Maharashtra\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bijapur\",\"state\":\"Karnataka\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Kurnool\",\"state\":\"Andhra Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Rampur\",\"state\":\"Uttar Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Shimoga\",\"state\":\"Karnataka\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Chandrapur\",\"state\":\"Maharashtra\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Junagadh\",\"state\":\"Gujarat\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Thrissur\",\"state\":\"Kerala\",\"cost_low\":1550,\"cost_high\":2200,\"avg_cost\":1875,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Alwar\",\"state\":\"Rajasthan\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bardhaman\",\"state\":\"West Bengal\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Kultali\",\"state\":\"West Bengal\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Nizamabad\",\"state\":\"Telangana\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Parbhani\",\"state\":\"Maharashtra\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Tumkur\",\"state\":\"Karnataka\",\"cost_low\":1300,\"cost_high\":1850,\"avg_cost\":1575,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Khammam\",\"state\":\"Telangana\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Ozhukarai\",\"state\":\"Puducherry\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bihar Sharif\",\"state\":\"Bihar\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Panipat\",\"state\":\"Haryana\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Darbhanga\",\"state\":\"Bihar\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bally\",\"state\":\"West Bengal\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Aizawl\",\"state\":\"Mizoram\",\"cost_low\":1500,\"cost_high\":2200,\"avg_cost\":1850,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Dewas\",\"state\":\"Madhya Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Ichalkaranji\",\"state\":\"Maharashtra\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Karnal\",\"state\":\"Haryana\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bathinda\",\"state\":\"Punjab\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Jalna\",\"state\":\"Maharashtra\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Eluru\",\"state\":\"Andhra Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Barasat\",\"state\":\"West Bengal\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Kirari Suleman Nagar\",\"state\":\"Delhi\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Purnia\",\"state\":\"Bihar\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Satna\",\"state\":\"Madhya Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Mau\",\"state\":\"Uttar Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Sonipat\",\"state\":\"Haryana\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Farrukhabad\",\"state\":\"Uttar Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Durg\",\"state\":\"Chhattisgarh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Imphal\",\"state\":\"Manipur\",\"cost_low\":1500,\"cost_high\":2200,\"avg_cost\":1850,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Ratlam\",\"state\":\"Madhya Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Hapur\",\"state\":\"Uttar Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Arrah\",\"state\":\"Bihar\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Anantapur\",\"state\":\"Andhra Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Karimnagar\",\"state\":\"Telangana\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Etawah\",\"state\":\"Uttar Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Ambarnath\",\"state\":\"Maharashtra\",\"cost_low\":1500,\"cost_high\":2100,\"avg_cost\":1800,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"North Dumdum\",\"state\":\"West Bengal\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bharatpur\",\"state\":\"Rajasthan\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Begusarai\",\"state\":\"Bihar\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"New Delhi\",\"state\":\"Delhi\",\"cost_low\":2000,\"cost_high\":3500,\"avg_cost\":2750,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Gandhidham\",\"state\":\"Gujarat\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Baranagar\",\"state\":\"West Bengal\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Tiruvottiyur\",\"state\":\"Tamil Nadu\",\"cost_low\":1500,\"cost_high\":2100,\"avg_cost\":1800,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Pondicherry\",\"state\":\"Puducherry\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Katni\",\"state\":\"Madhya Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Secunderabad\",\"state\":\"Telangana\",\"cost_low\":1600,\"cost_high\":2300,\"avg_cost\":1950,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Naihati\",\"state\":\"West Bengal\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Yamunanagar\",\"state\":\"Haryana\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bidhannagar\",\"state\":\"West Bengal\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Pallavaram\",\"state\":\"Tamil Nadu\",\"cost_low\":1500,\"cost_high\":2100,\"avg_cost\":1800,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bidar\",\"state\":\"Karnataka\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Munger\",\"state\":\"Bihar\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Panchkula\",\"state\":\"Haryana\",\"cost_low\":1500,\"cost_high\":2200,\"avg_cost\":1850,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Burhanpur\",\"state\":\"Madhya Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Raurkela Industrial Township\",\"state\":\"Odisha\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Kharagpur\",\"state\":\"West Bengal\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Dindigul\",\"state\":\"Tamil Nadu\",\"cost_low\":1400,\"cost_high\":1950,\"avg_cost\":1675,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Gandhinagar\",\"state\":\"Gujarat\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Hospet\",\"state\":\"Karnataka\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Nangloi Jat\",\"state\":\"Delhi\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Malda\",\"state\":\"West Bengal\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Ongole\",\"state\":\"Andhra Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Deoghar\",\"state\":\"Jharkhand\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Chapra\",\"state\":\"Bihar\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Haldia\",\"state\":\"West Bengal\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Khandwa\",\"state\":\"Madhya Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Nandyal\",\"state\":\"Andhra Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Chittoor\",\"state\":\"Andhra Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Morena\",\"state\":\"Madhya Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Amroha\",\"state\":\"Uttar Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Anand\",\"state\":\"Gujarat\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bhind\",\"state\":\"Madhya Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bhalswa Jahangir Pur\",\"state\":\"Delhi\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Madhyamgram\",\"state\":\"West Bengal\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bhiwani\",\"state\":\"Haryana\",\"cost_low\":1300,\"cost_high\":1850,\"avg_cost\":1575,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Navi Mumbai Panvel Raigad\",\"state\":\"Maharashtra\",\"cost_low\":1800,\"cost_high\":2800,\"avg_cost\":2300,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Baharampur\",\"state\":\"West Bengal\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Ambala\",\"state\":\"Haryana\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Morvi\",\"state\":\"Gujarat\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Fatehpur\",\"state\":\"Uttar Pradesh\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Rae Bareli\",\"state\":\"Uttar Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Khora, Ghaziabad\",\"state\":\"Uttar Pradesh\",\"cost_low\":1400,\"cost_high\":2000,\"avg_cost\":1700,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bhusawal\",\"state\":\"Maharashtra\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Orai\",\"state\":\"Uttar Pradesh\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bahraich\",\"state\":\"Uttar Pradesh\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Vellore\",\"state\":\"Tamil Nadu\",\"cost_low\":1400,\"cost_high\":1950,\"avg_cost\":1675,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Mahesana\",\"state\":\"Gujarat\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Sambhal\",\"state\":\"Uttar Pradesh\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Raiganj\",\"state\":\"West Bengal\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Sirsa\",\"state\":\"Haryana\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Danapur\",\"state\":\"Bihar\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Serampore\",\"state\":\"West Bengal\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Sultan Pur Majra\",\"state\":\"Delhi\",\"cost_low\":1350,\"cost_high\":1900,\"avg_cost\":1625,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Guna\",\"state\":\"Madhya Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Jaunpur\",\"state\":\"Uttar Pradesh\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Panvel\",\"state\":\"Maharashtra\",\"cost_low\":1600,\"cost_high\":2400,\"avg_cost\":2000,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Shivpuri\",\"state\":\"Madhya Pradesh\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Surendranagar Dudhrej\",\"state\":\"Gujarat\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Unnao\",\"state\":\"Uttar Pradesh\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Hugli-Chinsurah\",\"state\":\"West Bengal\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Alappuzha\",\"state\":\"Kerala\",\"cost_low\":1450,\"cost_high\":2050,\"avg_cost\":1750,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Kottayam\",\"state\":\"Kerala\",\"cost_low\":1500,\"cost_high\":2100,\"avg_cost\":1800,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Machilipatnam\",\"state\":\"Andhra Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Shimla\",\"state\":\"Himachal Pradesh\",\"cost_low\":1800,\"cost_high\":2600,\"avg_cost\":2200,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Adoni\",\"state\":\"Andhra Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Tenali\",\"state\":\"Andhra Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Proddatur\",\"state\":\"Andhra Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Saharsa\",\"state\":\"Bihar\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Hindupur\",\"state\":\"Andhra Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Sasaram\",\"state\":\"Bihar\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Hajipur\",\"state\":\"Bihar\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bhimavaram\",\"state\":\"Andhra Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Dehri\",\"state\":\"Bihar\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Madanapalle\",\"state\":\"Andhra Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Siwan\",\"state\":\"Bihar\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bettiah\",\"state\":\"Bihar\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Guntakal\",\"state\":\"Andhra Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Srikakulam\",\"state\":\"Andhra Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Motihari\",\"state\":\"Bihar\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Dharmavaram\",\"state\":\"Andhra Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Gudivada\",\"state\":\"Andhra Pradesh\",\"cost_low\":1300,\"cost_high\":1800,\"avg_cost\":1550,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Narasaraopet\",\"state\":\"Andhra Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Bagaha\",\"state\":\"Bihar\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Tadipatri\",\"state\":\"Andhra Pradesh\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Kishanganj\",\"state\":\"Bihar\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Jamalpur\",\"state\":\"Bihar\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Suryapet\",\"state\":\"Telangana\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Miryalaguda\",\"state\":\"Telangana\",\"cost_low\":1250,\"cost_high\":1750,\"avg_cost\":1500,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Buxar\",\"state\":\"Bihar\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Jehanabad\",\"state\":\"Bihar\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Aurangabad\",\"state\":\"Bihar\",\"cost_low\":1200,\"cost_high\":1700,\"avg_cost\":1450,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"},{\"city\":\"Gangtok\",\"state\":\"Sikkim\",\"cost_low\":1600,\"cost_high\":2400,\"avg_cost\":2000,\"material_percent\":65,\"labor_percent\":35,\"confidence\":\"low\",\"last_verified\":\"2024-01\"}]}"));}),
"[project]/src/components/ConstructionMaterialCalculator.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calculator$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calculator$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calculator.js [app-ssr] (ecmascript) <export default as Calculator>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/package.js [app-ssr] (ecmascript) <export default as Package>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check-big.js [app-ssr] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/info.js [app-ssr] (ecmascript) <export default as Info>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layers.js [app-ssr] (ecmascript) <export default as Layers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.js [app-ssr] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$indian$2d$rupee$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__IndianRupee$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/indian-rupee.js [app-ssr] (ecmascript) <export default as IndianRupee>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-ssr] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$calculator$2f$CalculatorShell$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/calculator/CalculatorShell.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$calculator$2f$ResultCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/calculator/ResultCard.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Input.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Select.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$constructionData$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/src/data/constructionData.json (json)");
"use client";
;
;
;
;
;
;
;
;
const ConstructionMaterialCalculator = ()=>{
    const [area, setArea] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [city, setCity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [materials, setMaterials] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [materialPrices, setMaterialPrices] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    // Fetch material prices when city changes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const fetchPrices = async ()=>{
            if (!city) {
                setMaterialPrices(null);
                return;
            }
            const cityData = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$constructionData$2e$json__$28$json$29$__["default"].cities.find((c)=>c.city === city);
            if (!cityData) return;
            setIsLoading(true);
            try {
                const res = await fetch(`/api/material-prices/${encodeURIComponent(cityData.state)}`);
                if (res.ok) {
                    const data = await res.json();
                    setMaterialPrices(data);
                } else {
                    console.error("Failed to fetch material prices");
                    setMaterialPrices(null);
                }
            } catch (error) {
                console.error("Error fetching prices:", error);
                setMaterialPrices(null);
            } finally{
                setIsLoading(false);
            }
        };
        fetchPrices();
    }, [
        city
    ]);
    // Standard material consumption per 1000 sq ft (approximate)
    const calculateMaterials = ()=>{
        const areaVal = parseFloat(area);
        if (!isNaN(areaVal) && areaVal > 0) {
            // Base factors per sq ft
            const cement = areaVal * 0.4; // bags
            const sand = areaVal * 0.816; // cubic ft
            const aggregate = areaVal * 0.608; // cubic ft
            const steel = areaVal * 4; // kg
            const bricks = areaVal * 8; // pieces
            const flooring = areaVal * 1.3; // sq ft (including wastage)
            const paint = areaVal * 0.18; // litres
            // Cost Calculation Logic
            let costs = {};
            let stateName = '';
            if (city) {
                const cityData = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$constructionData$2e$json__$28$json$29$__["default"].cities.find((c)=>c.city === city);
                if (cityData) {
                    stateName = cityData.state;
                    if (materialPrices && materialPrices.state === stateName) {
                        costs = {
                            cement: Math.ceil(cement) * materialPrices.cement_bag,
                            steel: Math.ceil(steel) * materialPrices.steel_per_kg,
                            sand: Math.ceil(sand * (materialPrices.sand_per_ton / 20)),
                            // Estimate others based on ratios if not provided
                            aggregate: Math.ceil(aggregate * (materialPrices.sand_per_ton / 25)),
                            bricks: Math.ceil(bricks * (materialPrices.brick_per_1000 ? materialPrices.brick_per_1000 / 1000 : 8)),
                            paint: Math.ceil(paint * 250)
                        };
                    }
                }
            }
            setMaterials({
                cement: {
                    qty: Math.ceil(cement),
                    cost: costs.cement || 0
                },
                sand: {
                    qty: Math.ceil(sand),
                    cost: costs.sand || 0
                },
                aggregate: {
                    qty: Math.ceil(aggregate),
                    cost: costs.aggregate || 0
                },
                steel: {
                    qty: Math.ceil(steel),
                    cost: costs.steel || 0
                },
                bricks: {
                    qty: Math.ceil(bricks),
                    cost: costs.bricks || 0
                },
                flooring: {
                    qty: Math.ceil(flooring),
                    cost: 0
                },
                paint: {
                    qty: Math.ceil(paint),
                    cost: costs.paint || 0
                },
                state: stateName
            });
        } else {
            setMaterials(null);
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        calculateMaterials();
    }, [
        area,
        city,
        materialPrices
    ]);
    const cities = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$constructionData$2e$json__$28$json$29$__["default"].cities.sort((a, b)=>a.city.localeCompare(b.city));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$calculator$2f$CalculatorShell$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CalculatorShell"], {
        title: "Material Estimator",
        description: "Calculate required quantities and estimated costs of construction materials.",
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__["Package"], {
            className: "h-6 w-6"
        }, void 0, false, {
            fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
            lineNumber: 115,
            columnNumber: 13
        }, void 0),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$calculator$2f$CalculatorShell$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CalculatorInputs"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Select"], {
                        label: "Select City (for accurate pricing)",
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                            className: "h-5 w-5"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                            lineNumber: 120,
                            columnNumber: 17
                        }, void 0),
                        value: city,
                        onChange: (e)=>setCity(e.target.value),
                        options: [
                            {
                                value: "",
                                label: "Select your city"
                            },
                            ...cities.map((c)=>({
                                    value: c.city,
                                    label: c.city,
                                    subtext: c.state
                                }))
                        ]
                    }, void 0, false, {
                        fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                        lineNumber: 118,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                        label: "Built-up Area",
                        type: "number",
                        value: area,
                        onChange: (e)=>setArea(e.target.value),
                        placeholder: "e.g. 1000",
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calculator$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calculator$3e$__["Calculator"], {
                            className: "h-5 w-5"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                            lineNumber: 135,
                            columnNumber: 17
                        }, void 0),
                        helperText: "Enter the total slab area to estimate material quantities.",
                        min: 1
                    }, void 0, false, {
                        fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                        lineNumber: 129,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-blue-50 border border-blue-100 rounded-xl p-4 flex gap-3 mt-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__["Info"], {
                                className: "h-5 w-5 text-blue-500 shrink-0 mt-0.5"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                                lineNumber: 141,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-blue-800 leading-relaxed",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: "Note:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                                        lineNumber: 143,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    " These estimates are for standard residential construction (Ground Floor) using RCC frame structure.",
                                    materials?.state && ` Prices are based on ${materials.state} market averages.`
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                                lineNumber: 142,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                        lineNumber: 140,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                lineNumber: 117,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$calculator$2f$CalculatorShell$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CalculatorResults"], {
                children: isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "h-full flex flex-col items-center justify-center text-center p-12",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                            className: "h-8 w-8 text-primary animate-spin mb-4"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                            lineNumber: 152,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-muted-foreground",
                            children: "Fetching latest market rates..."
                        }, void 0, false, {
                            fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                            lineNumber: 153,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                    lineNumber: 151,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0)) : materials ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between mb-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                            className: "h-5 w-5 text-green-500"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                                            lineNumber: 159,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "font-heading font-bold text-foreground",
                                            children: "Required Materials"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                                            lineNumber: 160,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                                    lineNumber: 158,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                materials.state && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium",
                                    children: [
                                        "Prices for ",
                                        materials.state
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                                    lineNumber: 163,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                            lineNumber: 157,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$calculator$2f$ResultCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ResultCard"], {
                                    label: "Cement",
                                    value: materials.cement.qty.toLocaleString(),
                                    subtext: materials.cement.cost > 0 ? `Est: ₹${materials.cement.cost.toLocaleString()}` : "Bags (50kg)",
                                    icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                                        className: "h-5 w-5"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                                        lineNumber: 174,
                                        columnNumber: 24
                                    }, void 0),
                                    className: materials.cement.cost > 0 ? "border-l-4 border-l-primary" : ""
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                                    lineNumber: 170,
                                    columnNumber: 16
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$calculator$2f$ResultCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ResultCard"], {
                                    label: "Steel",
                                    value: materials.steel.qty.toLocaleString(),
                                    subtext: materials.steel.cost > 0 ? `Est: ₹${materials.steel.cost.toLocaleString()}` : "Kilograms (kg)",
                                    icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                                        className: "h-5 w-5"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                                        lineNumber: 181,
                                        columnNumber: 24
                                    }, void 0),
                                    className: materials.steel.cost > 0 ? "border-l-4 border-l-primary" : ""
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                                    lineNumber: 177,
                                    columnNumber: 16
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$calculator$2f$ResultCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ResultCard"], {
                                    label: "Sand",
                                    value: materials.sand.qty.toLocaleString(),
                                    subtext: materials.sand.cost > 0 ? `Est: ₹${materials.sand.cost.toLocaleString()}` : "Cubic Feet (cft)",
                                    icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                                        className: "h-5 w-5"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                                        lineNumber: 188,
                                        columnNumber: 24
                                    }, void 0)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                                    lineNumber: 184,
                                    columnNumber: 16
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$calculator$2f$ResultCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ResultCard"], {
                                    label: "Aggregate",
                                    value: materials.aggregate.qty.toLocaleString(),
                                    subtext: materials.aggregate.cost > 0 ? `Est: ₹${materials.aggregate.cost.toLocaleString()}` : "Cubic Feet (cft)",
                                    icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                                        className: "h-5 w-5"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                                        lineNumber: 194,
                                        columnNumber: 24
                                    }, void 0)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                                    lineNumber: 190,
                                    columnNumber: 16
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$calculator$2f$ResultCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ResultCard"], {
                                    label: "Bricks",
                                    value: materials.bricks.qty.toLocaleString(),
                                    subtext: materials.bricks.cost > 0 ? `Est: ₹${materials.bricks.cost.toLocaleString()}` : "Pieces",
                                    icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                                        className: "h-5 w-5"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                                        lineNumber: 200,
                                        columnNumber: 24
                                    }, void 0)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                                    lineNumber: 196,
                                    columnNumber: 16
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$calculator$2f$ResultCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ResultCard"], {
                                    label: "Paint",
                                    value: materials.paint.qty.toLocaleString(),
                                    subtext: materials.paint.cost > 0 ? `Est: ₹${materials.paint.cost.toLocaleString()}` : "Litres",
                                    icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                                        className: "h-5 w-5"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                                        lineNumber: 206,
                                        columnNumber: 24
                                    }, void 0)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                                    lineNumber: 202,
                                    columnNumber: 16
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                            lineNumber: 169,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        materials.state && materialPrices && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-4 p-3 bg-yellow-50 border border-yellow-100 rounded-lg text-xs text-yellow-800 flex items-start gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$indian$2d$rupee$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__IndianRupee$3e$__["IndianRupee"], {
                                    className: "h-4 w-4 shrink-0 mt-0.5"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                                    lineNumber: 212,
                                    columnNumber: 18
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: [
                                        "Cost estimates are approximate based on ",
                                        materials.state,
                                        " state averages (Cement: ₹",
                                        materialPrices.cement_bag,
                                        "/bag, Steel: ₹",
                                        materialPrices.steel_per_kg,
                                        "/kg). Actual market rates may vary."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                                    lineNumber: 213,
                                    columnNumber: 18
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                            lineNumber: 211,
                            columnNumber: 15
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                    lineNumber: 156,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "h-full flex flex-col items-center justify-center text-center p-12 bg-secondary/20 rounded-xl border border-dashed border-border",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-background p-4 rounded-full mb-4 shadow-sm",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__["Package"], {
                                className: "h-8 w-8 text-muted-foreground"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                                lineNumber: 222,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                            lineNumber: 221,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "text-lg font-bold text-foreground mb-2",
                            children: "Enter Details to Estimate"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                            lineNumber: 224,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-muted-foreground max-w-xs",
                            children: "Select your city and built-up area to get a material breakdown with cost estimates."
                        }, void 0, false, {
                            fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                            lineNumber: 225,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                    lineNumber: 220,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
                lineNumber: 149,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ConstructionMaterialCalculator.tsx",
        lineNumber: 112,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = ConstructionMaterialCalculator;
}),
];

//# sourceMappingURL=src_40297113._.js.map