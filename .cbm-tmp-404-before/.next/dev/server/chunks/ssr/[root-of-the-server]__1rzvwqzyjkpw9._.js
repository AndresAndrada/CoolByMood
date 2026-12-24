module.exports=[(()=>{"use strict";return["[project]/.cbm-tmp-404-before/app/icon.png.mjs { IMAGE => \"[project]/.cbm-tmp-404-before/app/icon.png (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$app$2f$icon$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/.cbm-tmp-404-before/app/icon.png (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$app$2f$icon$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 1500,
    height: 1500
};
}),"[project]/.cbm-tmp-404-before/app/products/[slug]/page.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "__debugCreateInstantConfigStack",
    ()=>__debugCreateInstantConfigStack,
    "__next_create_empty_gsp_error",
    ()=>__next_create_empty_gsp_error,
    "default",
    ()=>ProductPage,
    "generateMetadata",
    ()=>generateMetadata,
    "generateStaticParams",
    ()=>generateStaticParams,
    "instant",
    ()=>instant
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$components$2f$products$2f$product$2d$detail$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.cbm-tmp-404-before/components/products/product-detail.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$lib$2f$mock$2d$products$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.cbm-tmp-404-before/lib/mock-products.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$components$2f$ui$2f$buttons$2f$button$2d$back$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.cbm-tmp-404-before/components/ui/buttons/button-back.tsx [app-rsc] (ecmascript)");
;
;
;
;
;
const instant = false;
function findProduct(slug) {
    return __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$lib$2f$mock$2d$products$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mockProducts"].find((product)=>product.slug === slug);
}
async function generateStaticParams() {
    return __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$lib$2f$mock$2d$products$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mockProducts"].map((product)=>({
            slug: product.slug
        }));
}
async function generateMetadata({ params }) {
    const { slug } = await params;
    const product = findProduct(slug);
    if (!product) {
        return {
            title: "Producto no encontrado — coolbymood",
            description: "No encontramos el producto que buscabas. Volvé al catálogo para ver todas las opciones personalizables."
        };
    }
    return {
        title: `${product.name} — coolbymood`,
        description: product.shortDescription
    };
}
async function ProductPage({ params }) {
    const { slug } = await params;
    const product = findProduct(slug);
    if (!product) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$components$2f$ui$2f$buttons$2f$button$2d$back$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                children: "Volver a productos"
            }, void 0, false, {
                fileName: "[project]/.cbm-tmp-404-before/app/products/[slug]/page.tsx",
                lineNumber: 52,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$components$2f$products$2f$product$2d$detail$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ProductDetail"], {
                    product: product
                }, void 0, false, {
                    fileName: "[project]/.cbm-tmp-404-before/app/products/[slug]/page.tsx",
                    lineNumber: 55,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/.cbm-tmp-404-before/app/products/[slug]/page.tsx",
                lineNumber: 54,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/.cbm-tmp-404-before/app/products/[slug]/page.tsx",
        lineNumber: 51,
        columnNumber: 5
    }, this);
}
const __debugCreateInstantConfigStack = process.env.NODE_ENV !== 'production' ? function instant() {
    const error = new Error(' ');
    error.name = 'Instant Validation';
    return error;
} : null;
const __next_create_empty_gsp_error = function generateStaticParams() {
    return new Error('When using Cache Components, all `generateStaticParams` functions must return at least one result. This is to ensure that we can perform build-time validation that there is no other dynamic accesses that would cause a runtime error.\n\nLearn more: https://nextjs.org/docs/messages/empty-generate-static-params');
};
}),"[project]/.cbm-tmp-404-before/assets/coolbymood.png.mjs { IMAGE => \"[project]/.cbm-tmp-404-before/assets/coolbymood.png (static in ecmascript, tag client)\" } [app-rsc] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$assets$2f$coolbymood$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/.cbm-tmp-404-before/assets/coolbymood.png (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$assets$2f$coolbymood$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 1500,
    height: 1500,
    blurWidth: 8,
    blurHeight: 8,
    blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAwklEQVR42oWPMQuCQACFLzNodIiGfkBr/6DW5hoaGoV2/0KLECYEShItQTQ0hFtDBEFLg+FQDoUQcUNakRBKHddpNh5EDR+PB4/HeyCKIvALyoRhmIhhqABCiIMQlm3bbpimKVmWVSeEMBjjVKxJ4LpOUVXaJ1WRAq0rryVRWA76TXkxn/Ced82Bi3vMq63Kptfhjakui0OtttJHwvjs7AtxAwuejzsHD0Zpt51VA9/LBP4tizFKf/ZQIwl5sX9ffOMNLjO35JXj/PMAAAAASUVORK5CYII="
};
}),"[project]/.cbm-tmp-404-before/components/products/product-detail.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ProductDetail",
    ()=>ProductDetail
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-rsc] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$lib$2f$format$2d$ars$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.cbm-tmp-404-before/lib/format-ars.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$components$2f$products$2f$product$2d$purchase$2d$panel$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.cbm-tmp-404-before/components/products/product-purchase-panel.tsx [app-rsc] (ecmascript)");
;
;
;
;
function ProductDetail({ product }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid gap-8 lg:grid-cols-2 lg:gap-12",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                    src: product.img,
                    alt: product.name,
                    width: 800,
                    height: 800,
                    className: "h-auto w-full rounded-xl"
                }, void 0, false, {
                    fileName: "[project]/.cbm-tmp-404-before/components/products/product-detail.tsx",
                    lineNumber: 12,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/.cbm-tmp-404-before/components/products/product-detail.tsx",
                lineNumber: 11,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm text-ink/60",
                        children: product.category
                    }, void 0, false, {
                        fileName: "[project]/.cbm-tmp-404-before/components/products/product-detail.tsx",
                        lineNumber: 21,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "mt-2 font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl",
                        children: product.name
                    }, void 0, false, {
                        fileName: "[project]/.cbm-tmp-404-before/components/products/product-detail.tsx",
                        lineNumber: 22,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-4 text-base leading-relaxed text-ink/75",
                        children: product.shortDescription
                    }, void 0, false, {
                        fileName: "[project]/.cbm-tmp-404-before/components/products/product-detail.tsx",
                        lineNumber: 25,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-6 text-2xl font-medium text-ink",
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$lib$2f$format$2d$ars$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["formatARS"])(product.price)
                    }, void 0, false, {
                        fileName: "[project]/.cbm-tmp-404-before/components/products/product-detail.tsx",
                        lineNumber: 28,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$components$2f$products$2f$product$2d$purchase$2d$panel$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ProductPurchasePanel"], {
                        product: product
                    }, void 0, false, {
                        fileName: "[project]/.cbm-tmp-404-before/components/products/product-detail.tsx",
                        lineNumber: 32,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/.cbm-tmp-404-before/components/products/product-detail.tsx",
                lineNumber: 20,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/.cbm-tmp-404-before/components/products/product-detail.tsx",
        lineNumber: 10,
        columnNumber: 5
    }, this);
}
}),"[project]/.cbm-tmp-404-before/components/products/product-purchase-panel.tsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ProductPurchasePanel",
    ()=>ProductPurchasePanel
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const ProductPurchasePanel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call ProductPurchasePanel() from the server but ProductPurchasePanel is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/.cbm-tmp-404-before/components/products/product-purchase-panel.tsx", "ProductPurchasePanel");
}),"[project]/.cbm-tmp-404-before/components/products/product-purchase-panel.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$components$2f$products$2f$product$2d$purchase$2d$panel$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/.cbm-tmp-404-before/components/products/product-purchase-panel.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$components$2f$products$2f$product$2d$purchase$2d$panel$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/.cbm-tmp-404-before/components/ui/buttons/button-back.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ButtonBack
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
;
;
function ButtonBack({ children, className }) {
    const classes = [
        "inline-flex items-center gap-2 text-sm font-medium text-ink/70 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt",
        className
    ].filter(Boolean).join(" ");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
        href: "/products",
        className: classes,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "aria-hidden": "true",
                children: "←"
            }, void 0, false, {
                fileName: "[project]/.cbm-tmp-404-before/components/ui/buttons/button-back.tsx",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            children
        ]
    }, void 0, true, {
        fileName: "[project]/.cbm-tmp-404-before/components/ui/buttons/button-back.tsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
}),"[project]/.cbm-tmp-404-before/lib/format-ars.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


/**
 * Formats a value as Argentine pesos (ARS).
 *
 * ARS is integer-only, so the value is rounded with `Math.round` before
 * formatting (e.g. `12500.6 -> "$12.501"`). We intentionally avoid
 * `Intl.NumberFormat` with `style: "currency"` because it may emit the
 * "ARS" code or extra spacing; instead we group digits with
 * `toLocaleString("es-AR")` and prefix with a literal `$`.
 */ __turbopack_context__.s([
    "formatARS",
    ()=>formatARS
]);
function formatARS(value) {
    // Non-finite input (NaN, ±Infinity) has no meaningful amount; fall back to 0.
    if (!Number.isFinite(value)) {
        return "$0";
    }
    const rounded = Math.round(value);
    const grouped = rounded.toLocaleString("es-AR", {
        maximumFractionDigits: 0
    });
    return `$${grouped}`;
}
}),"[project]/.cbm-tmp-404-before/lib/mock-products.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "mockProducts",
    ()=>mockProducts
]);
/**
 * Small, typed mock catalog used by the home screen (and later the
 * products screens) until the database-backed catalog is available.
 *
 * Identifiers are English; product names and descriptions are Spanish
 * (Argentina) because they are customer-facing. Replace this constant
 * with a data-access service in a later spec without changing consumers.
 */ /**
 * A selectable option for a product (e.g. a size or a colour).
 * `id` is a stable English identifier; `label` is Spanish customer copy.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$assets$2f$coolbymood$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$assets$2f$coolbymood$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/.cbm-tmp-404-before/assets/coolbymood.png.mjs { IMAGE => "[project]/.cbm-tmp-404-before/assets/coolbymood.png (static in ecmascript, tag client)" } [app-rsc] (structured image object with data url, ecmascript)');
;
const mockProducts = [
    {
        id: 1,
        img: __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$assets$2f$coolbymood$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$assets$2f$coolbymood$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"].src,
        slug: "remera-oversize-estampada",
        name: "Remera oversize estampada",
        category: "Textiles",
        price: 18900,
        shortDescription: "Algodón pesado con tu estampa favorita.",
        variants: [
            {
                id: "size-s",
                label: "S"
            },
            {
                id: "size-m",
                label: "M",
                stock: 3
            },
            {
                id: "size-l",
                label: "L"
            },
            {
                id: "size-xl",
                label: "XL"
            }
        ]
    },
    {
        id: 2,
        img: __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$assets$2f$coolbymood$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$assets$2f$coolbymood$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"].src,
        slug: "buzo-canguro-personalizado",
        name: "Buzo canguro personalizado",
        category: "Textiles",
        price: 32500,
        shortDescription: "Abrigo cómodo con diseño a elección.",
        variants: [
            {
                id: "size-s",
                label: "S"
            },
            {
                id: "size-m",
                label: "M"
            },
            {
                id: "size-l",
                label: "L"
            },
            {
                id: "size-xl",
                label: "XL"
            }
        ]
    },
    {
        id: 3,
        img: __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$assets$2f$coolbymood$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$assets$2f$coolbymood$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"].src,
        slug: "botella-termica-con-nombre",
        name: "Botella térmica con nombre",
        category: "Bebidas y objetos",
        price: 15400,
        shortDescription: "Mantiene el frío y lleva tu nombre.",
        variants: [
            {
                id: "capacity-12oz",
                label: "12 oz"
            },
            {
                id: "capacity-17oz",
                label: "17 oz"
            }
        ]
    },
    {
        id: 4,
        img: __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$assets$2f$coolbymood$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$assets$2f$coolbymood$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"].src,
        slug: "taza-ceramica-ilustrada",
        name: "Taza de cerámica ilustrada",
        category: "Bebidas y objetos",
        price: 9800,
        stock: 5,
        shortDescription: "Ilustración original para el mate de la mañana."
    },
    {
        id: 5,
        img: __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$assets$2f$coolbymood$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$assets$2f$coolbymood$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"].src,
        slug: "planner-semanal-a5",
        name: "Planner semanal A5",
        category: "Papelería y planners",
        price: 7600,
        shortDescription: "Hojas suaves para organizar la semana."
    },
    {
        id: 6,
        img: __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$assets$2f$coolbymood$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$assets$2f$coolbymood$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"].src,
        slug: "stickers-troquelados-x12",
        name: "Stickers troquelados x12",
        category: "Stickers",
        price: 3200,
        shortDescription: "Doce calcos resistentes, listos para pegar."
    }
];
})]})(),"[externals]/next/dist/server/app-render/module-loading/track-module-loading.external.js [external] (next/dist/server/app-render/module-loading/track-module-loading.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/module-loading/track-module-loading.external.js", () => require("next/dist/server/app-render/module-loading/track-module-loading.external.js"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[project]/.cbm-tmp-404-before/app/icon.png (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/icon.0y4zry-lk30da.png" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));}),"[project]/.cbm-tmp-404-before/app/products/[slug]/page.tsx [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/.cbm-tmp-404-before/app/products/[slug]/page.tsx [app-rsc] (ecmascript)"));
}),"[project]/.cbm-tmp-404-before/assets/coolbymood.png (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/coolbymood.0y4zry-lk30da.png" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1rzvwqzyjkpw9._.js.map