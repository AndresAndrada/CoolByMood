(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return["[project]/.cbm-tmp-404-before/assets/coolbymood.png.mjs { IMAGE => \"[project]/.cbm-tmp-404-before/assets/coolbymood.png (static in ecmascript, tag client)\" } [app-client] (structured image object with data url, ecmascript)",((__turbopack_context__) => {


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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/.cbm-tmp-404-before/components/ui/cart-link.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CartLink",
    ()=>CartLink
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa6$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-icons/fa6/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$hooks$2f$use$2d$cart$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.cbm-tmp-404-before/hooks/use-cart.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const focusRing = "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt";
function CartLink() {
    _s();
    const { count } = (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$hooks$2f$use$2d$cart$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"])();
    const label = count === 0 ? "Carrito" : count === 1 ? "Carrito, 1 producto" : `Carrito, ${count} productos`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        href: "/cart",
        "aria-label": label,
        className: `transition-colors hover:text-ink ${focusRing} flex`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fa6$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FaCartPlus"], {
                size: 20
            }, void 0, false, {
                fileName: "[project]/.cbm-tmp-404-before/components/ui/cart-link.tsx",
                lineNumber: 27,
                columnNumber: 7
            }, this),
            count > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "aria-hidden": "true",
                className: "ml-2 inline-flex min-w-5 items-center justify-center rounded-full bg-cobalt px-1.5 text-xs font-semibold text-paper",
                children: count
            }, void 0, false, {
                fileName: "[project]/.cbm-tmp-404-before/components/ui/cart-link.tsx",
                lineNumber: 29,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/.cbm-tmp-404-before/components/ui/cart-link.tsx",
        lineNumber: 22,
        columnNumber: 5
    }, this);
}
_s(CartLink, "78Z428ZJhpDZEsoSr8BUcJwfvLQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$hooks$2f$use$2d$cart$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"]
    ];
});
_c = CartLink;
var _c;
__turbopack_context__.k.register(_c, "CartLink");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/.cbm-tmp-404-before/components/ui/navbar.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Navbar",
    ()=>Navbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$assets$2f$coolbymood$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$assets$2f$coolbymood$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__ = __turbopack_context__.i('[project]/.cbm-tmp-404-before/assets/coolbymood.png.mjs { IMAGE => "[project]/.cbm-tmp-404-before/assets/coolbymood.png (static in ecmascript, tag client)" } [app-client] (structured image object with data url, ecmascript)');
var __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$components$2f$ui$2f$cart$2d$link$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.cbm-tmp-404-before/components/ui/cart-link.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$hooks$2f$useAuth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.cbm-tmp-404-before/hooks/useAuth.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$lib$2f$navigation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.cbm-tmp-404-before/lib/navigation.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$ri$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-icons/ri/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$io5$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-icons/io5/index.mjs [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
;
const focusRing = "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt";
function Navbar() {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$hooks$2f$useAuth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSessionLifecycle"])();
    const { user, logout, status, retry } = (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$hooks$2f$useAuth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"])();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const navLinks = [
        {
            href: "/",
            label: "Inicio",
            exact: true
        },
        {
            href: "/products",
            label: "Productos",
            exact: false
        },
        {
            href: "/about-us",
            label: "Nosotros",
            exact: true
        },
        ...user ? [
            {
                href: "/profile",
                label: "Mi perfil",
                exact: true
            }
        ] : [],
        ...status === "signed-out" ? [
            {
                href: "/auth/sign-in",
                label: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$io5$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IoLogIn"], {
                    size: 20,
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/.cbm-tmp-404-before/components/ui/navbar.tsx",
                    lineNumber: 31,
                    columnNumber: 66
                }, this),
                exact: true
            }
        ] : [],
        ...user?.role === "admin" ? [
            {
                href: "/admin",
                label: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$ri$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RiAdminFill"], {
                    size: 20,
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/.cbm-tmp-404-before/components/ui/navbar.tsx",
                    lineNumber: 32,
                    columnNumber: 58
                }, this),
                exact: false,
                ariaLabel: "Administración"
            }
        ] : []
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "border-b border-ink/10 bg-paper",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                "aria-label": "Navegación principal",
                className: "mx-auto flex max-w-6xl flex-wrap items-center justify-between px-1 py-2 sm:px-6 sm:py-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/",
                        className: `font-display justify-center items-center flex text-xl font-semibold tracking-tight text-ink transition-colors hover:text-cobalt max-h-20 ${focusRing}`,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                            src: __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$assets$2f$coolbymood$2e$png$2e$mjs__$7b$__IMAGE__$3d3e$__$225b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$assets$2f$coolbymood$2e$png__$28$static__in__ecmascript$2c$__tag__client$2922$__$7d$__$5b$app$2d$client$5d$__$28$structured__image__object__with__data__url$2c$__ecmascript$29$__["default"],
                            alt: "coolbymood",
                            width: 80,
                            height: 80,
                            className: "h-32 w-32",
                            loading: "eager"
                        }, void 0, false, {
                            fileName: "[project]/.cbm-tmp-404-before/components/ui/navbar.tsx",
                            lineNumber: 45,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/.cbm-tmp-404-before/components/ui/navbar.tsx",
                        lineNumber: 41,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "flex flex-wrap items-baseline gap-x-5 gap-y-1 text-sm text-ink/80",
                        children: [
                            navLinks.map((link)=>{
                                const active = (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$lib$2f$navigation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isActivePath"])(pathname, link.href, link.exact);
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: link.href,
                                        "aria-label": link.ariaLabel,
                                        "aria-current": active ? pathname === link.href ? "page" : "true" : undefined,
                                        className: `transition-colors ${active ? "text-amber-700" : "hover:text-ink"} ${focusRing}`,
                                        children: link.label
                                    }, void 0, false, {
                                        fileName: "[project]/.cbm-tmp-404-before/components/ui/navbar.tsx",
                                        lineNumber: 59,
                                        columnNumber: 17
                                    }, this)
                                }, link.href, false, {
                                    fileName: "[project]/.cbm-tmp-404-before/components/ui/navbar.tsx",
                                    lineNumber: 58,
                                    columnNumber: 15
                                }, this);
                            }),
                            status === "checking" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                role: "status",
                                children: "Verificando sesión…"
                            }, void 0, false, {
                                fileName: "[project]/.cbm-tmp-404-before/components/ui/navbar.tsx",
                                lineNumber: 70,
                                columnNumber: 37
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$components$2f$ui$2f$cart$2d$link$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CartLink"], {}, void 0, false, {
                                    fileName: "[project]/.cbm-tmp-404-before/components/ui/navbar.tsx",
                                    lineNumber: 72,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/.cbm-tmp-404-before/components/ui/navbar.tsx",
                                lineNumber: 71,
                                columnNumber: 11
                            }, this),
                            user && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: logout,
                                    className: focusRing,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$io5$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IoLogOut"], {
                                        size: 20,
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/.cbm-tmp-404-before/components/ui/navbar.tsx",
                                        lineNumber: 74,
                                        columnNumber: 71
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/.cbm-tmp-404-before/components/ui/navbar.tsx",
                                    lineNumber: 74,
                                    columnNumber: 24
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/.cbm-tmp-404-before/components/ui/navbar.tsx",
                                lineNumber: 74,
                                columnNumber: 20
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/.cbm-tmp-404-before/components/ui/navbar.tsx",
                        lineNumber: 54,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/.cbm-tmp-404-before/components/ui/navbar.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            status === "unavailable" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                role: "alert",
                className: "mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 px-4 pb-2 text-sm sm:px-6",
                children: [
                    "No pudimos verificar tu sesión.",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: retry,
                        className: `min-h-11 font-semibold text-cobalt underline ${focusRing}`,
                        children: "Reintentar"
                    }, void 0, false, {
                        fileName: "[project]/.cbm-tmp-404-before/components/ui/navbar.tsx",
                        lineNumber: 80,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/.cbm-tmp-404-before/components/ui/navbar.tsx",
                lineNumber: 78,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/.cbm-tmp-404-before/components/ui/navbar.tsx",
        lineNumber: 36,
        columnNumber: 5
    }, this);
}
_s(Navbar, "dw6tJtfcW8/OCecf3uPPrr/eUsA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$hooks$2f$useAuth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSessionLifecycle"],
        __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$hooks$2f$useAuth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = Navbar;
var _c;
__turbopack_context__.k.register(_c, "Navbar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/.cbm-tmp-404-before/hooks/use-cart.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useCart",
    ()=>useCart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$stores$2f$cart$2d$store$2f$cart$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.cbm-tmp-404-before/stores/cart-store/cart-store.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
/**
 * Reads the persistent cart store and hydrates it once after mount.
 *
 * `count` is the sum of every line quantity, so it matches the number of
 * products in the cart rather than the number of distinct lines.
 */ /**
 * Module-level in-flight guard so multiple consumers mount a single
 * rehydration and cannot overwrite a line added after hydration.
 */ let hydrationInFlight = false;
function useCart() {
    _s();
    const hasHydrated = (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$stores$2f$cart$2d$store$2f$cart$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCartStore"])({
        "useCart.useCartStore[hasHydrated]": (state)=>state.hasHydrated
    }["useCart.useCartStore[hasHydrated]"]);
    const lines = (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$stores$2f$cart$2d$store$2f$cart$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCartStore"])({
        "useCart.useCartStore[lines]": (state)=>state.lines
    }["useCart.useCartStore[lines]"]);
    const notice = (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$stores$2f$cart$2d$store$2f$cart$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCartStore"])({
        "useCart.useCartStore[notice]": (state)=>state.notice
    }["useCart.useCartStore[notice]"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useCart.useEffect": ()=>{
            if (hasHydrated || hydrationInFlight) {
                return;
            }
            hydrationInFlight = true;
            try {
                Promise.resolve(__TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$stores$2f$cart$2d$store$2f$cart$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCartStore"].persist.rehydrate()).catch({
                    "useCart.useEffect": ()=>{
                    // A failed read leaves the neutral empty cart in place.
                    }
                }["useCart.useEffect"]);
            } catch  {
                hydrationInFlight = false;
            } finally{
                hydrationInFlight = false;
            }
        }
    }["useCart.useEffect"], [
        hasHydrated
    ]);
    const count = lines.reduce((sum, line)=>sum + line.quantity, 0);
    return {
        hasHydrated,
        lines,
        notice,
        count
    };
}
_s(useCart, "giNzlA+F9IRUJ+rNEL1BNVPmiSo=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$stores$2f$cart$2d$store$2f$cart$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCartStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$stores$2f$cart$2d$store$2f$cart$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCartStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$stores$2f$cart$2d$store$2f$cart$2d$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCartStore"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/.cbm-tmp-404-before/hooks/useAuth.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useAuth",
    ()=>useAuth,
    "useProtectedAccess",
    ()=>useProtectedAccess,
    "useSessionLifecycle",
    ()=>useSessionLifecycle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$stores$2f$auth$2d$store$2f$authStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.cbm-tmp-404-before/stores/auth-store/authStore.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$services$2f$data$3a$1be4e6__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/.cbm-tmp-404-before/services/data:1be4e6 [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$services$2f$data$3a$c551c5__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/.cbm-tmp-404-before/services/data:c551c5 [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$services$2f$data$3a$e5bc91__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/.cbm-tmp-404-before/services/data:e5bc91 [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$services$2f$data$3a$bd7ed8__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/.cbm-tmp-404-before/services/data:bd7ed8 [app-client] (ecmascript) <text/javascript>");
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
let sessionChanges;
function checkSession(version) {
    const { resolve } = __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$stores$2f$auth$2d$store$2f$authStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authStore"].getState();
    if (!navigator.onLine) return resolve("unavailable", version);
    void (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$services$2f$data$3a$1be4e6__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["currentUser"])().then((user)=>resolve(user, version), ()=>resolve("unavailable", version));
}
function verify() {
    const { status, requestVersion, begin } = __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$stores$2f$auth$2d$store$2f$authStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authStore"].getState();
    // A pending check or account mutation already owns this version.
    if (status === "checking" && requestVersion !== 0) return;
    checkSession(begin());
}
function useSessionLifecycle() {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useSessionLifecycle.useEffect": ()=>{
            function onVisibility() {
                if (document.visibilityState === "visible") verify();
            }
            function offline() {
                const { begin, resolve } = __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$stores$2f$auth$2d$store$2f$authStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authStore"].getState();
                resolve("unavailable", begin());
            }
            // Another tab's login/logout supersedes even a pending check. Never send identity.
            sessionChanges = new BroadcastChannel("cbm-session-changes");
            sessionChanges.onmessage = ({
                "useSessionLifecycle.useEffect": ()=>checkSession(__TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$stores$2f$auth$2d$store$2f$authStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authStore"].getState().begin())
            })["useSessionLifecycle.useEffect"];
            verify();
            document.addEventListener("visibilitychange", onVisibility);
            window.addEventListener("focus", verify);
            window.addEventListener("online", verify);
            window.addEventListener("offline", offline);
            return ({
                "useSessionLifecycle.useEffect": ()=>{
                    sessionChanges?.close();
                    sessionChanges = undefined;
                    document.removeEventListener("visibilitychange", onVisibility);
                    window.removeEventListener("focus", verify);
                    window.removeEventListener("online", verify);
                    window.removeEventListener("offline", offline);
                }
            })["useSessionLifecycle.useEffect"];
        }
    }["useSessionLifecycle.useEffect"], []);
}
_s(useSessionLifecycle, "OD7bBpZva5O2jO+Puf00hKivP7c=");
function useProtectedAccess(owner) {
    _s1();
    const { user } = useAuth();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const matches = user !== null && user.id === owner.id && user.role === owner.role;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useProtectedAccess.useEffect": ()=>{
            // Re-run the route's server guard with the new account's cookie.
            if (user && !matches) router.refresh();
        }
    }["useProtectedAccess.useEffect"], [
        matches,
        router,
        user
    ]);
    return matches;
}
_s1(useProtectedAccess, "VvmgW5gML8gtJ8g+p6fOEJP2gYk=", false, function() {
    return [
        useAuth,
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
function useAuth() {
    _s2();
    const { status, identity, begin, resolve } = (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$stores$2f$auth$2d$store$2f$authStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authStore"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    async function login(id, password) {
        const version = begin();
        try {
            const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$services$2f$data$3a$c551c5__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["signIn"])(id, password);
            if (result.ok) sessionChanges?.postMessage("changed");
            if (__TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$stores$2f$auth$2d$store$2f$authStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authStore"].getState().requestVersion !== version) return result;
            if (result.ok) {
                resolve(result.user, version);
                router.replace(result.user.role === "admin" ? "/admin" : "/profile");
            } else {
                checkSession(version);
            }
            return result;
        } catch (error) {
            resolve("unavailable", version);
            throw error;
        }
    }
    async function logout() {
        const version = begin();
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$services$2f$data$3a$e5bc91__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["signOut"])();
            sessionChanges?.postMessage("changed");
            if (__TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$stores$2f$auth$2d$store$2f$authStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authStore"].getState().requestVersion !== version) return;
            resolve(null, version);
            router.replace("/");
        } catch  {
            resolve("unavailable", version);
        }
    }
    return {
        status,
        user: status === "authenticated" ? identity : null,
        login,
        logout,
        saveProfile: __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$services$2f$data$3a$bd7ed8__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["saveProfile"],
        retry: verify
    };
}
_s2(useAuth, "fN7XvhJ+p5oE6+Xlo0NJmXpxjC8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/.cbm-tmp-404-before/lib/auth-session.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "isSessionActive",
    ()=>isSessionActive,
    "resolveVerification",
    ()=>resolveVerification
]);
function isSessionActive(session, today) {
    return session != null && session.expires > today;
}
function resolveVerification(state, outcome, requestVersion) {
    if (requestVersion !== state.requestVersion) return state;
    if (outcome === "unavailable") return {
        ...state,
        status: "unavailable"
    };
    if (outcome === null) return {
        requestVersion,
        status: "signed-out",
        identity: null
    };
    const { id, role } = outcome;
    return {
        requestVersion,
        status: "authenticated",
        identity: {
            id,
            role
        }
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/.cbm-tmp-404-before/lib/navigation.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "isActivePath",
    ()=>isActivePath
]);
function isActivePath(pathname, href, exact = false) {
    if (exact || href === "/") return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/.cbm-tmp-404-before/lib/validation/cart.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CART_LIMITS",
    ()=>CART_LIMITS,
    "cartLineSchema",
    ()=>cartLineSchema,
    "cartRequestSchema",
    ()=>cartRequestSchema
]);
/**
 * Shared cart validation schemas (Spec 002, RD18/RD22/RD23/RD24/RD26).
 *
 * This module may only import the external `zod` package so that the
 * `.mjs` unit tests can import it directly under Node type stripping.
 * Unknown fields (for example forged `price`, `total` or `stock` values)
 * are stripped by Zod's default object behavior.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$preprocess$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-client] (ecmascript) <export * as z .preprocess>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-client] (ecmascript) <export * as z .string>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-client] (ecmascript) <export * as z .object>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-client] (ecmascript) <export * as z .number>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-client] (ecmascript) <export * as z .array>");
;
const CART_LIMITS = {
    maxLines: 50,
    maxLineNotes: 500,
    maxTotalNotes: 5000
};
/** Maps `null`, `undefined` and whitespace-only strings to `undefined`. */ function emptyToUndefined(value) {
    if (value === null || value === undefined) {
        return undefined;
    }
    if (typeof value === "string" && value.trim() === "") {
        return undefined;
    }
    return value;
}
const optionalVariantIdSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$preprocess$3e$__["z"].preprocess(emptyToUndefined, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string({
    error: "La variante debe ser texto"
}).trim().min(1, "La variante no puede estar vacía").optional());
const optionalNotesSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$preprocess$3e$__["z"].preprocess(emptyToUndefined, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string({
    error: "Las notas deben ser texto"
}).trim().max(CART_LIMITS.maxLineNotes, `Las notas de la línea no pueden superar los ${CART_LIMITS.maxLineNotes} caracteres`).optional());
const cartLineSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    productId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number({
        error: "El producto es obligatorio"
    }).int("El producto debe ser un identificador válido").positive("El producto debe ser un identificador válido"),
    variantId: optionalVariantIdSchema,
    // Positivity and integer validity are enforced by the catalog service as
    // line-scoped errors inside the 200 partial-valid response (RD25).
    quantity: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number({
        error: "La cantidad debe ser un número"
    }),
    notes: optionalNotesSchema
});
const cartRequestSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    lines: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(cartLineSchema).min(1, "Agregá al menos un producto al carrito").max(CART_LIMITS.maxLines, `El carrito admite como máximo ${CART_LIMITS.maxLines} líneas`)
}).superRefine((value, ctx)=>{
    const totalNotes = value.lines.reduce((sum, line)=>sum + (line.notes?.length ?? 0), 0);
    if (totalNotes > CART_LIMITS.maxTotalNotes) {
        ctx.addIssue({
            code: "custom",
            message: `Las notas del carrito no pueden superar los ${CART_LIMITS.maxTotalNotes} caracteres en total`,
            path: [
                "lines"
            ]
        });
    }
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/.cbm-tmp-404-before/services/cart-service.ts [app-client] (ecmascript)",((__turbopack_context__) => {


/**
 * Pure cart, pricing and availability logic (Spec 002, RF-001/RF-006/
 * RF-014/RF-015/RF-023/RF-024, RD19/RD22/RD23/RD25/RD26).
 *
 * This module intentionally has no runtime project-internal imports. The
 * catalog, the `formatARS` formatter and the limit constants are injected
 * by the caller, so the `.mjs` unit tests can import it directly under
 * Node type stripping.
 */ __turbopack_context__.s([
    "CART_STORAGE_VERSION",
    ()=>CART_STORAGE_VERSION,
    "cartLineKey",
    ()=>cartLineKey,
    "checkAvailability",
    ()=>checkAvailability,
    "computeLineTotal",
    ()=>computeLineTotal,
    "computeOrderTotal",
    ()=>computeOrderTotal,
    "normalizeCart",
    ()=>normalizeCart,
    "readVersionedCart",
    ()=>readVersionedCart,
    "validateCartAgainstCatalog",
    ()=>validateCartAgainstCatalog,
    "wrapVersionedCart",
    ()=>wrapVersionedCart
]);
const CART_STORAGE_VERSION = 1;
function cartLineKey(line) {
    return JSON.stringify([
        line.productId,
        line.variantId ?? "",
        line.notes ?? ""
    ]);
}
function isRecord(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}
function normalizeText(value) {
    if (value === undefined || value === null) {
        return {
            ok: true,
            value: undefined
        };
    }
    if (typeof value !== "string") {
        return {
            ok: false
        };
    }
    const trimmed = value.trim();
    return {
        ok: true,
        value: trimmed.length > 0 ? trimmed : undefined
    };
}
function identityFields(line, variantId) {
    return {
        productId: line.productId,
        quantity: line.quantity,
        ...variantId !== undefined ? {
            variantId
        } : {},
        ...line.notes !== undefined ? {
            notes: line.notes
        } : {}
    };
}
function computeLineTotal(unitPrice, quantity) {
    if (!Number.isFinite(unitPrice) || !Number.isFinite(quantity)) {
        return 0;
    }
    const total = Math.round(unitPrice * quantity);
    return Number.isFinite(total) ? total : 0;
}
function computeOrderTotal(lineTotals) {
    let sum = 0;
    for (const value of lineTotals){
        if (Number.isFinite(value)) {
            sum += value;
        }
    }
    const rounded = Math.round(sum);
    return Number.isFinite(rounded) ? Math.max(0, rounded) : 0;
}
function normalizeCart(lines, limits) {
    if (!Array.isArray(lines)) {
        return {
            ok: false,
            errors: [
                {
                    code: "INVALID_CART",
                    field: "lines",
                    message: "El carrito no es válido."
                }
            ]
        };
    }
    const errors = [];
    const normalized = [];
    lines.forEach((rawLine, index)=>{
        if (!isRecord(rawLine)) {
            errors.push({
                code: "INVALID_LINE",
                field: `lines.${index}`,
                message: "La línea del carrito no es válida."
            });
            return;
        }
        const productId = rawLine.productId;
        if (typeof productId !== "number" || !Number.isInteger(productId) || productId <= 0) {
            errors.push({
                code: "INVALID_PRODUCT_ID",
                field: `lines.${index}.productId`,
                message: "El producto de la línea no es válido."
            });
            return;
        }
        const quantity = rawLine.quantity;
        if (typeof quantity !== "number" || !Number.isInteger(quantity) || quantity <= 0) {
            errors.push({
                code: "INVALID_QUANTITY",
                field: `lines.${index}.quantity`,
                message: "La cantidad debe ser un número entero mayor a cero."
            });
            return;
        }
        const variant = normalizeText(rawLine.variantId);
        if (!variant.ok) {
            errors.push({
                code: "INVALID_LINE",
                field: `lines.${index}.variantId`,
                message: "La variante de la línea no es válida."
            });
            return;
        }
        const notes = normalizeText(rawLine.notes);
        if (!notes.ok) {
            errors.push({
                code: "INVALID_LINE",
                field: `lines.${index}.notes`,
                message: "Las notas de la línea no son válidas."
            });
            return;
        }
        if (notes.value !== undefined && notes.value.length > limits.maxLineNotes) {
            errors.push({
                code: "NOTES_TOO_LONG",
                field: `lines.${index}.notes`,
                message: `Las notas de la línea no pueden superar los ${limits.maxLineNotes} caracteres.`
            });
            return;
        }
        const line = {
            productId,
            quantity
        };
        if (variant.value !== undefined) {
            line.variantId = variant.value;
        }
        if (notes.value !== undefined) {
            line.notes = notes.value;
        }
        const existing = normalized.find((candidate)=>candidate.productId === line.productId && candidate.variantId === line.variantId && candidate.notes === line.notes);
        if (existing) {
            existing.quantity += line.quantity;
        } else {
            normalized.push(line);
        }
    });
    if (normalized.length > limits.maxLines) {
        errors.push({
            code: "TOO_MANY_LINES",
            field: "lines",
            message: `El carrito admite como máximo ${limits.maxLines} líneas.`
        });
    }
    const totalNotes = normalized.reduce((sum, line)=>sum + (line.notes?.length ?? 0), 0);
    if (totalNotes > limits.maxTotalNotes) {
        errors.push({
            code: "TOTAL_NOTES_TOO_LONG",
            field: "lines",
            message: `Las notas del carrito no pueden superar los ${limits.maxTotalNotes} caracteres en total.`
        });
    }
    if (errors.length > 0) {
        return {
            ok: false,
            errors
        };
    }
    return {
        ok: true,
        lines: normalized
    };
}
function wrapVersionedCart(lines) {
    return {
        version: CART_STORAGE_VERSION,
        lines: lines.map((line)=>({
                ...line
            }))
    };
}
function readVersionedCart(raw, limits) {
    if (raw === null || raw === undefined) {
        return {
            status: "empty",
            notice: false
        };
    }
    if (typeof raw !== "string") {
        return {
            status: "empty",
            notice: true
        };
    }
    if (raw.trim() === "") {
        return {
            status: "empty",
            notice: false
        };
    }
    let parsed;
    try {
        parsed = JSON.parse(raw);
    } catch  {
        return {
            status: "empty",
            notice: true
        };
    }
    if (!isRecord(parsed) || parsed.version !== CART_STORAGE_VERSION || !Array.isArray(parsed.lines)) {
        return {
            status: "empty",
            notice: true
        };
    }
    const normalized = normalizeCart(parsed.lines, limits);
    if (!normalized.ok) {
        return {
            status: "empty",
            notice: true
        };
    }
    return {
        status: "ok",
        lines: normalized.lines
    };
}
function checkAvailability(product, variant, quantity) {
    const effectiveStock = variant && variant.stock !== undefined ? variant.stock : product.stock;
    if (effectiveStock === undefined) {
        return {
            available: true
        };
    }
    const availableQuantity = Number.isFinite(effectiveStock) ? Math.max(0, Math.floor(effectiveStock)) : 0;
    return {
        available: quantity <= availableQuantity,
        availableQuantity
    };
}
function insufficientStockMessage(product, availableQuantity) {
    if (availableQuantity <= 0) {
        return `No hay stock disponible de ${product.name}.`;
    }
    const unit = availableQuantity === 1 ? "unidad disponible" : "unidades disponibles";
    return `Solo hay ${availableQuantity} ${unit} de ${product.name}.`;
}
function validateCartAgainstCatalog(lines, catalog, formatARS) {
    const results = lines.map((line)=>{
        const variantId = typeof line.variantId === "string" && line.variantId.trim() !== "" ? line.variantId.trim() : undefined;
        const invalid = (code, message, product, variant)=>({
                valid: false,
                ...identityFields(line, variantId),
                ...product ? {
                    productName: product.name
                } : {},
                ...variant ? {
                    variantLabel: variant.label
                } : {},
                error: {
                    code,
                    message
                }
            });
        const product = catalog.find((candidate)=>candidate.id === line.productId);
        if (!product) {
            return invalid("UNKNOWN_PRODUCT", "Este producto ya no está disponible.");
        }
        if (!Number.isInteger(line.quantity) || line.quantity <= 0) {
            return invalid("INVALID_QUANTITY", "La cantidad debe ser un número entero mayor a cero.", product);
        }
        let variant;
        const hasVariants = Array.isArray(product.variants) && product.variants.length > 0;
        if (hasVariants) {
            if (variantId === undefined) {
                return invalid("VARIANT_REQUIRED", "Elegí una variante para este producto.", product);
            }
            variant = product.variants?.find((candidate)=>candidate.id === variantId);
            if (!variant) {
                return invalid("UNKNOWN_VARIANT", "La variante elegida ya no está disponible.", product);
            }
        } else if (variantId !== undefined) {
            return invalid("UNKNOWN_VARIANT", "La variante elegida ya no está disponible.", product);
        }
        if (!Number.isFinite(product.price) || product.price < 0) {
            return invalid("INVALID_PRICE", "No pudimos obtener el precio de este producto.", product, variant);
        }
        const availability = checkAvailability(product, variant, line.quantity);
        if (!availability.available) {
            return invalid("INSUFFICIENT_STOCK", insufficientStockMessage(product, availability.availableQuantity ?? 0), product, variant);
        }
        const unitPrice = Math.round(product.price);
        const lineTotal = computeLineTotal(unitPrice, line.quantity);
        return {
            valid: true,
            ...identityFields(line, variantId),
            productName: product.name,
            ...variant ? {
                variantLabel: variant.label
            } : {},
            unitPrice,
            unitPriceFormatted: formatARS(unitPrice),
            lineTotal,
            lineTotalFormatted: formatARS(lineTotal)
        };
    });
    const validLines = results.filter((result)=>result.valid);
    const orderTotal = computeOrderTotal(validLines.map((line)=>line.lineTotal));
    return {
        lines: results,
        orderTotal,
        orderTotalFormatted: formatARS(orderTotal),
        currency: "ARS",
        hasInvalidLines: results.some((result)=>!result.valid)
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/.cbm-tmp-404-before/services/data:1be4e6 [app-client] (ecmascript) <text/javascript>",((__turbopack_context__) => {


__turbopack_context__.s([
    "currentUser",
    ()=>$$RSC_SERVER_ACTION_0
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
/* __next_internal_action_entry_do_not_use__ [{"00a8174493f9d13d5c0e0ea9a4a3402a2476c7e67e":{"name":"currentUser"}},".cbm-tmp-404-before/services/authService.ts",""] */ "use turbopack: no side effects";
;
const $$RSC_SERVER_ACTION_0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("00a8174493f9d13d5c0e0ea9a4a3402a2476c7e67e", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "currentUser");
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/.cbm-tmp-404-before/services/data:bd7ed8 [app-client] (ecmascript) <text/javascript>",((__turbopack_context__) => {


__turbopack_context__.s([
    "saveProfile",
    ()=>$$RSC_SERVER_ACTION_3
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
/* __next_internal_action_entry_do_not_use__ [{"601220f788a698083cd22fd96c2d78d3c9a9e9d2e0":{"name":"saveProfile"}},".cbm-tmp-404-before/services/authService.ts",""] */ "use turbopack: no side effects";
;
const $$RSC_SERVER_ACTION_3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("601220f788a698083cd22fd96c2d78d3c9a9e9d2e0", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "saveProfile");
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/.cbm-tmp-404-before/services/data:c551c5 [app-client] (ecmascript) <text/javascript>",((__turbopack_context__) => {


__turbopack_context__.s([
    "signIn",
    ()=>$$RSC_SERVER_ACTION_1
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
/* __next_internal_action_entry_do_not_use__ [{"60fff6480416a99a6db02785c8830f9a96f1e2e01f":{"name":"signIn"}},".cbm-tmp-404-before/services/authService.ts",""] */ "use turbopack: no side effects";
;
const $$RSC_SERVER_ACTION_1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("60fff6480416a99a6db02785c8830f9a96f1e2e01f", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "signIn");
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/.cbm-tmp-404-before/services/data:e5bc91 [app-client] (ecmascript) <text/javascript>",((__turbopack_context__) => {


__turbopack_context__.s([
    "signOut",
    ()=>$$RSC_SERVER_ACTION_2
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
/* __next_internal_action_entry_do_not_use__ [{"0033dd8d30aa619a606fd29c07af72a3b0ba8502fa":{"name":"signOut"}},".cbm-tmp-404-before/services/authService.ts",""] */ "use turbopack: no side effects";
;
const $$RSC_SERVER_ACTION_2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("0033dd8d30aa619a606fd29c07af72a3b0ba8502fa", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "signOut");
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/.cbm-tmp-404-before/stores/auth-store/authStore.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "authStore",
    ()=>authStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/react.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/middleware.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$lib$2f$auth$2d$session$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.cbm-tmp-404-before/lib/auth-session.ts [app-client] (ecmascript)");
;
;
;
function cachedIdentity(saved) {
    const identity = saved?.identity;
    if (!identity || typeof identity.id !== "string") return null;
    const { id, role } = identity;
    return role === "admin" || role === "customer" ? {
        id,
        role
    } : null;
}
const authStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["create"])()((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["persist"])((set, get)=>({
        identity: null,
        status: "checking",
        requestVersion: 0,
        begin: ()=>{
            const requestVersion = get().requestVersion + 1;
            set({
                status: "checking",
                requestVersion
            });
            return requestVersion;
        },
        resolve: (outcome, version)=>set((state)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$lib$2f$auth$2d$session$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveVerification"])(state, outcome, version))
    }), {
    name: "cbm-auth",
    partialize: ({ identity })=>({
            identity
        }),
    merge: (saved, state)=>({
            ...state,
            status: "checking",
            identity: cachedIdentity(saved)
        })
}));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/.cbm-tmp-404-before/stores/cart-store/cart-store.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useCartStore",
    ()=>useCartStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/react.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/middleware.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$lib$2f$validation$2f$cart$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.cbm-tmp-404-before/lib/validation/cart.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$services$2f$cart$2d$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/.cbm-tmp-404-before/services/cart-service.ts [app-client] (ecmascript)");
"use client";
;
;
;
;
/**
 * Client-side cart store (Spec 002, RF-003/RF-007/RF-021, RD16/RD20/RD21/RD29).
 *
 * The cart lives in the current tab's `sessionStorage`, is versioned and is
 * hydrated only after mount so the server and first client render stay
 * neutral. Only identifiers, quantities and notes are stored; prices, totals
 * and stock are always resolved by the server.
 */ const CART_STORAGE_KEY = "coolbymood-cart";
const CART_RECOVERY_NOTICE = "No pudimos recuperar tu carrito guardado. Volvé a agregar los productos.";
const CART_TOO_MANY_LINES_NOTICE = `El carrito admite como máximo ${__TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$lib$2f$validation$2f$cart$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CART_LIMITS"].maxLines} líneas.`;
const CART_TOTAL_NOTES_NOTICE = `La personalización del carrito no puede superar los ${__TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$lib$2f$validation$2f$cart$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CART_LIMITS"].maxTotalNotes.toLocaleString("es-AR")} caracteres en total.`;
const INVALID_CART_LINE_NOTICE = "No pudimos agregar ese producto al carrito.";
/**
 * Set when the adapter finds corrupt/outdated data during `getItem`. It is
 * consumed by `onRehydrateStorage` so the notice is only shown after mount.
 */ let pendingReadNotice = false;
function consumePendingReadNotice() {
    const pending = pendingReadNotice;
    pendingReadNotice = false;
    return pending;
}
/**
 * Versioned `sessionStorage` adapter.
 *
 * The persist middleware JSON-encodes the `{ state, version }` payload before
 * handing it to `setItem`, so this adapter reads/writes the raw string and
 * keeps the on-disk shape as `{ version: 1, lines: [...] }`.
 */ const cartStateStorage = {
    getItem: (name)=>{
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        let raw;
        try {
            raw = window.sessionStorage.getItem(name);
        } catch  {
            return null;
        }
        const result = (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$services$2f$cart$2d$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["readVersionedCart"])(raw, __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$lib$2f$validation$2f$cart$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CART_LIMITS"]);
        if (result.status === "ok") {
            // Re-shape valid data into the persist `StorageValue` contract.
            return JSON.stringify({
                state: {
                    lines: result.lines
                },
                version: __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$services$2f$cart$2d$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CART_STORAGE_VERSION"]
            });
        }
        // A missing key is a normal empty state; corrupt/outdated data is not.
        if (result.status === "empty" && result.notice) {
            pendingReadNotice = true;
            try {
                window.sessionStorage.removeItem(name);
            } catch  {
            // Ignore failures removing corrupt data.
            }
        }
        return null;
    },
    setItem: (name, value)=>{
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        try {
            const parsed = JSON.parse(value);
            const normalized = (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$services$2f$cart$2d$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeCart"])(parsed.state?.lines, __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$lib$2f$validation$2f$cart$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CART_LIMITS"]);
            if (!normalized.ok) {
                return;
            }
            window.sessionStorage.setItem(name, JSON.stringify((0, __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$services$2f$cart$2d$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["wrapVersionedCart"])(normalized.lines)));
        } catch  {
        // Ignore malformed payloads and unavailable storage.
        }
    },
    removeItem: (name)=>{
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        try {
            window.sessionStorage.removeItem(name);
        } catch  {
        // Ignore unavailable storage.
        }
    }
};
function normalizeLine(line) {
    if (!Number.isInteger(line.productId) || line.productId <= 0) {
        return null;
    }
    if (!Number.isInteger(line.quantity) || line.quantity <= 0) {
        return null;
    }
    const variantId = typeof line.variantId === "string" ? line.variantId.trim() : "";
    const notes = typeof line.notes === "string" ? line.notes.trim() : "";
    return {
        productId: line.productId,
        quantity: line.quantity,
        ...variantId.length > 0 ? {
            variantId
        } : {},
        ...notes.length > 0 ? {
            notes
        } : {}
    };
}
function sanitizeQuantity(quantity) {
    if (!Number.isFinite(quantity)) {
        return 1;
    }
    return Math.max(1, Math.floor(quantity));
}
const useCartStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["create"])()((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["persist"])((set, get)=>({
        lines: [],
        notice: null,
        hasHydrated: false,
        addLine: (line)=>{
            const normalized = normalizeLine(line);
            if (!normalized) {
                set({
                    notice: INVALID_CART_LINE_NOTICE
                });
                return;
            }
            const key = (0, __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$services$2f$cart$2d$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cartLineKey"])(normalized);
            const existing = get().lines.find((candidate)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$services$2f$cart$2d$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cartLineKey"])(candidate) === key);
            if (existing) {
                set((state)=>({
                        lines: state.lines.map((candidate)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$services$2f$cart$2d$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cartLineKey"])(candidate) === key ? {
                                ...candidate,
                                quantity: candidate.quantity + normalized.quantity
                            } : candidate),
                        notice: null
                    }));
                return;
            }
            if (get().lines.length >= __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$lib$2f$validation$2f$cart$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CART_LIMITS"].maxLines) {
                set({
                    notice: CART_TOO_MANY_LINES_NOTICE
                });
                return;
            }
            const currentTotalNotes = get().lines.reduce((sum, candidate)=>sum + (candidate.notes?.length ?? 0), 0);
            if (currentTotalNotes + (normalized.notes?.length ?? 0) > __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$lib$2f$validation$2f$cart$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CART_LIMITS"].maxTotalNotes) {
                set({
                    notice: CART_TOTAL_NOTES_NOTICE
                });
                return;
            }
            set((state)=>({
                    lines: [
                        ...state.lines,
                        normalized
                    ],
                    notice: null
                }));
        },
        updateQuantity: (key, quantity)=>{
            const safeQuantity = sanitizeQuantity(quantity);
            set((state)=>({
                    lines: state.lines.map((line)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$services$2f$cart$2d$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cartLineKey"])(line) === key ? {
                            ...line,
                            quantity: safeQuantity
                        } : line)
                }));
        },
        removeLine: (key)=>{
            set((state)=>({
                    lines: state.lines.filter((line)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$services$2f$cart$2d$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cartLineKey"])(line) !== key)
                }));
        },
        clearCart: ()=>{
            set({
                lines: [],
                notice: null
            });
            // `set` persists an empty cart first, then remove the stored key so a
            // cleared cart leaves no payload behind (RF-003).
            cartStateStorage.removeItem(CART_STORAGE_KEY);
        },
        setNotice: (notice)=>{
            set({
                notice
            });
        },
        markHydrated: ()=>{
            set({
                hasHydrated: true
            });
        }
    }), {
    name: CART_STORAGE_KEY,
    version: __TURBOPACK__imported__module__$5b$project$5d2f2e$cbm$2d$tmp$2d$404$2d$before$2f$services$2f$cart$2d$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CART_STORAGE_VERSION"],
    storage: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createJSONStorage"])(()=>cartStateStorage),
    partialize: (state)=>({
            lines: state.lines
        }),
    skipHydration: true,
    onRehydrateStorage: ()=>()=>{
            const recovered = consumePendingReadNotice();
            useCartStore.setState({
                hasHydrated: true,
                ...recovered ? {
                    notice: CART_RECOVERY_NOTICE
                } : {}
            });
        }
}));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]})(),"[project]/.cbm-tmp-404-before/assets/coolbymood.png (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.q("/_next/static/media/coolbymood.0y4zry-lk30da.png");})]);

//# sourceMappingURL=_cbm-tmp-404-before_0ofqd9hfeqmg-._.js.map