/*! hawk v0.44.3 | https://staticcanvas.github.io/hawk | MIT */
!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e((t="undefined"!=typeof globalThis?globalThis:t||self).Hawk={})}(this,function(t){"use strict";var e,i,s,n,a,l,r,h,o,c,u,d,p,g,f,w,y,m,v,k,b,S,$,x,A,C,M,L,P,T,E,R,D,H,W,q,N,O,I,j,F,K,U,B,V,z,_,J,Q,G,X,Y,Z,tt,et,it,st,nt,at,lt,rt,ht,ot,ct,ut,dt,pt,gt,ft,wt,yt,mt,vt,kt,bt,St,$t,xt,At,Ct,Mt,Lt,Pt,Tt,Et,Rt,Dt,Ht,Wt,qt,Nt,Ot,It,jt,Ft,Kt,Ut,Bt,Vt,zt,_t,Jt,Qt,Gt,Xt,Yt,Zt,te,ee,ie,se,ne,ae,le,re,he,oe,ce=Object.defineProperty,ue=Object.defineProperties,de=Object.getOwnPropertyDescriptors,pe=Object.getOwnPropertySymbols,ge=Object.prototype.hasOwnProperty,fe=Object.prototype.propertyIsEnumerable,we=t=>{throw TypeError(t)},ye=(t,e,i)=>e in t?ce(t,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):t[e]=i,me=(t,e)=>{for(var i in e||(e={}))ge.call(e,i)&&ye(t,i,e[i]);if(pe)for(var i of pe(e))fe.call(e,i)&&ye(t,i,e[i]);return t},ve=(t,e)=>ue(t,de(e)),ke=(t,e,i)=>ye(t,"symbol"!=typeof e?e+"":e,i),be=(t,e,i)=>e.has(t)||we("Cannot "+i),Se=(t,e,i)=>(be(t,e,"read from private field"),i?i.call(t):e.get(t)),$e=(t,e,i)=>e.has(t)?we("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,i),xe=(t,e,i,s)=>(be(t,e,"write to private field"),s?s.call(t,i):e.set(t,i),i),Ae=(t,e,i)=>(be(t,e,"access private method"),i),Ce=(t,e,i,s)=>({set _(s){xe(t,e,s,i)},get _(){return Se(t,e,s)}}),Me=(t,e,i)=>new Promise((s,n)=>{var a=t=>{try{r(i.next(t))}catch(t){n(t)}},l=t=>{try{r(i.throw(t))}catch(t){n(t)}},r=t=>t.done?s(t.value):Promise.resolve(t.value).then(a,l);r((i=i.apply(t,e)).next())});const Le={
/**
     * Writes a title synchronously as text; markup in the title is not interpreted.
     * @param {HTMLElement} el Result-title element owned by Hawk.
     * @param {string} text Plain page or anchor title.
     * @returns {null} No animation controller is created.
     */
typeTitle:(t,e)=>(t.textContent=e,null),
/**
     * Writes preview HTML synchronously, preserving its structure and links.
     * @param {HTMLElement} el Preview-content container owned by Hawk.
     * @param {string} html Preview HTML prepared by the caller.
     * @returns {null} No animation controller is created.
     */
typeContent:(t,e)=>(t.innerHTML=e,null),
/**
     * Shows the first placeholder as text without scheduling rotation timers.
     * @param {HTMLElement} el Placeholder overlay element owned by Hawk.
     * @param {string[]} strings Configured placeholders; an empty list clears the overlay.
     * @returns {null} No rotation controller is created.
     */
rotatePlaceholder(t,e){var i;return t.textContent=null!=(i=null==e?void 0:e[0])?i:"",null},
/**
     * Accepts a previous controller without work because all writes are synchronous.
     * @param {unknown} _controller Previous driver return value, including null.
     * @returns {void}
     */
stop(t){}};"undefined"!=typeof window&&(window.HawkAnimationInstant=Le);const Pe=new Map([["tag","tag"],["tags","tag"],["author","author"],["authors","author"]]),Te=/^([a-z][\w-]*):(.*)$/i,Ee=/^([a-z][\w-]*)[=:](.+)$/i,Re=/^([a-z][\w-]*)(?::(asc|desc))?$/i,De=new Set(["all","any","none","not"]);function He(t){return 1===t.size?t.values().next().value:{any:[...t]}}const We=new Map,qe=new Map;qe.set("instant",Le);let Ne=0;const Oe=["#f5c2e7","#cba6f7","#94e2d5","#a6e3a1","#fab387","#89dceb"],Ie={scale:1,position:"top-center",
// 'top-center' | 'center' | 'top-left' | 'top-right'
offset:{x:"1rem",y:"6vh"},alignment:"stretch",
// 'stretch' | 'start' | 'center'
columns:2,
// 1 | 2 — forced to 1 below `breakpoint` (or in 'compact' density) regardless of this value
breakpoint:768,
// px
density:"medium",
// 'fit' | 'medium' | 'compact'
allowDensityToggle:!0,verticalFit:!1},je=new Set(["fit","medium","compact"]),Fe="hawk:density",Ke="pinned",Ue="recently-viewed",Be={open:!0,slash:!0,escape:!0},Ve={fade:160,"scale-fade":200,"slide-down":220,"blur-zoom":260,spring:340},ze={dialogLabel:"Search",inputPlaceholder:"Search...",densityGroupLabel:"Result density",densityFit:"Fit",densityMedium:"Medium",densityCompact:"Compact",escKey:"ESC",filtersLabel:"Filter by category",previewLabel:"Preview",hintNavigate:"Navigate",hintSelect:"Select",hintClose:"Close",previewEmpty:"Type to search, or select a result to preview it here.",previewLoading:"Loading…",discoveryLabel:"Discover related content",discoveryMatches:"Query matches",discoveryPages:"Related pages",discoveryHeadings:"Headings",discoveryEmpty:"No links available.",discoveryLoading:"Finding links…",sectionBadge:"Section",untitled:"Untitled",typeToSearch:"Type to search",noResults:t=>`No results${t?` for "${t}"`:""}.`,matchingResults:(t,e)=>{const i=`${t} matching result${1===t?"":"s"}`;return e&&e!==t?`${i} across ${e} page${1===e?"":"s"}`:i},entries:(t,e)=>{const i=`${t} entries`;return e&&e!==t?`${i} across ${e} page${1===e?"":"s"}`:i},unavailable:"Search is unavailable right now. Try again later.",unavailableCounter:"Search unavailable",poweredBy:"Search powered by Pagefind",pinnedTab:"Pinned",recentlyViewedTab:"Recently viewed",pinAction:"Pin",unpinAction:"Unpin",triggerLabel:"Search",triggerLabelLong:"Search...",triggerKbd:"Ctrl+K"};let _e=0;const Je=class{
/**
     * @param {object} [config]
     * @param {string} [config.index] Base path (URL, trailing slash) to a Pagefind bundle — the
     *   directory `pagefind --site <dir>` wrote `pagefind.js` into. Required unless `config.pagefind` is given.
     * @param {object} [config.pagefind] A pre-loaded Pagefind module (or compatible mock) to use
     *   instead of dynamically importing one from `config.index` — e.g. when the consumer already
     *   bundles Pagefind, or in tests.
     * @param {boolean} [config.preload=false] Loads Pagefind during idle time after page load,
     *   warming the initial listing when eagerResults is enabled without opening the dialog.
     * @param {string} [config.triggerSelector='[data-search-trigger]'] Elements that open the modal on click.
     * @param {HTMLElement} [config.container=document.body] Where the modal is mounted.
     * @param {Partial<typeof DEFAULT_PARAMS>} [config.params] Layout params: scale/position/offset/alignment/
     *   columns/breakpoint, plus `density` ('fit'|'medium'|'compact', default 'medium' — 'compact' forces
     *   1 column like below `breakpoint`) and `allowDensityToggle` (default true — shows an in-modal
     *   fit/medium/compact switcher; the visitor's last choice persists to `localStorage`). If `density`
     *   isn't given here, a previously-persisted choice is used before falling back to 'medium'.
     * @param {string|import('./hawk-theme-typeflow.js').HawkTheme} [config.theme='typeflow'] Registered theme name or a theme object.
     * @param {string|import('./hawk-animation-instant.js').HawkAnimationDriver|false} [config.animation] Registered
     *   animation name, a driver object, or `false` to force the instant driver. Defaults to `'typeflow'` if that
     *   name is registered (i.e. the consumer loaded hawk-animation-typeflow.js and registered it), else `'instant'`.
     * @param {string[]} [config.categories] Shorthand for `config.tabs`: one tab per category name, each
     *   filtering on `categoryFilterName`. Ignored if `config.tabs` is given.
     * @param {Array<{id?: string, label: string, filter?: Record<string, string|string[]>, sort?: Record<string, 'asc'|'desc'>, pagefindOptions?: Record<string, unknown>, defaultPreviewUrl?: string, defaultPreviewTitle?: string, accentColor?: string}>} [config.tabs]
     *   Explicit tab list. `filter` is a raw Pagefind `filters` object (passed to `search()`/`debouncedSearch()`
     *   verbatim) — omit it for a filterless tab (e.g. "All"). `sort` is shorthand for
     *   `pagefindOptions: { sort }` — Pagefind's own sort object (e.g. `{ date: 'desc' }`), which needs the
     *   sorted field marked on every page via `data-pagefind-sort="date"` (see Pagefind's own docs); a tab
     *   using `sort` is a listing, not ranked search, so it's most useful paired with an otherwise-filterless
     *   or category-filtered tab a visitor browses rather than searches. `defaultPreviewUrl`/`defaultPreviewTitle`
     *   override `config.defaultPreviewUrl`/`config.defaultPreviewTitle` while this tab is active and nothing is
     *   selected (zero matches, or before a query is typed) — see the top-level options below for the
     *   fetch/extract behavior those share. `accentColor` (any valid CSS color) tints this tab's own pill —
     *   a small dot at all times, plus its border/text/background once active — falling back to the theme's
     *   own accent color for any tab that doesn't set one. Replaces auto-derivation from Pagefind's
     *   `filters()` entirely and renders synchronously on mount instead of waiting for Pagefind to load.
     *   Ignored if `config.tabsUrl` is also given (this wins, being available with zero latency).
     * @param {string} [config.tabsUrl] Fetches a JSON file (an array in the same shape as `config.tabs` above)
     *   once Pagefind loads, instead of requiring the tab list to live in the mount script itself — lets a
     *   non-JS site maintainer, or a separate build step, edit tabs without touching JS. Ignored if
     *   `config.tabs`/`config.categories` is given. Falls back to auto-deriving from Pagefind's `filters()`
     *   (with a console warning) if the fetch fails, the response isn't valid JSON, or isn't a JSON array.
     * @param {boolean} [config.includeAllTab=true] Prepend a filterless "All" tab to `tabs`/`categories`/the
     *   auto-derived list.
     * @param {string} [config.defaultTab='all'] Tab id active on open. Falls back to `'all'` (with a console
     *   warning) if it doesn't match any resolved tab.
     * @param {Record<string, unknown>} [config.pagefindOptions] Raw options merged into every
     *   `search()`/`debouncedSearch()` call (primarily `filters` and `sort`) — an escape hatch for Pagefind
     *   tuning hawk doesn't otherwise wrap. A tab's own `pagefindOptions` merges over this per-tab.
     * @param {Record<string, unknown>} [config.pagefindInitOptions] Options passed to Pagefind's
     *   `options()` before initialization (e.g. `excerptLength`, `exactDiacritics`, `ranking`,
     *   `highlightParam`, `metaCacheTag`, `indexWeight`, or `noWorker`).
     * @param {Array<{bundlePath: string, options?: Record<string, unknown>}>} [config.pagefindMergeIndexes]
     *   Additional Pagefind bundles merged before tabs are derived. Cross-origin bundles must
     *   provide appropriate CORS headers.
     * @param {string} [config.categoryFilterName='category'] The Pagefind filter dimension used for the
     *   auto-derived tabs and the `categories` shorthand (see `data-pagefind-filter`).
     * @param {number} [config.maxResults=18] Maximum rendered result rows.
     * @param {number} [config.resultHydrationConcurrency=6] Maximum Pagefind result fragments hydrated
     *   at once. Results are still committed in Pagefind order and rendered after each completed batch.
     * @param {number} [config.maxCandidateResults=maxResults*3] Maximum Pagefind result handles Hawk will
     *   hydrate for one search while backfilling exclusions and expanding heading sub-results.
     * @param {boolean} [config.showResultDate=false] Renders the Pagefind metadata value named by
     *   resultDateMetaKey below the result excerpt.
     * @param {string} [config.resultDateMetaKey='date'] Pagefind metadata key used for result dates.
     * @param {'timestamp'|'relative'} [config.resultDateFormat='timestamp'] `'timestamp'` renders
     *   resultDateMetaKey's raw value as-is; `'relative'` renders it as relative time ("7 days ago",
     *   "last month") via the host's `Intl.RelativeTimeFormat` — the `<time datetime>` attribute
     *   always keeps the raw value either way.
     * @param {boolean} [config.showResultTags=true] Renders comma-separated Pagefind metadata from
     *   resultTagsMetaKey as tags below the result excerpt. meta.section joins this row when present.
     *   Only page-level matches render tags — an anchor/heading sub-result (`item.isAnchor`) reuses
     *   its parent page's meta wholesale, so repeating the same tags on every heading match under
     *   that page would just duplicate the page row already showing them.
     * @param {string} [config.resultTagsMetaKey='tags'] Pagefind metadata key used for result tags.
     * @param {string[]|false} [config.resultAccentColors=false] Optional pastel CSS colors rotated across
     *   result rows and metadata badges; `false` disables the accent treatment.
     * @param {string[]|false} [config.tagAccentColors] Pastel CSS colors rotated across the tags
     *   *within* a single result — index resets per row, so each result's own first tag always gets
     *   the first color, not a running count across the whole result list. Independent of
     *   `resultAccentColors` (which colors a whole row uniformly); set `false` to disable and fall
     *   back to `resultAccentColors`/`--hawk-accent`. Defaults to a small built-in pastel range.
     * @param {boolean} [config.showSubpageConnector=true] Indents an anchor/heading-level match
     *   (`item.isAnchor`) and draws a vertical connector line against its parent page's row above it
     *   (`.hawk-result-item--subpage`), signaling "this is part of that page" at a glance. Set `false`
     *   for a flat list where every row — page or heading match alike — looks the same.
     * @param {boolean|{density?: boolean|{fit?: boolean, medium?: boolean, compact?: boolean, layout?: 'inline'|'dropdown'|'slideout'}, escape?: boolean}} [config.headerControls]
     *   Controls the Fit/Medium/Compact group and Escape button at the right of the search input.
     *   Pass false for a minimal input-only header, or disable either control independently.
     *   A density object can hide individual size buttons; omitted choices remain enabled.
     *   The default 'slideout' reveals choices inline to the left of the control. Use 'inline'
     *   for always-visible buttons or 'dropdown' to reveal choices below the control.
     * @param {string|string[]} [config.excludePages=[]] Page URLs or paths to omit from results.
     *   Matching ignores query strings, hashes, and a trailing slash, so excluding a page also
     *   excludes all of its section/anchor results (e.g. `excludePages: ['/']` omits the home page).
     * @param {string} [config.contentSelector='[data-pagefind-body]'] Selector used to extract the
     *   preview pane's content from a fetched result page (fetched from `item.url`, same-origin).
     *   Falls back to Pagefind's short excerpt if `fetch`/`DOMParser` are unavailable or the request fails.
     * @param {boolean} [config.disableDefaultMarkdownStyles=false] Opts out of hawk.css's own preview-content
     *   prose rules (headings/lists/tables/code/etc.) entirely, so a consumer can target `.hawk-preview-content`
     *   with their own CSS (e.g. an existing site-wide `.prose` class) instead of overriding hawk's.
     * @param {string} [config.defaultPreviewUrl] Shows this page's content in the preview pane as soon as the
     *   modal mounts, before any result is selected — fetched/extracted via the same path a real selection
     *   uses. Also shown whenever the active tab has zero matches and doesn't define its own
     *   `defaultPreviewUrl` (see `config.tabs`). Replaced the instant real results exist (from a selection,
     *   or from `eagerResults`).
     * @param {string} [config.defaultPreviewTitle=''] Title shown above `defaultPreviewUrl`'s content.
     * @param {'fade'|'scale-fade'|'slide-down'|'blur-zoom'|'spring'|string|false} [config.revealAnimation='scale-fade']
     *   Modal open/close reveal, applied to `.hawk-modal-backdrop`/`.hawk-modal-dialog` via hawk.css keyframes
     *   selected on `[data-hawk-reveal]`. `false` disables it (today's instant show/hide). Any other string is
     *   accepted too — hawk.js only sets the attribute and the CSS variable below, so a consumer can define
     *   `[data-hawk-reveal="my-name"]` keyframes of their own. Always skipped (instant, matching `false`)
     *   when the visitor has `prefers-reduced-motion: reduce` set.
     * @param {number} [config.revealDuration] Milliseconds hawk.js waits before actually hiding the modal
     *   after `close()` (and the value written to `--hawk-reveal-duration`, which hawk.css's keyframes read
     *   for `animation-duration`) — defaults to the built-in duration for the 5 named animations above, or
     *   220ms for an unrecognized/custom `revealAnimation` name.
     * @param {boolean} [config.resultsReveal=true] Staggers each result row's entrance with a fade + slide +
     *   spring-ish bounce (CSS keyframes, `prefers-reduced-motion`-aware) every time the results pane
     *   re-renders — including on every keystroke, not just on open. `false` disables it entirely.
     * @param {'up'|'down'|'left'|'right'} [config.resultsRevealDirection='up'] Which direction rows slide in
     *   from.
     * @param {number} [config.resultsRevealStagger=22] Milliseconds between each row's animation start —
     *   capped at the 10th row internally, so a long result list's total entrance duration doesn't keep
     *   growing past that.
     * @param {{color?: string, gradient?: string, opacity?: number|string, blur?: string}} [config.backdrop]
     *   Customizes the modal scrim color/gradient, opacity, and blur. `gradient` replaces `color` when set.
     * @param {boolean} [config.eagerResults=true] Runs an empty-query search as soon as Pagefind loads, so the
     *   results pane shows a default listing instead of "Type to search". Set `false` to keep the results pane
     *   empty until the visitor types.
     * @param {string[]} [config.rotatingPlaceholders] Example queries cycled through the input's placeholder
     *   via the animation driver's `rotatePlaceholder` (an overlay, since a native `<input>` placeholder can't
     *   be typed character-by-character) — only while the modal is open and the input is empty. Falls back to
     *   `strings.inputPlaceholder` (unchanged, static) if omitted.
     * @param {boolean} [config.showPoweredBy=true] Shows a small "Search powered by Pagefind" link in the
     *   modal footer. Text-only (no logo asset vendored).
     * @param {string} [config.poweredByHref='https://pagefind.app/'] Link target for the powered-by attribution.
     * @param {boolean} [config.enablePins=true] Lets a visitor pin a result from within the results list — a
     *   pin toggle renders on every row, and a synthetic "Pinned" tab is prepended once at least one exists.
     * @param {string} [config.pinStorageKey='hawk:pins'] `localStorage` key pins persist to (an array of
     *   `{url, title, isAnchor}`).
     * @param {number} [config.maxPins=20] Caps the number of pins; pinning past the cap is a silent no-op.
     * @param {boolean} [config.enableRecentlyViewed=true] Persists selected results and exposes them through
     *   a synthetic "Recently viewed" tab. The tab appears after the first selection.
     * @param {string} [config.recentlyViewedStorageKey='hawk:recently-viewed'] `localStorage` key used for
     *   recently viewed entries.
     * @param {number} [config.maxRecentlyViewed=10] Maximum recently viewed entries retained, newest first.
     * @param {boolean} [config.enableSecondColumn=true] Enables the preview pane. Set `false` to render the
     *   results pane as a single column at every viewport and density.
     * @param {boolean} [config.inlineFilters] Enables tags, author, and category shorthand plus
     *   `filter:field=value` and `sort:field:asc` in the search input by default.
     *   Pass true to also accept custom `field:value` shorthand, or false to disable all operators.
     * @param {boolean} [config.previewSections=false] For a page-level match (not an anchor/sub_result — those
     *   already show their one matched section in full), breaks the preview into clickable rows — one per
     *   heading matching `previewSectionSelector`, each with the heading text and a short plain-text excerpt
     *   of the content up to the next heading — instead of dumping the whole page. Falls back to the full
     *   content view if the page has no matching headings. Reuses the same fetched/cached page content the
     *   full view uses — no extra network request.
     * @param {string} [config.previewSectionSelector='h2, h3'] Which headings count as a "section" for
     *   `previewSections`.
     * @param {number} [config.previewSectionExcerptLength=140] Max characters of a `previewSections` row's
     *   excerpt before truncating with an ellipsis.
     * @param {false|{matches?: boolean|{label?: string, maxItems?: number}, pages?: boolean|{label?: string, maxItems?: number}, headings?: boolean|{label?: string, maxItems?: number}}} [config.discoveryRow=false]
     *   Adds a third row spanning the result and preview columns. Its query-match, related-page,
     *   and heading groups are derived in Pagefind result order from indexed excerpts, metadata,
     *   URLs, and sub-results. Each group is enabled by default and can be disabled or configured
     *   independently; `maxItems` defaults to 4 per group.
     * @param {object} [config.trigger] Renders hawk's own trigger button instead of requiring the consumer to
     *   build one — omit entirely to keep today's behavior (`triggerSelector` pointing at hand-built markup).
     * @param {'minimal'|'compact'|'default'} [config.trigger.kind='default'] `'minimal'`: icon only. `'compact'`:
     *   icon + "Search". `'default'`: icon + "Search..." + a Ctrl/Cmd+K hint (omitted if `hotkeys.open` is off).
     * @param {string|HTMLElement} config.trigger.container Required — selector or element the trigger button is
     *   appended into. Always marked `[data-search-trigger]` regardless of a customized `triggerSelector`.
     * @param {Partial<typeof DEFAULT_STRINGS>} [config.strings] Overrides for any UI text (localization).
     *   See `DEFAULT_STRINGS` for the full key list; `noResults`/`matchingResults`/`entries` are
     *   functions, not plain strings, so a locale can supply its own pluralization.
     * @param {(query: string) => void} [config.onOpen]
     * @param {() => void} [config.onClose]
     * @param {(item: object) => void} [config.onSelect]
     */
constructor(t={}){var e,G,X,Z,tt,it,st,nt,at;if($e(this,V),$e(this,i),$e(this,s),$e(this,n),$e(this,a),$e(this,l),$e(this,r),$e(this,h),$e(this,o),$e(this,c),$e(this,u),$e(this,d),$e(this,p),$e(this,g),$e(this,f),$e(this,w),$e(this,y),$e(this,m),$e(this,v),$e(this,k),$e(this,b),$e(this,S,0),$e(this,$),$e(this,x,!1),$e(this,A),$e(this,C),$e(this,M),$e(this,L),$e(this,P),$e(this,T),$e(this,E),$e(this,R),$e(this,D),$e(this,H),$e(this,W),$e(this,q),$e(this,N),$e(this,O),$e(this,I),$e(this,j),$e(this,F),$e(this,K),$e(this,U),$e(this,B),!t.index&&!t.pagefind)throw new Error("HawkSearch requires config.index (the Pagefind bundle base path) or config.pagefind.");this.id=t.id||`hawk-search-${_e+=1}`,this.indexBasePath=t.index?t.index.endsWith("/")?t.index:`${t.index}/`:null,xe(this,T,t.pagefind||null),this.triggerSelector=t.triggerSelector||"[data-search-trigger]",this.container=t.container||("undefined"!=typeof document?document.body:null);const lt=Ae(this,V,ot).call(this);this.params=ve(me(me(me({},Ie),lt?{density:lt}:{}),t.params),{offset:me(me({},Ie.offset),null==(e=t.params)?void 0:e.offset)}),this.categoryFilterName=t.categoryFilterName||"category",this.tabsUrl=t.tabs||t.categories?null:t.tabsUrl||null,this.includeAllTab=!1!==t.includeAllTab,this.pagefindOptions=t.pagefindOptions||{},this.pagefindInitOptions=t.pagefindInitOptions||{},this.pagefindMergeIndexes=Array.isArray(t.pagefindMergeIndexes)?t.pagefindMergeIndexes:[],this.maxResults=Ae(this,V,Y).call(this,t.maxResults,18),this.resultHydrationConcurrency=Math.max(1,Ae(this,V,Y).call(this,t.resultHydrationConcurrency,6)),this.maxCandidateResults=Ae(this,V,Y).call(this,t.maxCandidateResults,3*this.maxResults),this.showResultDate=!0===t.showResultDate,this.resultDateMetaKey=t.resultDateMetaKey||"date",this.resultDateFormat="relative"===t.resultDateFormat?"relative":"timestamp",this.showResultTags=!1!==t.showResultTags,this.resultTagsMetaKey=t.resultTagsMetaKey||"tags",this.resultAccentColors=Array.isArray(t.resultAccentColors)?t.resultAccentColors.filter(Boolean):[],this.tagAccentColors=!1===t.tagAccentColors?[]:Array.isArray(t.tagAccentColors)?t.tagAccentColors.filter(Boolean):Oe,this.showSubpageConnector=!1!==t.showSubpageConnector;const rt=!1!==t.headerControls&&(t.headerControls||{});this.densityChoices=[...je].filter(t=>{var e;return!1!==(null==(e=rt.density)?void 0:e[t])}),this.headerControls={density:!1!==rt&&!1!==rt.density&&this.densityChoices.length>0,escape:!1!==rt&&!1!==rt.escape,densityLayout:null!=(X=null==(G=rt.density)?void 0:G.layout)?X:"slideout"};const ht=Array.isArray(t.excludePages)?t.excludePages:t.excludePages?[t.excludePages]:[];this.excludePages=new Set(ht.map(t=>Ae(this,V,Ot).call(this,t))),this.contentSelector=t.contentSelector||"[data-pagefind-body]",this.disableDefaultMarkdownStyles=t.disableDefaultMarkdownStyles||!1,this.rotatingPlaceholders=t.rotatingPlaceholders||[],this.showPoweredBy=!1!==t.showPoweredBy,this.poweredByHref=t.poweredByHref||"https://pagefind.app/",this.enablePins=!1!==t.enablePins,this.pinStorageKey=t.pinStorageKey||"hawk:pins",this.maxPins=null!=(Z=t.maxPins)?Z:20,this.enableRecentlyViewed=!1!==t.enableRecentlyViewed,this.recentlyViewedStorageKey=t.recentlyViewedStorageKey||"hawk:recently-viewed",this.maxRecentlyViewed=null!=(tt=t.maxRecentlyViewed)?tt:10,this.enableSecondColumn=!1!==t.enableSecondColumn,this.inlineFilters=!1!==t.inlineFilters,xe(this,l,!0===t.inlineFilters),this.previewSections=t.previewSections||!1,this.previewSectionSelector=t.previewSectionSelector||"h2, h3",this.previewSectionExcerptLength=null!=(it=t.previewSectionExcerptLength)?it:140,this.discoveryRow=Ae(this,V,J).call(this,t.discoveryRow),this.triggerConfig=t.trigger||null,this.hotkeys=me(me({},Be),t.hotkeys),this.strings=me(me({},ze),t.strings),this.defaultPreviewUrl=t.defaultPreviewUrl||null,this.defaultPreviewTitle=t.defaultPreviewTitle||"",this.revealAnimation=!1!==t.revealAnimation&&(t.revealAnimation||"scale-fade"),this.revealDuration=null!=(nt=null!=(st=t.revealDuration)?st:Ve[this.revealAnimation])?nt:220,this.resultsReveal=!1!==t.resultsReveal,this.resultsRevealDirection=t.resultsRevealDirection||"up",this.resultsRevealStagger=null!=(at=t.resultsRevealStagger)?at:22,this.backdrop=t.backdrop||{},this.eagerResults=!1!==t.eagerResults,this.onOpen=t.onOpen,this.onClose=t.onClose,this.onSelect=t.onSelect,xe(this,i,Ae(this,V,z).call(this,t.theme)),xe(this,s,Ae(this,V,_).call(this,t.animation)),xe(this,n,""),xe(this,h,0),xe(this,o,-1),xe(this,c,[]),xe(this,u,0),xe(this,d,this.enablePins?Ae(this,V,ut).call(this):[]),xe(this,p,this.enableRecentlyViewed?Ae(this,V,dt).call(this):[]),xe(this,w,t.defaultTab||"all"),xe(this,f,Ae(this,V,Q).call(this,t)),xe(this,y,null!==Se(this,f)),xe(this,m,!1),xe(this,v,null),xe(this,k,null),xe(this,A,null),xe(this,C,null),xe(this,M,null),xe(this,L,null),xe(this,P,new Map),xe(this,F,new Map),this.container&&(Ae(this,V,et).call(this),!0===t.preload&&Ae(this,V,St).call(this))}
/**
     * Registers a theme plugin so it can be selected by name.
     * @param {string} name
     * @param {import('./hawk-theme-typeflow.js').HawkTheme} theme
     */static registerTheme(t,e){We.set(t,e)}
/**
     * Registers an animation driver plugin so it can be selected by name.
     * @param {string} name
     * @param {import('./hawk-animation-instant.js').HawkAnimationDriver} driver
     */static registerAnimation(t,e){qe.set(t,e)}
/** Public, introspectable state — mirrors the org's "no emitter, poll the public state" convention. */get state(){return{open:Se(this,m),query:Se(this,n),selectedIndex:Se(this,o),matches:Se(this,c),pageCount:Se(this,u),pins:Se(this,d),recentlyViewed:Se(this,p),secondColumnEnabled:this.enableSecondColumn,activeTab:Se(this,w),error:Se(this,A)}}
/**
     * Updates layout params after construction, including density-button visibility.
     * @param {Partial<typeof DEFAULT_PARAMS>} params
     */setParams(t){this.params=ve(me(me({},this.params),t),{offset:me(me({},this.params.offset),null==t?void 0:t.offset)}),Ae(this,V,rt).call(this)}
/**
     * Warms Pagefind and the initial listing without opening or focusing the dialog.
     * Concurrent calls and an overlapping open share the same initialization.
     * @returns {Promise<boolean>} Whether Pagefind loaded; false after failure or destruction.
     */preload(){var t;return null==(t=Se(this,$))||t.call(this),xe(this,$,null),Se(this,x)||!Se(this,E)?Promise.resolve(!1):(Se(this,b)||xe(this,b,Ae(this,V,$t).call(this).then(t=>(t||Se(this,x)||(xe(this,k,null),xe(this,b,null)),Boolean(t)&&!Se(this,x)))),Se(this,b))}
/** Opens the search modal and focuses the input. */open(){var t,e;Se(this,x)||(null==(t=Se(this,$))||t.call(this),xe(this,$,null),clearTimeout(Se(this,B)),delete Se(this,E).dataset.hawkAnimState,Se(this,E).hidden=!1,document.body.style.overflow="hidden",xe(this,m,!0),Ae(this,V,$t).call(this),Ae(this,V,oe).call(this),Ae(this,V,re).call(this)&&(Se(this,E).dataset.hawkAnimState="opening",xe(this,B,setTimeout(()=>{delete Se(this,E).dataset.hawkAnimState},this.revealDuration))),setTimeout(()=>{Se(this,R).focus(),Se(this,R).select()},40),null==(e=this.onOpen)||e.call(this,Se(this,n)))}
/** Closes the search modal. */close(){var t;document.body.style.overflow="",xe(this,m,!1),Ae(this,V,oe).call(this),null==(t=this.onClose)||t.call(this),clearTimeout(Se(this,B)),Ae(this,V,re).call(this)?(Se(this,E).dataset.hawkAnimState="closing",xe(this,B,setTimeout(()=>{Se(this,E).hidden=!0,delete Se(this,E).dataset.hawkAnimState},this.revealDuration))):Se(this,E).hidden=!0}
/** Removes the modal from the DOM and detaches listeners. */destroy(){var t,e,i,n,a;xe(this,x,!0),Ce(this,h)._++,null==(t=Se(this,$))||t.call(this),xe(this,$,null),Ae(this,V,Jt).call(this),Se(this,W)&&Se(this,s).stop(Se(this,W)),null==(i=null==(e=Se(this,K))?void 0:e.removeEventListener)||i.call(e,"change",Se(this,U)),Se(this,F).forEach(t=>clearTimeout(t)),clearTimeout(Se(this,B)),null==(n=Se(this,E))||n.remove(),null==(a=Se(this,g))||a.remove()}};e=new WeakMap,i=new WeakMap,s=new WeakMap,n=new WeakMap,a=new WeakMap,l=new WeakMap,r=new WeakMap,h=new WeakMap,o=new WeakMap,c=new WeakMap,u=new WeakMap,d=new WeakMap,p=new WeakMap,g=new WeakMap,f=new WeakMap,w=new WeakMap,y=new WeakMap,m=new WeakMap,v=new WeakMap,k=new WeakMap,b=new WeakMap,S=new WeakMap,$=new WeakMap,x=new WeakMap,A=new WeakMap,C=new WeakMap,M=new WeakMap,L=new WeakMap,P=new WeakMap,T=new WeakMap,E=new WeakMap,R=new WeakMap,D=new WeakMap,H=new WeakMap,W=new WeakMap,q=new WeakMap,N=new WeakMap,O=new WeakMap,I=new WeakMap,j=new WeakMap,F=new WeakMap,K=new WeakMap,U=new WeakMap,B=new WeakMap,V=new WeakSet,z=function(t){if(!t)return We.get("typeflow")||null;if("string"==typeof t){const e=We.get(t);if(!e)throw new Error(`HawkSearch: no theme registered as "${t}". Call HawkSearch.registerTheme first.`);return e}return t},_=function(t){if(!1===t)return qe.get("instant");if(!t)return qe.get("typeflow")||qe.get("instant");if("string"==typeof t){const e=qe.get(t);if(!e)throw new Error(`HawkSearch: no animation driver registered as "${t}". Call HawkSearch.registerAnimation first.`);return e}return t},
/** Normalizes the opt-in discovery row while keeping each group independently configurable. */
J=function(t){if(!t)return null;const e=!0===t?{}:t,i=t=>{if(!1===t)return null;const e=t&&"object"==typeof t?t:{},i=Number(e.maxItems);return{label:e.label||"",maxItems:Number.isFinite(i)&&i>=0?Math.floor(i):4}};return{matches:i(e.matches),pages:i(e.pages),headings:i(e.headings)}},
/**
   * Resolves `config.tabs`/`config.categories` into a normalized tab list, or `null` if neither
   * is configured (meaning: derive tabs from Pagefind's `filters()` once the index loads).
   */
Q=function(t){return t.tabs?Ae(this,V,G).call(this,t.tabs):t.categories?Ae(this,V,G).call(this,t.categories.map(t=>({id:t,label:t,filter:{[this.categoryFilterName]:t}}))):null},
/**
   * Fills in `id` (slugified from `label` when omitted) and prepends a filterless "All" tab
   * per `includeAllTab`.
   * @param {Array<{id?: string, label: string, filter?: Record<string, string|string[]>, pagefindOptions?: Record<string, unknown>}>} tabs
   */
G=function(t){const e=t.map(t=>({id:t.id||Ae(this,V,X).call(this,t.label),label:t.label,filter:t.filter||null,
// t.sort is sugar for pagefindOptions.sort — merged in rather than replacing the rest of
// a tab's own pagefindOptions, so e.g. { sort, ranking } can both be set at once.
pagefindOptions:t.sort?ve(me({},t.pagefindOptions||{}),{sort:t.sort}):t.pagefindOptions||null,defaultPreviewUrl:t.defaultPreviewUrl||null,defaultPreviewTitle:t.defaultPreviewTitle||"",accentColor:t.accentColor||null}));return this.includeAllTab?[{id:"all",label:"All",filter:null,pagefindOptions:null},...e]:e},X=function(t){return String(t).toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"tab"},
/** Returns a finite non-negative integer, or `fallback` for an invalid value. */
Y=function(t,e){const i=Number(null!=t?t:e);return Number.isFinite(i)&&i>=0?Math.floor(i):e},
/**
   * Escapes `str` for safe interpolation into an `innerHTML` template literal. Unlike the
   * fetched-page-content trust boundary documented for the preview pane (that content is the
   * site's own already-built output, deliberately not sanitized) — a typed query is visitor
   * input, always untrusted, and `strings.noResults(query)` is the one place it reaches
   * `innerHTML`. Escaping the argument here (not the string `noResults` returns) protects any
   * `config.strings.noResults` override too, not just the default.
   */
Z=function(t){return String(t).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]))},
/**
   * Sets the resolved tab list, validates `#currentTabId` against it (falling back to `'all'`,
   * or the first tab if there's no `'all'`, with a console warning if a configured `defaultTab`
   * didn't match), and re-renders the filter pills.
   * @param {ReturnType<HawkSearch['#normalizeTabs']>} tabs
   */
tt=function(t){var e,i;xe(this,f,t),t.some(t=>t.id===Se(this,w))||("all"!==Se(this,w)&&Se(this,w)!==Ke&&Se(this,w)!==Ue&&console.warn(`HawkSearch: no tab with id "${Se(this,w)}" (defaultTab); falling back to "all".`),xe(this,w,t.some(t=>"all"===t.id)?"all":null!=(i=null==(e=t[0])?void 0:e.id)?i:"all")),Ae(this,V,Rt).call(this)},et=function(){Ae(this,V,it).call(this);const t=document.createElement("div");t.innerHTML=Ae(this,V,lt).call(this),xe(this,E,t.firstElementChild),this.container.appendChild(Se(this,E)),xe(this,R,Se(this,E).querySelector(".hawk-modal-input")),xe(this,D,Se(this,E).querySelector(".hawk-input-wrap")),xe(this,a,Se(this,E).querySelector(".hawk-query-mirror")),xe(this,H,Se(this,E).querySelector(".hawk-input-ghost")),Se(this,H)&&(Se(this,H).textContent=this.rotatingPlaceholders[0],Ae(this,V,oe).call(this)),xe(this,q,Se(this,E).querySelector(".hawk-results-pane")),xe(this,N,Se(this,E).querySelector(".hawk-preview-pane")),xe(this,O,Se(this,E).querySelector(".hawk-discovery-row")),xe(this,I,Se(this,E).querySelector(".hawk-modal-filters")),xe(this,j,Se(this,E).querySelector(".hawk-modal-counter")),[Se(this,q),Se(this,N),Se(this,I),Se(this,O)].filter(Boolean).forEach(t=>Ae(this,V,he).call(this,t)),Se(this,i)&&(Se(this,i).apply(Se(this,E)),Object.entries(Se(this,i).tokens||{}).forEach(([t,e])=>{Se(this,E).style.setProperty(t,e)})),this.disableDefaultMarkdownStyles&&(Se(this,E).dataset.hawkMarkdownStyles="off"),this.revealAnimation&&(Se(this,E).dataset.hawkReveal=this.revealAnimation,Se(this,E).style.setProperty("--hawk-reveal-duration",`${this.revealDuration}ms`)),this.resultsReveal&&(Se(this,E).dataset.hawkResultsReveal=this.resultsRevealDirection,Se(this,E).style.setProperty("--hawk-results-stagger",`${this.resultsRevealStagger}ms`)),this.backdrop.color&&Se(this,E).style.setProperty("--hawk-backdrop",this.backdrop.color),this.backdrop.gradient&&Se(this,E).style.setProperty("--hawk-backdrop-gradient",this.backdrop.gradient),void 0!==this.backdrop.opacity&&Se(this,E).style.setProperty("--hawk-backdrop-opacity",String(this.backdrop.opacity)),this.backdrop.blur&&Se(this,E).style.setProperty("--hawk-backdrop-blur",this.backdrop.blur),Ae(this,V,rt).call(this),Ae(this,V,Ft).call(this,"empty"),Se(this,y)&&Ae(this,V,tt).call(this,Ae(this,V,mt).call(this,Se(this,f)));const e=Ae(this,V,Mt).call(this);if(this.enableSecondColumn&&e.url&&Ae(this,V,Lt).call(this,e.url,e.title),document.querySelectorAll(this.triggerSelector).forEach(t=>{t.addEventListener("click",()=>this.open())}),Se(this,E).querySelectorAll("[data-search-close]").forEach(t=>{t.addEventListener("click",()=>this.close())}),Se(this,E).addEventListener("click",t=>{const e=t.target.closest(".hawk-density-btn");e&&Se(this,E).contains(e)&&(this.setParams({density:e.dataset.density}),Ae(this,V,ct).call(this,e.dataset.density),Ae(this,V,at).call(this,e))}),Se(this,E).addEventListener("keydown",t=>{"Escape"===t.key&&Ae(this,V,at).call(this,t.target)&&(t.preventDefault(),t.stopPropagation())}),Se(this,E).addEventListener("focusout",t=>{const e=t.target.closest(".hawk-density-disclosure[open]");e&&!e.contains(t.relatedTarget)&&(e.open=!1)}),Se(this,R).addEventListener("input",()=>{Ae(this,V,qt).call(this,Se(this,R).value),Ae(this,V,oe).call(this)}),Se(this,a)){const t=()=>Se(this,a).scrollLeft=Se(this,R).scrollLeft;Se(this,R).addEventListener("scroll",t),Se(this,R).addEventListener("select",t),Se(this,R).addEventListener("keyup",t)}Se(this,R).addEventListener("keydown",t=>Ae(this,V,te).call(this,t)),Se(this,R).addEventListener("focus",()=>Ae(this,V,$t).call(this),{once:!0}),Se(this,q).addEventListener("keydown",t=>Ae(this,V,ee).call(this,t)),Se(this,N).addEventListener("keydown",t=>Ae(this,V,ie).call(this,t)),Se(this,N).addEventListener("focus",()=>{Se(this,E).dataset.hawkShowPreview="true"}),Se(this,N).addEventListener("blur",()=>{Se(this,E).dataset.hawkShowPreview="false"}),document.addEventListener("keydown",t=>Ae(this,V,se).call(this,t))},
/**
   * Renders hawk's own trigger button into `triggerConfig.container` (config.trigger) — the
   * default `[data-search-trigger]` marker means the existing triggerSelector-based click wiring
   * later in #mount() picks it up automatically, no separate listener needed. A no-op when
   * config.trigger wasn't given (today's only mode: triggerSelector points at hand-built markup).
   */
it=function(){if(!this.triggerConfig)return;const t="string"==typeof this.triggerConfig.container?document.querySelector(this.triggerConfig.container):this.triggerConfig.container;if(!t)return void console.warn(`HawkSearch: config.trigger.container "${this.triggerConfig.container}" not found — no built-in trigger rendered.`);const e=this.triggerConfig.kind||"default",s=document.createElement("button");s.type="button",s.className=`hawk-trigger hawk-trigger-${e}`,s.setAttribute("data-search-trigger",""),"minimal"===e&&s.setAttribute("aria-label",this.strings.dialogLabel),s.innerHTML=Ae(this,V,st).call(this,e),Se(this,i)&&(Se(this,i).apply(s),Object.entries(Se(this,i).tokens||{}).forEach(([t,e])=>{s.style.setProperty(t,e)})),t.appendChild(s),xe(this,g,s)},st=function(t){var e;const i=this.strings,s=(null==(e=this.triggerConfig)?void 0:e.icon)||'<svg class="hawk-trigger-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="7" cy="7" r="5" stroke="currentColor" stroke-width="1.5"/><path d="M11 11L14.5 14.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';if("minimal"===t)return s;if("compact"===t)return`${s}<span class="hawk-trigger-label">${i.triggerLabel}</span>`;const n=this.hotkeys.open?`<kbd class="hawk-trigger-kbd">${i.triggerKbd}</kbd>`:"";return`${s}<span class="hawk-trigger-label">${i.triggerLabelLong}</span>${n}`},nt=function(){if(!this.headerControls.density||!this.params.allowDensityToggle)return"";const t=this.strings,e={fit:t.densityFit,medium:t.densityMedium,compact:t.densityCompact},i=Ae(this,V,Z).call(this,t.densityGroupLabel),s=`<div class="hawk-density-toggle" role="group" aria-label="${i}">${this.densityChoices.map(t=>`<button type="button" class="hawk-density-btn" data-density="${t}">${Ae(this,V,Z).call(this,e[t])}</button>`).join("")}</div>`,{densityLayout:n}=this.headerControls;if("inline"===n)return s;return`<details class="hawk-density-disclosure${"dropdown"!==n?" hawk-density-slideout":""}"><summary aria-label="${i}" title="${i}"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M3 4h10M5 7h6m-5 4 2 2 2-2"/></svg></summary>${s}</details>`},at=function(t){const e=t.closest(".hawk-density-disclosure[open]");return!!e&&(e.querySelector("summary").focus(),e.open=!1,!0)},lt=function(){const t=this.strings;return`\n      <div id="${this.id}" class="hawk-modal" role="dialog" aria-modal="true" aria-label="${t.dialogLabel}" hidden>\n        <div class="hawk-modal-backdrop" data-search-close tabindex="-1"></div>\n        <div class="hawk-modal-dialog">\n          <div class="hawk-modal-header">\n            <div class="hawk-input-wrap">\n              ${this.inlineFilters?'<div class="hawk-query-mirror" aria-hidden="true"></div>':""}\n              <input class="hawk-modal-input" type="search" placeholder="${this.rotatingPlaceholders.length?"":t.inputPlaceholder}" autocomplete="off" spellcheck="false"\n                aria-autocomplete="list" aria-controls="${this.id}-results" />\n              ${this.rotatingPlaceholders.length?'<span class="hawk-input-ghost" aria-hidden="true"></span>':""}\n            </div>\n            ${Ae(this,V,nt).call(this)}\n            ${this.headerControls.escape?`<button class="hawk-modal-esc" data-search-close type="button"><kbd>${t.escKey}</kbd></button>`:""}\n          </div>\n          <div class="hawk-modal-filters" role="tablist" aria-label="${t.filtersLabel}"></div>\n          <div class="hawk-modal-body" data-hawk-alignment="${this.params.alignment}" data-hawk-discovery="${Boolean(this.discoveryRow)}">\n            <div class="hawk-results-pane" id="${this.id}-results" role="listbox" aria-live="polite" tabindex="0"></div>\n            <aside class="hawk-preview-pane" aria-live="polite" aria-label="${t.previewLabel}" tabindex="0">\n              <div class="hawk-preview-empty">${t.previewEmpty}</div>\n            </aside>\n            ${this.discoveryRow?`<section class="hawk-discovery-row" aria-label="${Ae(this,V,Z).call(this,t.discoveryLabel)}" aria-live="polite"></section>`:""}\n          </div>\n          <div class="hawk-modal-footer">\n            <span class="hawk-hint">&uarr;&darr; ${t.hintNavigate}</span>\n            <span class="hawk-hint">&crarr; ${t.hintSelect}</span>\n            <span class="hawk-hint">${t.escKey} ${t.hintClose}</span>\n            <div class="hawk-modal-counter">${t.typeToSearch}</div>\n            ${this.showPoweredBy?`<a class="hawk-powered-by" href="${this.poweredByHref}" target="_blank" rel="noreferrer">${t.poweredBy}</a>`:""}\n          </div>\n        </div>\n      </div>\n    `.trim()},rt=function(){var t,e;const i=Se(this,E).querySelector(".hawk-density-disclosure, .hawk-density-toggle"),s=this.headerControls.density&&this.params.allowDensityToggle;i&&!s?(i.contains(document.activeElement)&&Se(this,R).focus(),i.remove()):!i&&s&&Se(this,E).querySelector(".hawk-input-wrap").insertAdjacentHTML("afterend",Ae(this,V,nt).call(this));const{scale:n,position:a,offset:l,columns:r,breakpoint:h,density:o,verticalFit:c}=this.params;Se(this,E).style.setProperty("--hawk-scale",String(n)),Se(this,E).style.setProperty("--hawk-offset-x",Ae(this,V,ht).call(this,l.x)),Se(this,E).style.setProperty("--hawk-offset-y",Ae(this,V,ht).call(this,l.y)),Se(this,E).dataset.hawkPosition=a,Se(this,E).dataset.hawkDensity=o,Se(this,E).dataset.hawkVerticalFit=String(!0===c),Se(this,E).dataset.hawkSecondColumn=String(this.enableSecondColumn),Se(this,E).querySelector(".hawk-modal-body").dataset.hawkColumns=String(this.enableSecondColumn?r:1),Se(this,E).querySelectorAll(".hawk-density-btn").forEach(t=>{const e=t.dataset.density===o;t.classList.toggle("active",e),t.setAttribute("aria-pressed",String(e))}),Se(this,K)&&(null==(e=(t=Se(this,K)).removeEventListener)||e.call(t,"change",Se(this,U)),xe(this,K,null)),"function"==typeof window.matchMedia&&(xe(this,K,window.matchMedia(`(max-width: ${h}px)`)),xe(this,U,()=>{Se(this,E).dataset.hawkCompact=String(Se(this,K).matches)}),Se(this,K).addEventListener("change",Se(this,U)),Se(this,U).call(this))},ht=function(t){return"number"==typeof t?`${t}px`:String(t)},
/** Reads a persisted density preference, if any. Never throws (private browsing, SSR, etc.). */
ot=function(){try{const t="undefined"!=typeof localStorage?localStorage.getItem(Fe):null;return je.has(t)?t:null}catch(t){return null}},
/** Persists a density preference so it survives modal close/reopen and page reloads. */
ct=function(t){try{null==localStorage||localStorage.setItem(Fe,t)}catch(t){}},
/** Reads persisted pins. Never throws (private browsing, SSR, corrupt JSON, etc.). */
ut=function(){try{const t="undefined"!=typeof localStorage?localStorage.getItem(this.pinStorageKey):null,e=t?JSON.parse(t):[];return Array.isArray(e)?e:[]}catch(t){return[]}},
/** Reads the newest-first recently viewed list. Invalid or unavailable storage is empty. */
dt=function(){try{const t="undefined"!=typeof localStorage?localStorage.getItem(this.recentlyViewedStorageKey):null,e=t?JSON.parse(t):[];return Array.isArray(e)?e.slice(0,this.maxRecentlyViewed):[]}catch(t){return[]}},pt=function(t){try{null==localStorage||localStorage.setItem(this.recentlyViewedStorageKey,JSON.stringify(t))}catch(t){}},
/** Moves a selected result to the head of the bounded recent-history list. */
gt=function(t){if(!this.enableRecentlyViewed||!t||Ae(this,V,It).call(this,t.url))return;const e={url:t.url,title:t.title,isAnchor:Boolean(t.isAnchor),viewedAt:(new Date).toISOString()};xe(this,p,[e,...Se(this,p).filter(e=>e.url!==t.url)].slice(0,this.maxRecentlyViewed)),Ae(this,V,pt).call(this,Se(this,p)),Ae(this,V,tt).call(this,Ae(this,V,mt).call(this,Ae(this,V,ft).call(this)))},ft=function(){return(Se(this,f)||[]).filter(t=>t.id!==Ke&&t.id!==Ue)},
/** Persists the current pin list. Never throws — pins still work in-memory this session either way. */
wt=function(t){try{null==localStorage||localStorage.setItem(this.pinStorageKey,JSON.stringify(t))}catch(t){}},yt=function(t){return Se(this,d).some(e=>e.url===t)},
/** Prepends persisted utility tabs when they contain at least one visible entry. */
mt=function(t){const e=[];return this.enablePins&&Se(this,d).some(t=>!Ae(this,V,It).call(this,t.url))&&e.push({id:Ke,label:this.strings.pinnedTab,filter:null,pagefindOptions:null,defaultPreviewUrl:null,defaultPreviewTitle:""}),this.enableRecentlyViewed&&Se(this,p).some(t=>!Ae(this,V,It).call(this,t.url))&&e.push({id:Ue,label:this.strings.recentlyViewedTab,filter:null,pagefindOptions:null,defaultPreviewUrl:null,defaultPreviewTitle:""}),[...e,...t]},
/**
   * Toggles `item`'s pin state, persists it, and updates the tab list (the "Pinned" tab
   * appears/disappears as pins go from/to zero) — then refreshes whatever's currently showing:
   * re-renders the pinned list if that tab is active, re-runs the last search if the tab just
   * disappeared out from under an active Pinned view, or just re-renders the current matches
   * (no new Pagefind call needed) to flip the toggled row's pressed-state everywhere else.
   */
vt=function(t){const e=Se(this,w)===Ke;if(Ae(this,V,yt).call(this,t.url))xe(this,d,Se(this,d).filter(e=>e.url!==t.url));else{if(!(Se(this,d).length<this.maxPins))return;xe(this,d,[...Se(this,d),{url:t.url,title:t.title,isAnchor:t.isAnchor}])}Ae(this,V,wt).call(this,Se(this,d)),Ae(this,V,tt).call(this,Ae(this,V,mt).call(this,Ae(this,V,ft).call(this))),Se(this,w)===Ke?Ae(this,V,kt).call(this):e?Ae(this,V,qt).call(this,Se(this,n)):Ae(this,V,jt).call(this)},
/** Lists pinned items directly — no Pagefind call, they already carry title/url/isAnchor. */
kt=function(){xe(this,c,Se(this,d).filter(t=>!Ae(this,V,It).call(this,t.url)).map(t=>({title:t.title,url:t.url,excerpt:"",isAnchor:t.isAnchor,meta:{}}))),xe(this,u,new Set(Se(this,c).map(t=>t.url.split("#")[0])).size),xe(this,o,Se(this,c).length?0:-1),Ae(this,V,jt).call(this)},
/** Lists recently selected entries directly, newest first, without a Pagefind request. */
bt=function(){xe(this,c,Se(this,p).filter(t=>!Ae(this,V,It).call(this,t.url)).map(t=>({title:t.title,url:t.url,excerpt:"",isAnchor:t.isAnchor,meta:{}}))),xe(this,u,new Set(Se(this,c).map(t=>t.url.split("#")[0])).size),xe(this,o,Se(this,c).length?0:-1),Ae(this,V,jt).call(this)},St=function(){var t;if(null==(t=navigator.connection)?void 0:t.saveData)return;const e=()=>{if(Se(this,x))return;const t=()=>{xe(this,$,null),this.preload()};if("function"==typeof window.requestIdleCallback){const e=window.requestIdleCallback(t,{timeout:2e3});xe(this,$,()=>{var t;return null==(t=window.cancelIdleCallback)?void 0:t.call(window,e)})}else{const e=setTimeout(t,0);xe(this,$,()=>clearTimeout(e))}};"complete"===document.readyState?e():(window.addEventListener("load",e,{once:!0}),xe(this,$,()=>window.removeEventListener("load",e)))},$t=function(){return Me(this,null,function*(){if(Se(this,x))return null;if(Se(this,v))return Se(this,v);if(!Se(this,k)){const t=Se(this,S)?`?hawk-retry=${Se(this,S)}`:"",e=Se(this,T)?Promise.resolve(Se(this,T)):import(
/* @vite-ignore */
`${this.indexBasePath}pagefind.js${t}`).catch(t=>{throw xe(this,S,++Ne),t});xe(this,k,e.then(t=>Me(this,null,function*(){return Se(this,x)?null:(yield Ae(this,V,xt).call(this,t,Se(this,T)?{}:{basePath:this.indexBasePath}),Se(this,x)?null:(xe(this,A,null),xe(this,v,t),yield Ae(this,V,Tt).call(this),Se(this,x)?null:(yield Ae(this,V,At).call(this),t)))})).catch(t=>(Se(this,x)||(xe(this,v,null),xe(this,A,t),Ae(this,V,Ct).call(this)),null)))}return Se(this,k)})},xt=function(t){return Me(this,arguments,function*(t,e={}){var i,s;if(yield null==(i=t.options)?void 0:i.call(t,me(me({},e),this.pagefindInitOptions)),yield null==(s=t.init)?void 0:s.call(t),"function"==typeof t.mergeIndex)for(const e of this.pagefindMergeIndexes)(null==e?void 0:e.bundlePath)&&(yield t.mergeIndex(e.bundlePath,e.options||{}))})},At=function(){return Me(this,null,function*(){Se(this,w)!==Ke?Se(this,w)!==Ue?this.eagerResults&&!Se(this,n)&&(yield Ae(this,V,qt).call(this,"")):Ae(this,V,bt).call(this):Ae(this,V,kt).call(this)})},
/**
   * Renders a "search unavailable" state in place of results — used when Pagefind's runtime
   * fails to load, or a search call itself rejects, instead of leaving the modal on a stale
   * "Type to search" state or throwing an unhandled rejection out of an event listener.
   */
Ct=function(){Se(this,q).innerHTML=`<div class="hawk-empty hawk-load-error" role="alert">${this.strings.unavailable}</div>`,Se(this,q).removeAttribute("aria-activedescendant"),Se(this,j).textContent=this.strings.unavailableCounter,Ae(this,V,Ft).call(this,"empty")},
/**
   * The default preview to show when nothing is selected: the active tab's own
   * `defaultPreviewUrl`/`defaultPreviewTitle` if it has one, else `config.defaultPreviewUrl`/
   * `config.defaultPreviewTitle`, else neither.
   * @returns {{url: string|null, title: string}}
   */
Mt=function(){const t=(Se(this,f)||[]).find(t=>t.id===Se(this,w));return(null==t?void 0:t.defaultPreviewUrl)?{url:t.defaultPreviewUrl,title:t.defaultPreviewTitle}:{url:this.defaultPreviewUrl,title:this.defaultPreviewTitle}},
/**
   * Renders `url`'s content into the preview pane in place of a real selection — on mount before
   * any result exists, and whenever the active tab has zero matches. Reuses the same fetch/extract
   * path `#loadPreviewContent` uses for a real match, so it's real rendered page content, not a
   * special-cased fixture. A real selection (or an `eagerResults` listing) replaces it the moment
   * `#matches` is non-empty.
   * @param {string} url
   * @param {string} title
   */
Lt=function(t,e){if(t===Se(this,L))return;Ae(this,V,Jt).call(this),xe(this,L,t),Se(this,N).innerHTML=`\n      <div class="hawk-preview-header"></div>\n      <h3 class="hawk-preview-title"></h3>\n      <div class="hawk-preview-content"><div class="hawk-preview-loading">${this.strings.previewLoading}</div></div>\n    `;const i=Se(this,N).querySelector(".hawk-preview-title"),n=Se(this,N).querySelector(".hawk-preview-content");xe(this,C,Se(this,s).typeTitle(i,e,{isAnchor:!1})),Ae(this,V,Qt).call(this,{url:t,excerpt:"",isAnchor:!1},t,n)},Pt=function(){return Me(this,null,function*(){if("function"!=typeof fetch)return console.warn("HawkSearch: config.tabsUrl was set but fetch() isn't available in this environment — falling back to auto-derived tabs."),null;try{const t=yield fetch(this.tabsUrl),e=yield t.json();if(!Array.isArray(e))throw new Error("expected a JSON array of tab objects");return e}catch(t){return console.warn(`HawkSearch: failed to load config.tabsUrl ("${this.tabsUrl}") — falling back to auto-derived tabs.`,t),null}})},Tt=function(){return Me(this,null,function*(){if(Se(this,y))return;if(this.tabsUrl){const t=yield Ae(this,V,Pt).call(this);if(t)return void Ae(this,V,tt).call(this,Ae(this,V,mt).call(this,Ae(this,V,G).call(this,t)))}if(!Se(this,v))return void Ae(this,V,tt).call(this,Ae(this,V,mt).call(this,Ae(this,V,G).call(this,[])));const t=yield Ae(this,V,Et).call(this),e=Object.keys((null==t?void 0:t[this.categoryFilterName])||{});Ae(this,V,tt).call(this,Ae(this,V,mt).call(this,Ae(this,V,G).call(this,e.map(t=>({id:t,label:t,filter:{[this.categoryFilterName]:t}})))))})},Et=function(){var t;return null!=(t=Se(this,r))?t:xe(this,r,Promise.resolve().then(()=>Se(this,v).filters()).catch(()=>(xe(this,r,null),null)))},Rt=function(){const t=Se(this,f)||[];Se(this,I).innerHTML=t.map(t=>{const e=t.id===Se(this,w),i=t.accentColor?` style="--hawk-tab-accent: ${String(t.accentColor).replace(/"/g,"&quot;")}"`:"";return`<button type="button" class="hawk-filter-pill${e?" active":""}" data-filter="${t.id}" role="tab" aria-selected="${e}" aria-controls="${this.id}-results" tabindex="${e?0:-1}"${i}>${t.label}</button>`}).join("");const e=Array.from(Se(this,I).querySelectorAll(".hawk-filter-pill"));e.forEach((t,i)=>{t.addEventListener("click",()=>{Ae(this,V,Dt).call(this,t),Se(this,R).focus()}),t.addEventListener("keydown",t=>Ae(this,V,Ht).call(this,t,i,e))})},
/**
   * Activates a tab: updates selection state/ARIA and re-runs the current search scoped to it.
   * For an auto-derived tab, flag a page with `data-pagefind-filter="<categoryFilterName>:<value>"`
   * — a page can carry more than one such marker to appear under multiple tabs.
   * @param {HTMLElement} pill
   */
Dt=function(t){xe(this,w,t.dataset.filter),Se(this,I).querySelectorAll(".hawk-filter-pill").forEach(e=>{const i=e===t;e.classList.toggle("active",i),e.setAttribute("aria-selected",String(i)),e.tabIndex=i?0:-1}),Se(this,w)===Ke?(xe(this,n,""),Se(this,R).value="",Ae(this,V,Wt).call(this,"",[]),Ae(this,V,kt).call(this)):Se(this,w)===Ue?(xe(this,n,""),Se(this,R).value="",Ae(this,V,Wt).call(this,"",[]),Ae(this,V,bt).call(this)):Ae(this,V,qt).call(this,Se(this,n))},
/**
   * Standard ARIA tablist keyboard pattern: Left/Right (wraparound) and Home/End move focus
   * and activate the tab under focus.
   */
Ht=function(t,e,i){let s=null;"ArrowRight"===t.key?s=(e+1)%i.length:"ArrowLeft"===t.key?s=(e-1+i.length)%i.length:"Home"===t.key?s=0:"End"===t.key&&(s=i.length-1),null!==s&&(t.preventDefault(),i[s].focus(),Ae(this,V,Dt).call(this,i[s]))},Wt=function(t,e){if(!Se(this,a))return;const i=Se(this,a).ownerDocument,s=i.createDocumentFragment();let n=0;for(const a of e){s.append(t.slice(n,a.start));const e=i.createElement("span");e.className="hawk-query-badge",e.dataset.kind=a.kind,a.pending&&(e.dataset.pending=""),e.textContent=t.slice(a.start,a.end),s.append(e),n=a.end}e.length&&s.append(t.slice(n)),Se(this,a).replaceChildren(s),Se(this,a).scrollLeft=Se(this,R).scrollLeft},qt=function(t){return Me(this,null,function*(){var e;if(Se(this,x))return;xe(this,n,t);const{filters:i,remainingQuery:s,sort:a,badges:r,insensitiveCategories:o}=this.inlineFilters?function(t,e,i){var s;const n=Array.from(t.matchAll(/(?:[^\s"]+|"[^"]*(?:"|$))+/g)),a=new Map,l=new Set,r=[],h=[];let o;for(let c=0;c<n.length;c++){const u=n[c],d=Te.exec(u[0]);if(!d){r.push(u[0]);continue}const p=d[1].toLowerCase(),g=d[2]?u:n[c+1];let f,w=d[2]||(null==g?void 0:g[0])||"",y="filter";const m="filter"===p||"case"===p;if("sort"===p){const t=Re.exec(w);t&&(o="relevance"===w.toLowerCase()?null:{[t[1]]:(null==(s=t[2])?void 0:s.toLowerCase())||"desc"},y="sort")}else if(m){const t=Ee.exec(w);t&&([,f,w]=t)}else f=Pe.get(p),"category"!==p&&"categories"!==p||(f=e),f||!i&&d[1]!==e||(f=d[1]),!d[2]&&Te.test(w)&&(w="");if("sort"!==y){if("tag"===f&&(y="tag"),"author"===f&&(y="author"),/^"[^"]*"$/.test(w)?w=w.slice(1,-1):(w.includes('"')||w.startsWith("//"))&&(w=""),!f||!w.trim()||De.has(f)){const e=u.index+u[0].length;!d[2]&&e<t.length&&(f||m||"sort"===p)&&h.push({start:u.index,end:e,kind:"sort"===p?"sort":y,pending:!0}),r.push(u[0]);continue}a.set(f,(a.get(f)||new Set).add(w)),f===e&&"case"!==p&&l.add(w)}g!==u&&c++;const v=g.index+g[0].length;h.push({start:u.index,end:v,kind:y})}return{filters:Object.fromEntries(Array.from(a,([t,e])=>[t,He(e)])),remainingQuery:r.join(" "),sort:o,badges:h,insensitiveCategories:l}}(t,this.categoryFilterName,Se(this,l)):{filters:{},remainingQuery:t,sort:void 0,badges:[]};Ae(this,V,Wt).call(this,t,r),Ae(this,V,Ft).call(this,"loading");const u=++Ce(this,h)._;if(yield Ae(this,V,$t).call(this),!Se(this,v)||Se(this,x))return;if(null==o?void 0:o.size){const t=yield Ae(this,V,Et).call(this);if(u!==Se(this,h)||Se(this,x))return;const e=this.categoryFilterName;i[e]=function(t,e,i){const s=new Set;for(const n of"string"==typeof t?[t]:t.any){const t=n.toLowerCase(),a=e.has(n)?i.filter(e=>e.toLowerCase()===t):[];for(const t of a.length?a:[n])s.add(t)}return He(s)}(i[e],o,Object.keys((null==t?void 0:t[e])||{}))}const d=(Se(this,f)||[]).find(t=>t.id===Se(this,w)),p=me(me({},this.pagefindOptions),(null==d?void 0:d.pagefindOptions)||{});let g;((null==d?void 0:d.filter)||Object.keys(i).length)&&(p.filters=me(me(me({},p.filters),null==d?void 0:d.filter),i)),null===a?delete p.sort:a&&(p.sort=a);try{const t=s.trim()?yield Se(this,v).debouncedSearch(s,p):yield Se(this,v).search(null,p);if(!t)return;({results:g}=t)}catch(t){if(u!==Se(this,h))return;return xe(this,A,t),void Ae(this,V,Ct).call(this)}if(u!==Se(this,h))return;const y=(g||[]).slice(0,this.maxCandidateResults),m=[];let k=-1;for(let t=0;t<y.length&&m.length<this.maxResults;t+=this.resultHydrationConcurrency){const i=y.slice(t,t+this.resultHydrationConcurrency);let s;try{s=yield Promise.all(i.map(t=>t.data()))}catch(t){if(u!==Se(this,h))return;return xe(this,A,t),void Ae(this,V,Ct).call(this)}if(u!==Se(this,h))return;for(const t of s)if(!Ae(this,V,It).call(this,t.url)){m.push({title:(null==(e=t.meta)?void 0:e.title)||this.strings.untitled,url:t.url,excerpt:t.excerpt,isAnchor:!1,meta:t.meta||{}});for(const e of t.sub_results||[])if(e.url!==t.url&&(m.push({title:e.title,url:e.url,excerpt:e.excerpt,isAnchor:!0,meta:t.meta||{}}),m.length>=this.maxResults))break;if(m.length>=this.maxResults)break}m.length&&m.length!==k&&(Ae(this,V,Nt).call(this,m),k=Se(this,c).length)}u===Se(this,h)&&k!==Math.min(m.length,this.maxResults)&&Ae(this,V,Nt).call(this,m)})},
/** Commits one ordered progressive search batch and updates every result-derived surface. */
Nt=function(t){xe(this,c,t.slice(0,this.maxResults)),xe(this,u,new Set(Se(this,c).map(t=>t.url.split("#")[0])).size),xe(this,o,Se(this,c).length?0:-1),Ae(this,V,jt).call(this)},
/**
   * Normalizes a result URL to page identity for `excludePages`: origin, search, hash, and a
   * trailing slash are irrelevant. A fixed base keeps relative paths deterministic everywhere.
   */
Ot=function(t){try{const e=new URL(String(t),"https://hawk.local/").pathname;return"/"===e?"/":e.replace(/\/$/,"")}catch(e){return String(t).split(/[?#]/,1)[0].replace(/\/$/,"")||"/"}},It=function(t){return this.excludePages.has(Ae(this,V,Ot).call(this,t))},jt=function(){if(!Se(this,c).length)return Se(this,q).innerHTML=`<div class="hawk-empty">${this.strings.noResults(Ae(this,V,Z).call(this,Se(this,n)))}</div>`,Se(this,q).removeAttribute("aria-activedescendant"),Se(this,j).textContent=Se(this,n)?this.strings.matchingResults(0,0):this.strings.typeToSearch,Ae(this,V,_t).call(this),void Ae(this,V,Ft).call(this,"empty");Se(this,j).textContent=Se(this,n)?this.strings.matchingResults(Se(this,c).length,Se(this,u)):this.strings.entries(Se(this,c).length,Se(this,u)),Se(this,q).innerHTML=Se(this,c).map((t,e)=>{const i=this.enablePins&&Ae(this,V,yt).call(this,t.url),s=Math.min(e,10),n=this.resultAccentColors.length?`;--hawk-result-accent:${this.resultAccentColors[e%this.resultAccentColors.length]}`:"";return`\n        <a href="${t.url}" id="${this.id}-result-${e}" class="hawk-result-item${t.isAnchor&&this.showSubpageConnector?" hawk-result-item--subpage":""}${e===Se(this,o)?" is-selected":""}" data-index="${e}" role="option" tabindex="-1" aria-selected="${e===Se(this,o)}" style="--hawk-row-index: ${s}${n}">\n          <div class="hawk-result-header">\n            <span class="hawk-result-title">${t.title}</span>\n            ${this.enablePins?`<span class="hawk-pin-btn${i?" is-pinned":""}" role="button" aria-pressed="${i}" data-index="${e}">${i?this.strings.unpinAction:this.strings.pinAction}</span>`:""}\n          </div>\n          ${Ae(this,V,Vt).call(this,t)}\n          <div class="hawk-result-desc">${t.excerpt||""}</div>\n        </a>`}).join(""),Se(this,q).setAttribute("aria-activedescendant",`${this.id}-result-${Se(this,o)}`),Se(this,q).querySelectorAll(".hawk-result-item").forEach(t=>{t.addEventListener("mouseenter",()=>Ae(this,V,zt).call(this,Number(t.dataset.index),!1)),t.addEventListener("click",e=>{var i;const s=Number(t.dataset.index);if(e.target.closest(".hawk-pin-btn"))return e.preventDefault(),e.stopPropagation(),void Ae(this,V,vt).call(this,Se(this,c)[s]);Ae(this,V,gt).call(this,Se(this,c)[s]),null==(i=this.onSelect)||i.call(this,Se(this,c)[s])})}),Ae(this,V,_t).call(this),Ae(this,V,Ft).call(this,"ready")},
/**
   * Renders the optional discovery row exclusively from Pagefind's indexed result payload.
   * Iteration order is unchanged, so the compact links preserve Pagefind's ranking.
   */
Ft=function(t){if(!Se(this,O)||!this.discoveryRow)return;const e=Object.entries(this.discoveryRow).filter(([,t])=>t);if(!e.length)return void(Se(this,O).hidden=!0);if(Se(this,O).hidden=!1,Se(this,O).setAttribute("aria-busy",String("loading"===t)),"loading"===t)return void(Se(this,O).innerHTML=`<div class="hawk-discovery-status" role="status">${Ae(this,V,Z).call(this,this.strings.discoveryLoading)}</div>`);const i="empty"===t?{matches:[],pages:[],headings:[]}:Ae(this,V,Kt).call(this),s={matches:this.strings.discoveryMatches,pages:this.strings.discoveryPages,headings:this.strings.discoveryHeadings};Se(this,O).innerHTML=e.map(([t,e])=>{const n=i[t].slice(0,e.maxItems),a=n.length?`<ul class="hawk-discovery-list">${n.map(t=>`\n              <li><a class="hawk-discovery-link" href="${Ae(this,V,Z).call(this,Ae(this,V,Bt).call(this,t.url))}" aria-label="${Ae(this,V,Z).call(this,`${t.label}: ${t.context}`)}">${Ae(this,V,Z).call(this,t.label)}</a></li>`).join("")}</ul>`:`<p class="hawk-discovery-empty">${Ae(this,V,Z).call(this,this.strings.discoveryEmpty)}</p>`;return`<div class="hawk-discovery-group" data-hawk-discovery-group="${t}">\n          <h3 class="hawk-discovery-title">${Ae(this,V,Z).call(this,e.label||s[t])}</h3>\n          ${a}\n        </div>`}).join("")},
/** Produces stable, de-duplicated link groups without fetching or parsing source pages. */
Kt=function(){var t;const e={matches:[],pages:[],headings:[]},i={matches:new Set,pages:new Set,headings:new Set};for(const s of Se(this,c)){const n=String(s.url||"").split("#")[0],a=(null==(t=s.meta)?void 0:t.title)||(s.isAnchor?this.strings.untitled:s.title);n&&!i.pages.has(n)&&(i.pages.add(n),e.pages.push({label:a,context:a,url:n})),s.isAnchor&&s.url&&!i.headings.has(s.url)&&(i.headings.add(s.url),e.headings.push({label:s.title,context:a,url:s.url}));const l=document.createElement("div");l.innerHTML=s.excerpt||"";for(const t of l.querySelectorAll("mark")){const n=t.textContent.trim().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu,""),l=n.toLocaleLowerCase();n&&!i.matches.has(l)&&(i.matches.add(l),e.matches.push({label:n,context:s.title||a,url:s.url}))}}return e},
/**
   * Formats a result date as relative time ("7 days ago", "last month") via the built-in
   * Intl.RelativeTimeFormat — no date library needed. Division ladder from MDN's own
   * RelativeTimeFormat example: walks up from seconds to years, picking the first unit the
   * magnitude fits under. Falls back to the raw value for anything Date can't parse.
   */
Ut=function(t){const i=new Date(t);if(Number.isNaN(i.getTime()))return String(t);let s=(i.getTime()-Date.now())/1e3;const n=[{amount:60,unit:"second"},{amount:60,unit:"minute"},{amount:24,unit:"hour"},{amount:30,unit:"day"},{amount:12,unit:"month"},{amount:Number.POSITIVE_INFINITY,unit:"year"}];for(const{amount:t,unit:i}of n){if(Math.abs(s)<t)return Se(Je,e).format(Math.round(s),i);s/=t}return String(t)},
/** Converts same-origin Pagefind URLs to path-relative navigation targets, preserving fragments. */
Bt=function(t){try{const e=new URL(String(t),document.baseURI);return e.origin===window.location.origin?`${e.pathname}${e.search}${e.hash}`:e.href}catch(e){return String(t)}},Vt=function(t){var e,i,s;const n=this.showResultDate?null==(e=t.meta)?void 0:e[this.resultDateMetaKey]:"",a=this.showResultTags&&!t.isAnchor,l=a?null==(i=t.meta)?void 0:i[this.resultTagsMetaKey]:"",r=String(l||"").split(",").map(t=>t.trim()).filter(Boolean);a&&(null==(s=t.meta)?void 0:s.section)&&r.unshift(t.meta.section);const h=Array.from(new Set(r));if(!n&&!h.length)return"";const o=n&&"relative"===this.resultDateFormat?Ae(this,V,Ut).call(this,n):String(n);return`<div class="hawk-result-meta">${n?`<time class="hawk-result-date" datetime="${Ae(this,V,Z).call(this,String(n))}">${Ae(this,V,Z).call(this,o)}</time>`:""}<div class="hawk-result-tags">${h.map((t,e)=>`<span class="hawk-result-tag"${this.tagAccentColors.length?` style="--hawk-tag-accent:${this.tagAccentColors[e%this.tagAccentColors.length]}"`:""}>${Ae(this,V,Z).call(this,t)}</span>`).join("")}</div></div>`},zt=function(t,e){xe(this,o,t),Se(this,q).setAttribute("aria-activedescendant",`${this.id}-result-${t}`),Se(this,q).querySelectorAll(".hawk-result-item").forEach(i=>{var s;const n=Number(i.dataset.index)===t;i.classList.toggle("is-selected",n),i.setAttribute("aria-selected",String(n)),n&&e&&(null==(s=i.scrollIntoView)||s.call(i,{block:"nearest"}))}),Ae(this,V,_t).call(this)},_t=function(){var t;if(!this.enableSecondColumn)return;const e=Se(this,c)[Se(this,o)];if(!e){const t=Ae(this,V,Mt).call(this);return void(t.url?Ae(this,V,Lt).call(this,t.url,t.title):(Ae(this,V,Jt).call(this),xe(this,L,null),Se(this,N).innerHTML=`<div class="hawk-preview-empty">${this.strings.previewEmpty}</div>`))}const i=e.url;if(i===Se(this,L))return;Ae(this,V,Jt).call(this),xe(this,L,i),Se(this,N).innerHTML=`\n      <div class="hawk-preview-header">\n        ${e.isAnchor?`<span class="hawk-anchor-badge">${this.strings.sectionBadge}</span>`:""}\n        ${this.showResultTags&&(null==(t=e.meta)?void 0:t.section)?`<span class="hawk-meta-badge">${e.meta.section}</span>`:""}\n      </div>\n      <h3 class="hawk-preview-title"></h3>\n      <div class="hawk-preview-content"><div class="hawk-preview-loading">${this.strings.previewLoading}</div></div>\n    `;const n=Se(this,N).querySelector(".hawk-preview-title"),a=Se(this,N).querySelector(".hawk-preview-content");xe(this,C,Se(this,s).typeTitle(n,e.title,{isAnchor:e.isAnchor})),Ae(this,V,Qt).call(this,e,i,a)},
/** Stops both independently controlled preview animation surfaces. */
Jt=function(){Se(this,s).stop(Se(this,C)),Se(this,s).stop(Se(this,M)),xe(this,C,null),xe(this,M,null)},Qt=function(t,e,i){return Me(this,null,function*(){let n=t.excerpt||"",a=null;if("function"==typeof fetch&&"undefined"!=typeof DOMParser)try{const[e,i]=t.url.split("#"),s=yield Ae(this,V,Yt).call(this,e);t.isAnchor&&i?n=Ae(this,V,Zt).call(this,s,i):this.previewSections?(a=Ae(this,V,Gt).call(this,s),a.length||(n=s.innerHTML)):n=s.innerHTML}catch(e){n=t.excerpt||""}Se(this,L)===e&&(a&&a.length?Ae(this,V,Xt).call(this,a,t,i):xe(this,M,Se(this,s).typeContent(i,n)))})},
/**
   * Breaks a page's content root into `{title, slug, excerpt}` rows, one per heading matching
   * `previewSectionSelector` — the heading's own text, its id, and a short plain-text excerpt of
   * the content between it and the next heading of *any* level (so a subsection's text doesn't
   * leak into its parent's excerpt). Pure DOM traversal over content hawk already fetched and
   * parsed for the full-content view — no extra network request, and cheap even for a long page
   * (a few dozen headings at most in practice).
   * @param {Element} root
   * @returns {{title: string, slug: string, excerpt: string}[]}
   */
Gt=function(t){return Array.from(t.querySelectorAll(this.previewSectionSelector)).filter(t=>t.id).map(t=>{const e=[];let i=t.nextElementSibling;for(;i&&!/^H[1-6]$/.test(i.tagName);){const t=i.textContent.trim();t&&e.push(t),i=i.nextElementSibling}let s=e.join(" ").replace(/\s+/g," ").trim();return s.length>this.previewSectionExcerptLength&&(s=`${s.slice(0,this.previewSectionExcerptLength).trimEnd()}…`),{title:t.textContent.trim(),slug:t.id,excerpt:s}})},
/**
   * Renders `previewSections`' rows — each a real link to that heading on the actual page (same
   * click-to-navigate semantics as a normal result), reporting through `onSelect` like any other
   * selection.
   */
Xt=function(t,e,i){const n=e.url.split("#")[0],a=t.map(t=>`\n        <a class="hawk-preview-section-row" href="${n}#${t.slug}">\n          <span class="hawk-preview-section-title">${t.title}</span>\n          ${t.excerpt?`<span class="hawk-preview-section-excerpt">${t.excerpt}</span>`:""}\n        </a>`).join("");i.addEventListener("click",i=>{var s;const a=i.target.closest(".hawk-preview-section-row");if(!a)return;const l=a.getAttribute("href"),r=t.find(t=>`${n}#${t.slug}`===l);if(!r)return;const h={title:r.title,url:l,excerpt:r.excerpt,isAnchor:!0,meta:e.meta||{}};Ae(this,V,gt).call(this,h),null==(s=this.onSelect)||s.call(this,h)}),xe(this,M,Se(this,s).typeContent(i,a))},
/**
   * Fetches and parses a result page, returning (and caching, by promise, so concurrent
   * requests for the same page dedupe) the element matched by `contentSelector`.
   * @param {string} pagePath URL without the `#anchor` suffix.
   * @returns {Promise<Element>}
   */
Yt=function(t){if(Se(this,P).has(t))return Se(this,P).get(t);const e=fetch(t).then(t=>t.text()).then(t=>{const e=(new DOMParser).parseFromString(t,"text/html");return e.querySelector(this.contentSelector)||e.body}).catch(e=>{throw Se(this,P).delete(t),e});return Se(this,P).set(t,e),e},
/**
   * Extracts one heading's subsection (the heading itself plus every following sibling up to
   * the next heading of the same or higher level) from a fetched page's content root.
   * @param {Element} root
   * @param {string} slug Anchor id, without the leading `#`.
   * @returns {string} HTML, or the whole root's HTML if the heading isn't found.
   */
Zt=function(t,e){const i=t.querySelector(`[id="${String(e).replace(/"/g,'\\"')}"]`);if(!i)return t.innerHTML;const s=Number(i.tagName[1])||6,n=[i.outerHTML];let a=i.nextElementSibling;for(;a&&!(/^H[1-6]$/.test(a.tagName)&&Number(a.tagName[1])<=s);)n.push(a.outerHTML),a=a.nextElementSibling;return n.join("")},
/**
   * ArrowUp/ArrowDown (wraparound selection) + Enter (select and navigate). Shared between the
   * search input and the results pane — both are valid places for the current selection to
   * change from, and neither branch reads `event.target`.
   */
te=function(t){var e;if("ArrowDown"===t.key)t.preventDefault(),Se(this,c).length&&Ae(this,V,zt).call(this,(Se(this,o)+1)%Se(this,c).length,!0);else if("ArrowUp"===t.key)t.preventDefault(),Se(this,c).length&&Ae(this,V,zt).call(this,(Se(this,o)-1+Se(this,c).length)%Se(this,c).length,!0);else if("Enter"===t.key){const t=Se(this,c)[Se(this,o)];t&&(Ae(this,V,gt).call(this,t),null==(e=this.onSelect)||e.call(this,t),window.location.href=t.url)}},
/**
   * Handles a keydown that landed on the results pane itself (reached via Tab, not the input):
   * a printable character refocuses the input and forwards the keystroke, so a user who tabbed
   * away can resume typing without an extra click; everything else falls through to the shared
   * selection/navigation handling.
   */
ee=function(t){if(1===t.key.length&&!t.metaKey&&!t.ctrlKey&&!t.altKey)return t.preventDefault(),Se(this,R).focus(),Se(this,R).value+=t.key,void Se(this,R).dispatchEvent(new Event("input"));Ae(this,V,te).call(this,t)},
/**
   * ArrowUp/ArrowDown/PageUp/PageDown/Home/End scroll the preview pane when it has focus,
   * instead of changing the result selection. Implemented as explicit `scrollTop` math rather
   * than relying on native focused-scroll-container behavior, which isn't consistent across
   * browsers and doesn't exist in jsdom at all.
   */
ie=function(t){"ArrowDown"===t.key?(t.preventDefault(),Se(this,N).scrollTop+=48):"ArrowUp"===t.key?(t.preventDefault(),Se(this,N).scrollTop-=48):"PageDown"===t.key?(t.preventDefault(),Se(this,N).scrollTop+=Se(this,N).clientHeight):"PageUp"===t.key?(t.preventDefault(),Se(this,N).scrollTop-=Se(this,N).clientHeight):"Home"===t.key?(t.preventDefault(),Se(this,N).scrollTop=0):"End"===t.key&&(t.preventDefault(),Se(this,N).scrollTop=Se(this,N).scrollHeight)},se=function(t){Se(this,m)&&"Tab"===t.key&&Ae(this,V,le).call(this,t);const e=t.target,i=e&&["INPUT","TEXTAREA","SELECT"].includes(e.tagName);this.hotkeys.open&&(t.metaKey||t.ctrlKey)&&"k"===t.key.toLowerCase()?(t.preventDefault(),Se(this,m)?this.close():this.open()):this.hotkeys.slash&&"/"===t.key&&!i?(t.preventDefault(),this.open()):this.hotkeys.escape&&"Escape"===t.key&&Se(this,m)&&this.close()},
/**
   * True when the preview pane is actually reachable given the current layout — mirrors the CSS
   * conditions in hawk.css's [data-hawk-compact]/[data-hawk-density='compact']/
   * [data-hawk-columns='1'] rules (hidden in single-column layouts unless focus has already
   * revealed it). Checked in JS, not via layout/computed-style, so the focus trap stays correct
   * without depending on real rendering (and is testable under jsdom, which never renders).
   */
ne=function(){if(!this.enableSecondColumn)return!1;return!("true"===Se(this,E).dataset.hawkCompact||"compact"===this.params.density||1===this.params.columns)||"true"===Se(this,E).dataset.hawkShowPreview},
/** The modal's Tab stops, in DOM/tab order, given the current layout and config. */
ae=function(){var t;return[Se(this,R),...Se(this,E).querySelectorAll(".hawk-density-disclosure > summary, :not(.hawk-density-disclosure) > .hawk-density-toggle > button, .hawk-density-disclosure[open] button"),Se(this,E).querySelector(".hawk-modal-esc"),Se(this,I).querySelector('.hawk-filter-pill[tabindex="0"]'),Se(this,q),...Ae(this,V,ne).call(this)?[Se(this,N)]:[],...Array.from((null==(t=Se(this,O))?void 0:t.querySelectorAll(".hawk-discovery-link"))||[])].filter(Boolean)},
/**
   * Keeps Tab/Shift+Tab cycling within the modal instead of escaping to the page behind the
   * backdrop — required modal-dialog behavior (WAI-ARIA APG), not previously implemented.
   */
le=function(t){const e=Ae(this,V,ae).call(this);if(!e.length)return;const i=e[0],s=e[e.length-1];t.shiftKey&&document.activeElement===i?(t.preventDefault(),s.focus()):t.shiftKey||document.activeElement!==s||(t.preventDefault(),i.focus())},
/**
   * True unless `config.revealAnimation` is `false` or the visitor has `prefers-reduced-motion:
   * reduce` set — the single check `open()`/`close()` gate their reveal-animation branch on.
   */
re=function(){return Boolean(this.revealAnimation)&&!("undefined"!=typeof window&&"function"==typeof window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)},
/**
   * Brightens a pane's scrollbar thumb (`[data-hawk-scrolling='true']`, see hawk.css) for as long
   * as it's actively scrolling, fading back to idle opacity ~500ms after the last scroll event —
   * not just on `:hover`, so keyboard-driven scrolling (the preview pane's arrow-key handler sets
   * `scrollTop` directly, which fires a native `scroll` event) lights it up too, not only a mouse
   * sitting over the pane.
   */
he=function(t){t.addEventListener("scroll",()=>{t.dataset.hawkScrolling="true",clearTimeout(Se(this,F).get(t)),Se(this,F).set(t,setTimeout(()=>{t.dataset.hawkScrolling="false"},500))},{passive:!0})},
/**
   * Starts/stops the rotating-placeholder animation and toggles the ghost overlay's visibility.
   * Runs only while the modal is open and the input is empty — never in the background while
   * closed, and stops the instant there's real input value (deliberately not gated on focus:
   * `open()` auto-focuses the input a beat later, so gating on focus would hide the rotation
   * before it's ever seen).
   */
oe=function(){if(!Se(this,H))return;const t=Se(this,m)&&!Se(this,R).value;Se(this,D).dataset.hawkInputActive=String(!t),t&&!Se(this,W)?xe(this,W,Se(this,s).rotatePlaceholder(Se(this,H),this.rotatingPlaceholders)):!t&&Se(this,W)&&(Se(this,s).stop(Se(this,W)),xe(this,W,null))},ke(Je,"themes",We),ke(Je,"animations",qe),
// Shared across every instance/call — constructing Intl.RelativeTimeFormat isn't free, and its
// output depends only on the host's locale, never on instance config.
// numeric: 'always' (not 'auto') so every value reads as "X ago"/"in X" consistently — 'auto'
// would substitute "yesterday"/"last month" at exact unit boundaries, which doesn't match what
// was actually requested ("7 days ago", "1 month ago", not "last week"/"last month").
$e(Je,e,new Intl.RelativeTimeFormat(void 0,{numeric:"always"}));let Qe=Je;"undefined"!=typeof window&&(window.Hawk=Qe),t.HawkSearch=Qe,t.default=Qe,Object.defineProperties(t,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}})});
//# sourceMappingURL=hawk.cjs.map
