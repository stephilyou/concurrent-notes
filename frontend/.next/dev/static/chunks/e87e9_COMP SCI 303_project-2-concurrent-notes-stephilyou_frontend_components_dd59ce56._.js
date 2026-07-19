(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/molecules/note-card.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "NoteCard",
    ()=>NoteCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function NoteCard({ content, color = "#FCA5A5", date, summary, onClick }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        onClick: onClick,
        className: "p-6 rounded-2xl shadow-sm min-h-[200px] flex flex-col justify-between cursor-pointer transition-transform hover:scale-105",
        style: {
            backgroundColor: color
        },
        role: onClick ? "button" : undefined,
        tabIndex: onClick ? 0 : undefined,
        onKeyDown: onClick ? (e)=>{
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
            }
        } : undefined,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-gray-800 text-sm leading-relaxed whitespace-pre-wrap",
                children: content
            }, void 0, false, {
                fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/molecules/note-card.tsx",
                lineNumber: 36,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    date && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("time", {
                        className: "text-xs text-gray-600 mt-4 block",
                        dateTime: new Date(date).toISOString(),
                        children: date
                    }, void 0, false, {
                        fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/molecules/note-card.tsx",
                        lineNumber: 42,
                        columnNumber: 11
                    }, this),
                    summary && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-3 pt-3 border-t border-black/10",
                        children: [
                            summary.status === "PROCESSING" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-2",
                                "aria-label": "Generating summary...",
                                "aria-busy": "true",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-gray-600",
                                        children: "Generating summary…"
                                    }, void 0, false, {
                                        fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/molecules/note-card.tsx",
                                        lineNumber: 58,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-1.5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "h-2.5 bg-black/20 rounded animate-pulse w-full"
                                            }, void 0, false, {
                                                fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/molecules/note-card.tsx",
                                                lineNumber: 60,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "h-2.5 bg-black/20 rounded animate-pulse w-4/5"
                                            }, void 0, false, {
                                                fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/molecules/note-card.tsx",
                                                lineNumber: 61,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "h-2.5 bg-black/20 rounded animate-pulse w-3/4"
                                            }, void 0, false, {
                                                fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/molecules/note-card.tsx",
                                                lineNumber: 62,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/molecules/note-card.tsx",
                                        lineNumber: 59,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/molecules/note-card.tsx",
                                lineNumber: 53,
                                columnNumber: 15
                            }, this),
                            summary.status === "COMPLETED" && summary.text && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs text-gray-700 italic leading-relaxed",
                                children: summary.text
                            }, void 0, false, {
                                fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/molecules/note-card.tsx",
                                lineNumber: 67,
                                columnNumber: 15
                            }, this),
                            summary.status === "FAILED" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs text-gray-500",
                                children: "Summary could not be generated"
                            }, void 0, false, {
                                fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/molecules/note-card.tsx",
                                lineNumber: 72,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/molecules/note-card.tsx",
                        lineNumber: 51,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/molecules/note-card.tsx",
                lineNumber: 40,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/molecules/note-card.tsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
_c = NoteCard;
var _c;
__turbopack_context__.k.register(_c, "NoteCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/notes-list.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "NotesList",
    ()=>NotesList
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f40$stomp$2f$stompjs$2f$bundles$2f$stomp$2e$umd$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/node_modules/@stomp/stompjs/bundles/stomp.umd.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$components$2f$molecules$2f$note$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/molecules/note-card.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const GRAPHQL_URL = "/graphql";
const NOTES_QUERY = `
  query {
    notes {
      id
      content
      color
      updatedAt
    }
  }
`;
async function fetchNotes() {
    const response = await fetch(GRAPHQL_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            query: NOTES_QUERY
        }),
        cache: "no-store"
    });
    if (!response.ok) throw new Error("Failed to fetch notes");
    const json = await response.json();
    return json.data.notes.map((n)=>({
            id: String(n.id),
            content: n.content,
            color: n.color,
            date: n.updatedAt
        }));
}
function NotesList() {
    _s();
    const [notes, setNotes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [summaries, setSummaries] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const notesRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NotesList.useEffect": ()=>{
            notesRef.current = notes;
        }
    }["NotesList.useEffect"], [
        notes
    ]);
    // fetch notes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NotesList.useEffect": ()=>{
            fetchNotes().then(setNotes).catch(console.error).finally({
                "NotesList.useEffect": ()=>setLoading(false)
            }["NotesList.useEffect"]);
        }
    }["NotesList.useEffect"], []);
    // refetch notes if updated or deleted
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NotesList.useEffect": ()=>{
            const handler = {
                "NotesList.useEffect.handler": ()=>{
                    fetchNotes().then(setNotes).catch(console.error);
                }
            }["NotesList.useEffect.handler"];
            window.addEventListener("notes-refresh", handler);
            return ({
                "NotesList.useEffect": ()=>window.removeEventListener("notes-refresh", handler)
            })["NotesList.useEffect"];
        }
    }["NotesList.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NotesList.useEffect": ()=>{
            if (typeof sessionStorage === "undefined") return;
            const pendingId = sessionStorage.getItem("pendingSummaryNoteId");
            if (!pendingId || !notes.some({
                "NotesList.useEffect": (n)=>String(n.id) === pendingId
            }["NotesList.useEffect"])) return;
            setSummaries({
                "NotesList.useEffect": (prev)=>({
                        ...prev,
                        [pendingId]: {
                            status: "PROCESSING",
                            text: "",
                            timestamp: Date.now()
                        }
                    })
            }["NotesList.useEffect"]);
            sessionStorage.removeItem("pendingSummaryNoteId");
        }
    }["NotesList.useEffect"], [
        notes
    ]);
    // connect to STOMP WebSocket and subscribe to note summary events
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NotesList.useEffect": ()=>{
            const client = new __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f40$stomp$2f$stompjs$2f$bundles$2f$stomp$2e$umd$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Client"]({
                brokerURL: "ws://localhost:8000/ws",
                onConnect: {
                    "NotesList.useEffect": ()=>{
                        console.log("NotesList: Connected to WebSocket /topic/note-summaries");
                        client.subscribe("/topic/note-summaries", {
                            "NotesList.useEffect": (msg)=>{
                                let parsed = null;
                                try {
                                    parsed = JSON.parse(msg.body);
                                } catch (e) {
                                    console.error("NotesList: Failed to parse WebSocket message", e);
                                    return;
                                }
                                const noteId = String(parsed.noteId);
                                const status = parsed.status;
                                const timestamp = typeof parsed.timestamp === "number" ? parsed.timestamp : Date.now();
                                const text = parsed.summary ?? "";
                                // If this note isn't in the list yet (e.g. just created in another tab or add page),
                                // refetch so the card appears and we can show the skeleton/summary.
                                const hasNote = notesRef.current.some({
                                    "NotesList.useEffect.hasNote": (n)=>String(n.id) === noteId
                                }["NotesList.useEffect.hasNote"]);
                                if (!hasNote) {
                                    fetchNotes().then(setNotes).catch(console.error);
                                }
                                setSummaries({
                                    "NotesList.useEffect": (prev)=>{
                                        const existing = prev[noteId];
                                        if (status === "COMPLETED") {
                                            // ignore stale COMPLETED updates if there is a newer timestamp
                                            if (existing?.status === "COMPLETED" && existing.timestamp != null && timestamp != null && timestamp <= existing.timestamp) {
                                                return prev;
                                            }
                                            return {
                                                ...prev,
                                                [noteId]: {
                                                    status,
                                                    text,
                                                    timestamp
                                                }
                                            };
                                        }
                                        if (status === "PROCESSING") {
                                            if (existing?.status === "COMPLETED" && existing.timestamp != null && timestamp != null && timestamp <= existing.timestamp) {
                                                return prev;
                                            }
                                            return {
                                                ...prev,
                                                [noteId]: {
                                                    status,
                                                    text: "",
                                                    timestamp
                                                }
                                            };
                                        }
                                        if (status === "FAILED") {
                                            if (existing?.status === "COMPLETED" && existing.timestamp != null && timestamp != null && timestamp <= existing.timestamp) {
                                                return prev;
                                            }
                                            return {
                                                ...prev,
                                                [noteId]: {
                                                    status,
                                                    text: "Summary could not be generated",
                                                    timestamp
                                                }
                                            };
                                        }
                                        return prev;
                                    }
                                }["NotesList.useEffect"]);
                            }
                        }["NotesList.useEffect"]);
                    }
                }["NotesList.useEffect"],
                onDisconnect: {
                    "NotesList.useEffect": ()=>{
                        console.log("NotesList: Disconnected from WebSocket");
                    }
                }["NotesList.useEffect"]
            });
            client.activate();
            // disconnect on unmount
            return ({
                "NotesList.useEffect": ()=>{
                    client.deactivate();
                }
            })["NotesList.useEffect"];
        }
    }["NotesList.useEffect"], []);
    if (loading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
            className: "grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-max list-none flex-1",
            children: Array.from({
                length: 3
            }).map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-6 rounded-2xl shadow-sm min-h-[200px] bg-gray-200 animate-pulse"
                    }, void 0, false, {
                        fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/notes-list.tsx",
                        lineNumber: 191,
                        columnNumber: 13
                    }, this)
                }, i, false, {
                    fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/notes-list.tsx",
                    lineNumber: 190,
                    columnNumber: 11
                }, this))
        }, void 0, false, {
            fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/notes-list.tsx",
            lineNumber: 188,
            columnNumber: 7
        }, this);
    }
    if (notes.length === 0) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-center py-12 text-gray-600",
            children: "No notes yet. Add your first note!"
        }, void 0, false, {
            fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/notes-list.tsx",
            lineNumber: 200,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
        className: "grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-max list-none flex-1",
        children: notes.map((note)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    href: `/?noteId=${note.id}`,
                    scroll: false,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$components$2f$molecules$2f$note$2d$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NoteCard"], {
                        content: note.content,
                        color: note.color,
                        date: note.date,
                        summary: summaries[note.id]
                    }, void 0, false, {
                        fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/notes-list.tsx",
                        lineNumber: 211,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/notes-list.tsx",
                    lineNumber: 210,
                    columnNumber: 11
                }, this)
            }, note.id, false, {
                fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/notes-list.tsx",
                lineNumber: 209,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/notes-list.tsx",
        lineNumber: 207,
        columnNumber: 5
    }, this);
}
_s(NotesList, "up651B5MsZDJC4QBInb6vgjHt6Q=");
_c = NotesList;
var _c;
__turbopack_context__.k.register(_c, "NotesList");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/atoms/label.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Label",
    ()=>Label
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function Label({ children, htmlFor }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
        htmlFor: htmlFor,
        className: "block text-sm font-medium text-gray-800 mb-1",
        children: children
    }, void 0, false, {
        fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/atoms/label.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
_c = Label;
var _c;
__turbopack_context__.k.register(_c, "Label");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/atoms/input.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Input",
    ()=>Input
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function Input({ value, onChange, placeholder, id, required = false, "aria-describedby": ariaDescribedBy, "aria-invalid": ariaInvalid = false }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
        id: id,
        type: "text",
        value: value,
        onChange: (e)=>onChange(e.target.value),
        placeholder: placeholder,
        required: required,
        "aria-required": required,
        "aria-describedby": ariaDescribedBy,
        "aria-invalid": ariaInvalid,
        className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900 placeholder:text-gray-500"
    }, void 0, false, {
        fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/atoms/input.tsx",
        lineNumber: 21,
        columnNumber: 5
    }, this);
}
_c = Input;
var _c;
__turbopack_context__.k.register(_c, "Input");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/atoms/textarea.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Textarea",
    ()=>Textarea
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function Textarea({ value, onChange, placeholder, id, rows = 4, required = false, "aria-describedby": ariaDescribedBy, "aria-invalid": ariaInvalid = false }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
        id: id,
        value: value,
        onChange: (e)=>onChange(e.target.value),
        placeholder: placeholder,
        rows: rows,
        required: required,
        "aria-required": required,
        "aria-describedby": ariaDescribedBy,
        "aria-invalid": ariaInvalid,
        className: "w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none bg-white text-gray-900 placeholder:text-gray-500"
    }, void 0, false, {
        fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/atoms/textarea.tsx",
        lineNumber: 23,
        columnNumber: 5
    }, this);
}
_c = Textarea;
var _c;
__turbopack_context__.k.register(_c, "Textarea");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/molecules/form-field.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FormField",
    ()=>FormField
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$components$2f$atoms$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/atoms/label.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$components$2f$atoms$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/atoms/input.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$components$2f$atoms$2f$textarea$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/atoms/textarea.tsx [app-client] (ecmascript)");
;
;
;
;
function FormField({ label, value, onChange, type = "input", placeholder, id, rows, required = false, error }) {
    const errorId = error ? `${id}-error` : undefined;
    const hasError = Boolean(error);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$components$2f$atoms$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
                htmlFor: id,
                children: [
                    label,
                    required && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-red-600 ml-1",
                        "aria-label": "required",
                        children: "*"
                    }, void 0, false, {
                        fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/molecules/form-field.tsx",
                        lineNumber: 35,
                        columnNumber: 22
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/molecules/form-field.tsx",
                lineNumber: 33,
                columnNumber: 7
            }, this),
            type === "input" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$components$2f$atoms$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                id: id,
                value: value,
                onChange: onChange,
                placeholder: placeholder,
                required: required,
                "aria-describedby": errorId,
                "aria-invalid": hasError
            }, void 0, false, {
                fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/molecules/form-field.tsx",
                lineNumber: 38,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$components$2f$atoms$2f$textarea$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Textarea"], {
                id: id,
                value: value,
                onChange: onChange,
                placeholder: placeholder,
                rows: rows,
                required: required,
                "aria-describedby": errorId,
                "aria-invalid": hasError
            }, void 0, false, {
                fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/molecules/form-field.tsx",
                lineNumber: 48,
                columnNumber: 9
            }, this),
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                id: errorId,
                className: "mt-1 text-sm text-red-600",
                role: "alert",
                children: error
            }, void 0, false, {
                fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/molecules/form-field.tsx",
                lineNumber: 60,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/molecules/form-field.tsx",
        lineNumber: 32,
        columnNumber: 5
    }, this);
}
_c = FormField;
var _c;
__turbopack_context__.k.register(_c, "FormField");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/atoms/button.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Button",
    ()=>Button
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function Button({ children, onClick, type = "button", variant = "primary" }) {
    const baseStyles = "px-4 py-2 rounded-md font-medium transition-colors cursor-pointer";
    const variantStyles = {
        primary: "bg-blue-600 text-white hover:bg-blue-700",
        secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
        danger: "bg-red-600 text-white hover:bg-red-700"
    }[variant];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: type,
        onClick: onClick,
        className: `${baseStyles} ${variantStyles}`,
        children: children
    }, void 0, false, {
        fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/atoms/button.tsx",
        lineNumber: 23,
        columnNumber: 5
    }, this);
}
_c = Button;
var _c;
__turbopack_context__.k.register(_c, "Button");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/atoms/icon-button.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "IconButton",
    ()=>IconButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function IconButton({ children, onClick, ariaLabel, variant = "primary", color, type = "button" }) {
    const baseStyles = "w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer";
    const variantStyles = variant === "primary" ? "bg-black text-white hover:bg-gray-800" : "hover:opacity-80";
    const style = color && variant === "color" ? {
        backgroundColor: color
    } : undefined;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: type,
        onClick: onClick,
        "aria-label": ariaLabel,
        className: `${baseStyles} ${variantStyles}`,
        style: style,
        children: children
    }, void 0, false, {
        fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/atoms/icon-button.tsx",
        lineNumber: 26,
        columnNumber: 5
    }, this);
}
_c = IconButton;
var _c;
__turbopack_context__.k.register(_c, "IconButton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/note-form.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "NoteForm",
    ()=>NoteForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$components$2f$molecules$2f$form$2d$field$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/molecules/form-field.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$components$2f$atoms$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/atoms/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$components$2f$atoms$2f$icon$2d$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/atoms/icon-button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$components$2f$atoms$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/atoms/label.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
const COLORS = [
    "#FCD34D",
    "#FCA5A5",
    "#C4B5FD",
    "#67E8F9",
    "#D9F99D"
];
function NoteForm({ onSubmit, initialContent = "", initialColor = "#FCA5A5" }) {
    _s();
    const [content, setContent] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialContent);
    const [selectedColor, setSelectedColor] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialColor);
    const isEditMode = Boolean(initialContent);
    const handleSubmit = (e)=>{
        e.preventDefault();
        if (content.trim()) {
            onSubmit({
                content,
                color: selectedColor
            });
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        onSubmit: handleSubmit,
        className: "flex flex-col gap-4",
        "aria-label": "Add new note",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$components$2f$molecules$2f$form$2d$field$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FormField"], {
                id: "note-content",
                label: "Note",
                value: content,
                onChange: setContent,
                placeholder: "Enter note content",
                type: "textarea",
                rows: 4,
                required: true
            }, void 0, false, {
                fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/note-form.tsx",
                lineNumber: 39,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("fieldset", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$components$2f$atoms$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
                        children: "Color"
                    }, void 0, false, {
                        fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/note-form.tsx",
                        lineNumber: 51,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-3 mt-2",
                        role: "group",
                        "aria-label": "Select note color",
                        children: COLORS.map((color, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$components$2f$atoms$2f$icon$2d$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IconButton"], {
                                onClick: ()=>setSelectedColor(color),
                                ariaLabel: `Select color ${index + 1}`,
                                variant: "color",
                                color: color,
                                children: [
                                    selectedColor === color && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        className: "w-4 h-4 text-white",
                                        fill: "currentColor",
                                        viewBox: "0 0 20 20",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            fillRule: "evenodd",
                                            d: "M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",
                                            clipRule: "evenodd"
                                        }, void 0, false, {
                                            fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/note-form.tsx",
                                            lineNumber: 71,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/note-form.tsx",
                                        lineNumber: 66,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "sr-only",
                                        children: [
                                            "Color ",
                                            index + 1
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/note-form.tsx",
                                        lineNumber: 78,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, color, true, {
                                fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/note-form.tsx",
                                lineNumber: 58,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/note-form.tsx",
                        lineNumber: 52,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/note-form.tsx",
                lineNumber: 50,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$components$2f$atoms$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                type: "submit",
                variant: "primary",
                children: isEditMode ? "Update Note" : "Add Note"
            }, void 0, false, {
                fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/note-form.tsx",
                lineNumber: 84,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/note-form.tsx",
        lineNumber: 34,
        columnNumber: 5
    }, this);
}
_s(NoteForm, "z6k1KPdYnGhaX2AM2AW3qg/7c4w=");
_c = NoteForm;
var _c;
__turbopack_context__.k.register(_c, "NoteForm");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/edit-panel/edit-panel.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EditPanel",
    ()=>EditPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$components$2f$organisms$2f$note$2d$form$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/note-form.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$components$2f$atoms$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/atoms/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$components$2f$atoms$2f$icon$2d$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/atoms/icon-button.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
const GRAPHQL_URL = "/graphql";
const UPDATE_NOTE_MUTATION = `
  mutation UpdateNote($noteId: ID!, $input: NoteInput!) {
    updateNote(noteId: $noteId, input: $input) {
      id
    }
  }
`;
const DELETE_NOTE_MUTATION = `
  mutation DeleteNote($noteId: ID!) {
    deleteNote(noteId: $noteId)
  }
`;
function EditPanel({ initialNote }) {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const handleUpdate = async (updatedNote)=>{
        const response = await fetch(GRAPHQL_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                query: UPDATE_NOTE_MUTATION,
                variables: {
                    noteId: initialNote.id,
                    input: {
                        content: updatedNote.content,
                        color: updatedNote.color
                    }
                }
            })
        });
        const json = await response.json();
        if (json.data?.updateNote) {
            window.dispatchEvent(new CustomEvent("notes-refresh"));
            router.push("/");
        }
    };
    const handleDelete = async ()=>{
        if (!confirm("Are you sure you want to delete this note?")) {
            return;
        }
        const response = await fetch(GRAPHQL_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                query: DELETE_NOTE_MUTATION,
                variables: {
                    noteId: initialNote.id
                }
            })
        });
        const json = await response.json();
        if (json.data?.deleteNote) {
            window.dispatchEvent(new CustomEvent("notes-refresh"));
            router.push("/");
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        className: "w-96 sticky top-0 h-fit",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex justify-between items-center mb-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-lg font-semibold text-gray-900",
                        children: "Edit Note"
                    }, void 0, false, {
                        fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/edit-panel/edit-panel.tsx",
                        lineNumber: 80,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/",
                        scroll: false,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$components$2f$atoms$2f$icon$2d$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IconButton"], {
                            ariaLabel: "Close editor",
                            children: "✕"
                        }, void 0, false, {
                            fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/edit-panel/edit-panel.tsx",
                            lineNumber: 82,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/edit-panel/edit-panel.tsx",
                        lineNumber: 81,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/edit-panel/edit-panel.tsx",
                lineNumber: 79,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "bg-white p-6 rounded-lg shadow-sm",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$components$2f$organisms$2f$note$2d$form$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NoteForm"], {
                        onSubmit: handleUpdate,
                        initialContent: initialNote.content,
                        initialColor: initialNote.color
                    }, void 0, false, {
                        fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/edit-panel/edit-panel.tsx",
                        lineNumber: 86,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-6 pt-6 border-t border-gray-200",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$components$2f$atoms$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                            onClick: handleDelete,
                            variant: "danger",
                            children: "Delete Note"
                        }, void 0, false, {
                            fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/edit-panel/edit-panel.tsx",
                            lineNumber: 93,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/edit-panel/edit-panel.tsx",
                        lineNumber: 92,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/edit-panel/edit-panel.tsx",
                lineNumber: 85,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Documents/Winter Quarter 2026/COMP SCI 303/project-2-concurrent-notes-stephilyou/frontend/components/organisms/edit-panel/edit-panel.tsx",
        lineNumber: 78,
        columnNumber: 5
    }, this);
}
_s(EditPanel, "fN7XvhJ+p5oE6+Xlo0NJmXpxjC8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Winter__Quarter__2026$2f$COMP__SCI__303$2f$project$2d$2$2d$concurrent$2d$notes$2d$stephilyou$2f$frontend$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = EditPanel;
var _c;
__turbopack_context__.k.register(_c, "EditPanel");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=e87e9_COMP%20SCI%20303_project-2-concurrent-notes-stephilyou_frontend_components_dd59ce56._.js.map