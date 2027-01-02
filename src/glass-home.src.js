/* Glass Home: eigene Lovelace-Karte. Konfiguration steht komplett im Dashboard-YAML. */
const VERSION = "1.5.0";
const BG = "data:image/jpeg;base64,__BG__";
const CSS = `
:host{display:block;--fg:#fff;--sub:rgba(255,255,255,.82);--glass:rgba(24,20,54,.54);--in:rgba(255,255,255,.17);--warm:#FFD9A0}
*{box-sizing:border-box}
[hidden]{display:none!important}
.root{position:relative;isolation:isolate;overflow:hidden;height:calc(100vh - var(--header-height,56px));height:calc(100dvh - var(--header-height,56px) - var(--safe-area-inset-top,0px));color:var(--fg);
 font-family:-apple-system,BlinkMacSystemFont,Inter,"Segoe UI",Roboto,system-ui,sans-serif;font-variant-numeric:tabular-nums;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}
.bg{position:absolute;inset:0;z-index:-2;background-size:cover;background-position:center}
.shade{position:absolute;inset:0;z-index:-1;background:#080620;opacity:0;transition:opacity 2s}
.root.night .shade{opacity:.28}
button{font:inherit;color:inherit;border:0;margin:0;padding:0;background:none;cursor:pointer;text-align:left}
button:focus-visible,.stack:focus-visible{outline:3px solid #fff;outline-offset:2px}
.g{border-radius:28px;background:var(--glass);-webkit-backdrop-filter:blur(22px) saturate(170%);backdrop-filter:blur(22px) saturate(170%);
 box-shadow:inset 0 1.5px 1px rgba(255,255,255,.55),inset 0 -1px 1px rgba(255,255,255,.18),inset 0 0 0 1px rgba(255,255,255,.14),inset 0 18px 28px -18px rgba(255,255,255,.28),0 14px 34px rgba(10,8,40,.28)}
.lite .g{-webkit-backdrop-filter:none;backdrop-filter:none;background:rgba(30,26,62,.86)}
.b{background:var(--in);box-shadow:inset 0 1px 1px rgba(255,255,255,.45),inset 0 0 0 1px rgba(255,255,255,.12);display:grid;place-items:center;transition:transform .15s,background .2s}
.b:active,.room:active{transform:scale(.97)}
.b.hot{background:rgba(255,255,255,.9);color:#15131F}
.h{font-size:17px;font-weight:600;line-height:22px}
.s{font-size:15px;line-height:20px;color:var(--sub);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
ha-icon{--mdc-icon-size:24px;display:block;width:24px;height:24px;line-height:0}
.pad{padding:22px;display:flex;flex-direction:column;gap:16px}
/* Tablet */
.tab{height:100%;padding:24px;display:grid;grid-template-columns:minmax(260px,296fr) minmax(0,600fr) minmax(260px,296fr);gap:20px}
.col{display:flex;flex-direction:column;gap:16px;min-height:0;min-width:0}
.clock .t{font-size:clamp(68px,7.4vw,104px);line-height:1;font-weight:300;letter-spacing:-.05em}
.clock .d{margin-top:8px;font-size:19px;font-weight:500}
.clock .w{margin-top:3px;font-size:17px;color:var(--sub)}
.clock{padding:2px 4px 6px;text-shadow:0 1px 12px rgba(10,8,40,.4)}
.rooms{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;min-height:0}
.tab .rooms{grid-auto-rows:minmax(0,1fr)}
.room{position:relative;color:var(--fg);transition:background .3s,color .3s,transform .15s}
.room .open{position:absolute;inset:0;border-radius:28px;padding:20px;display:flex;flex-direction:column;justify-content:flex-end;width:100%}
.room .n{font-size:20px;line-height:25px;font-weight:600}
.room .st{font-size:16px;line-height:21px;color:var(--sub)}
.room .tg{position:absolute;left:18px;top:18px;width:48px;height:48px;border-radius:24px}
.room .tp{position:absolute;right:20px;top:22px;font-size:30px;line-height:40px;font-weight:300;letter-spacing:-.03em;pointer-events:none}
.room.on{background:rgba(255,255,255,.88);color:#15131F}
.room.on .st{color:#3F404A}
.room.on .tg{background:#FFC45C;color:#15131F}
.row{display:flex;align-items:center;gap:14px}
.grow{flex:1;min-width:0}
.rnd{width:52px;height:52px;border-radius:26px;flex:none;font-size:28px;font-weight:300;line-height:1;text-align:center}
.big{font-size:44px;line-height:52px;font-weight:300;letter-spacing:-.03em}
.heat{display:flex;align-items:center;justify-content:space-between}
.heat .big{color:var(--warm)}
.bar{height:8px;border-radius:4px;background:rgba(255,255,255,.24);overflow:hidden}
.bar i{display:block;height:100%;width:100%;background:#fff;transform-origin:left;transition:transform .3s}
.three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.three .b{height:52px;border-radius:18px}
.scenes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:minmax(44px,1fr);gap:10px;flex:1;min-height:0}
.scenes .b{border-radius:18px;padding:6px 14px;font-size:16px;font-weight:500;place-items:center start;line-height:20px}
/* Smart Stack */
.stack{position:relative;flex:1;min-height:220px;overflow:hidden}
.stack{touch-action:pan-y;cursor:grab}
.track{display:flex;height:100%;touch-action:pan-y;transition:transform .42s cubic-bezier(.2,.8,.2,1);will-change:transform}
.track.drag{transition:none}
.pg{flex:0 0 100%;padding:20px 22px 30px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;min-width:0;overflow:hidden}
.dots{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:center;pointer-events:none}
.dots button{height:31px;padding:0 4px;display:grid;place-items:center;pointer-events:auto}
.dots i{width:7px;height:7px;border-radius:4px;background:#fff;opacity:.38;transition:opacity .3s,width .3s}
.dots i.a{opacity:1;width:18px}
.pg .big{font-size:50px;line-height:54px}
.spark{display:block;width:100%;flex:1;min-height:30px;max-height:90px}
.two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.two b{display:block;font-size:22px;line-height:27px;font-weight:500}
.days{display:flex;flex-direction:column;gap:7px}
.day{display:grid;grid-template-columns:44px 26px 1fr auto;gap:8px;align-items:center;font-size:16px;line-height:24px}
.day .lo{color:var(--sub);text-align:right}
.evs{display:flex;flex-direction:column;gap:12px;flex:1;justify-content:flex-start;overflow:hidden}
.ev{display:grid;grid-template-columns:4px minmax(0,1fr);gap:12px;flex:none}
.ev i{border-radius:2px;background:var(--warm)}
.ev b{display:block;font-size:16px;line-height:21px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pg.tap,.g.tap{cursor:pointer}
.more{display:flex;align-items:center;gap:2px;font-size:15px;line-height:20px;color:var(--sub);padding:8px 0 8px 14px;margin:-8px -5px -8px 0}
.more ha-icon{--mdc-icon-size:18px;width:18px;height:18px}
.seg.box{padding:4px;border-radius:24px}
.seg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;padding:4px;border-radius:22px}
.seg button{height:40px;border-radius:18px;text-align:center;font-size:15px;font-weight:500}
.seg button[aria-pressed=true]{background:rgba(255,255,255,.9);color:#15131F}
.now{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.now>div{border-radius:20px;padding:12px;background:var(--in);box-shadow:inset 0 1px 1px rgba(255,255,255,.4),inset 0 0 0 1px rgba(255,255,255,.1);min-width:0}
.now b{display:block;font-size:clamp(16px,4.6vw,20px);line-height:26px;font-weight:500;white-space:nowrap;letter-spacing:-.02em}
.now .s{font-size:14px}
.read{display:flex;justify-content:space-between;gap:12px;font-size:16px;line-height:22px}
.plot{position:relative;height:170px;margin:14px 0 0 58px;touch-action:pan-y;cursor:crosshair}
.plot svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.plot .y{position:absolute;left:-58px;font-size:13px;line-height:16px;color:var(--sub);pointer-events:none;transform:translateY(-8px);white-space:nowrap}
.plot .cur{position:absolute;top:0;bottom:0;width:2px;margin-left:-1px;border-radius:1px;background:#fff;pointer-events:none}
.xl{display:flex;justify-content:space-between;margin:8px 0 0 58px;font-size:13px;line-height:16px;color:var(--sub)}
.xl.bars{display:grid}.xl.bars span{text-align:center}
.note{font-size:14px;line-height:19px;color:var(--sub);margin-top:10px}
.lines{display:flex;flex-direction:column;gap:4px;font-size:17px;line-height:30px;padding:0 4px}
.vopen{min-width:0;border-radius:18px}
.three .vact{height:76px;border-radius:22px;grid-auto-flow:row;gap:4px;align-content:center;justify-items:center;text-align:center;font-size:15px;line-height:19px;font-weight:500}
.b:disabled{opacity:.42;cursor:default}
.vsec{display:flex;flex-direction:column;gap:10px}
.vauto{flex:none}.vauto em{font-style:normal}.vauto b{font-weight:500}
/* Wetter-Fenster */
.hero{text-align:center;display:flex;flex-direction:column;gap:2px;margin-top:-6px}
.hero .t{font-size:84px;line-height:88px;font-weight:200;letter-spacing:-.05em;padding-left:.18em}
.hero .c{font-size:20px;line-height:26px;font-weight:500}
.hero .hl{font-size:17px;line-height:24px;color:var(--sub)}
.sum{font-size:16px;line-height:22px;padding-bottom:12px;margin-bottom:12px;border-bottom:1px solid rgba(255,255,255,.18)}
.hrs{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;margin:0 -14px;padding:0 10px;overscroll-behavior-x:contain;cursor:grab}
.hrs::-webkit-scrollbar{display:none}
.hr{flex:0 0 56px;display:flex;flex-direction:column;align-items:center;gap:7px;font-size:15px;line-height:19px;white-space:nowrap}
.hr .m{height:16px;font-size:13px;line-height:16px;color:#A9D4FF;font-weight:500}
.hr .d{font-size:18px;line-height:22px;font-weight:500}
.hr.sun{flex-basis:78px}.hr.sun .d{font-size:14px;font-weight:400;color:var(--sub)}.hr.sun ha-icon{color:#FFC45C}
.hr ha-icon{--mdc-icon-size:26px;width:26px;height:26px}
.wx{height:120px}.wr{height:44px;margin-top:16px}
.cap{font-size:13px;line-height:16px;color:var(--sub);margin-top:14px}
.wd{display:grid;grid-template-columns:52px 26px 58px 34px minmax(30px,1fr) 34px;gap:8px;align-items:center;width:100%;height:46px;font-size:17px;padding:0 6px;border-radius:14px;margin:0 -6px;width:calc(100% + 12px)}
.wd+.wd{border-top:0;box-shadow:0 -1px 0 rgba(255,255,255,.14)}
.wd[aria-pressed=true]{background:rgba(255,255,255,.16)}
.wd:disabled{cursor:default}
.wd .mm{font-size:13px;color:#A9D4FF;font-weight:500;white-space:nowrap}
.wd .lo{color:var(--sub);text-align:right}.wd .hi{text-align:right}
.rg{position:relative;height:6px;border-radius:3px;background:rgba(255,255,255,.18)}
.rg i{position:absolute;top:0;bottom:0;border-radius:3px}
.rg b{position:absolute;top:-2px;width:10px;height:10px;margin-left:-5px;border-radius:5px;background:#fff;box-shadow:0 0 0 2px rgba(24,20,54,.8)}
.wt{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.wt .box{display:flex;flex-direction:column;gap:2px;min-height:112px}
.wt .v{font-size:28px;line-height:36px;font-weight:400;letter-spacing:-.02em;display:flex;align-items:center;gap:8px}
.wt .s{white-space:normal}
.att{font-size:12px;line-height:16px;color:var(--sub);text-align:center}
/* iPhone */
.pho{height:100%;position:relative;overflow:hidden}
.pager{display:flex;height:100%;transition:transform .42s cubic-bezier(.2,.8,.2,1);will-change:transform}
.pager>.page{flex:0 0 100%;min-width:0;touch-action:pan-y}
.pager.drag,.pager.drag~.nav .pill{transition:none}
.page{height:100%;overflow-y:auto;overscroll-behavior:contain;padding:24px 18px calc(112px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:14px;scrollbar-width:none}
.page::-webkit-scrollbar{display:none}
.page>*{flex:none}
.ttl{font-size:36px;line-height:42px;font-weight:600;letter-spacing:-.03em;margin:0;text-shadow:0 1px 12px rgba(10,8,40,.4)}
.pho .stack{height:256px;min-height:0;flex:none}
.pho .days .day:nth-child(n+4),.pho .evs .ev:nth-child(n+4){display:none}
.pho .pg .big{font-size:42px;line-height:46px}
.pho .rooms{gap:12px;grid-auto-rows:128px}
.pho .room,.pho .room .open{border-radius:26px}
.pho .room .open{padding:15px 16px}
.pho .room .n{font-size:17px;line-height:21px}.pho .room .st{font-size:14px;line-height:19px}
.pho .room .tg{left:14px;top:14px;width:44px;height:44px;border-radius:22px}
.pho .room .tp{right:16px;top:20px;font-size:22px;line-height:32px;font-weight:400}
.nav{position:absolute;left:18px;right:18px;bottom:calc(18px + env(safe-area-inset-bottom));height:64px;border-radius:32px;padding:6px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));font-size:14px;font-weight:500}
.nav button{position:relative;border-radius:26px;text-align:center;transition:color .25s}
.nav button[aria-current=page]{color:#15131F}
.nav .pill{position:absolute;left:6px;top:6px;bottom:6px;width:calc((100% - 12px)/4);border-radius:26px;background:rgba(255,255,255,.9);transition:transform .42s cubic-bezier(.2,.8,.2,1)}
/* Bildschirmschoner */
.saver{position:absolute;inset:0;z-index:20;background:#05040f;overflow:hidden;cursor:none;opacity:0;transition:opacity 1s;touch-action:none}
.saver.in{opacity:1}
.sbg{position:absolute;inset:-8%;background-size:cover;background-position:center;opacity:.34;animation:drift 140s ease-in-out infinite alternate}
@keyframes drift{from{transform:translate3d(-3%,-2%,0) scale(1.04)}to{transform:translate3d(3%,2%,0) scale(1.1)}}
.sw{position:absolute;width:max-content;max-width:min(780px,80%);display:flex;flex-direction:column;gap:clamp(22px,4vh,40px);transition:opacity .7s}
.sw.out{opacity:0}
.sh{display:flex;align-items:baseline;gap:14px;font-size:20px;line-height:26px;color:rgba(255,255,255,.66)}
.sh b{font-size:30px;line-height:36px;font-weight:400;letter-spacing:-.02em;color:rgba(255,255,255,.86)}
.sk{font-size:20px;line-height:26px;font-weight:600;color:var(--warm);margin-bottom:12px}
.sn{font-size:clamp(30px,4.6vw,54px);line-height:1.18;font-weight:400;letter-spacing:-.025em;color:rgba(255,255,255,.92);text-wrap:balance;display:-webkit-box;-webkit-line-clamp:5;-webkit-box-orient:vertical;overflow:hidden}
.sl{display:flex;flex-direction:column;gap:18px}
.sl div{display:grid;grid-template-columns:auto 1fr;gap:22px;align-items:baseline;font-size:clamp(22px,2.7vw,32px);line-height:1.25;color:rgba(255,255,255,.92)}
.sl div span:first-child{min-width:clamp(90px,21vw,225px);font-size:20px;color:rgba(255,255,255,.66)}
.sl span:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.st2{display:flex;flex-wrap:wrap;gap:20px 52px}.st2 b{display:block;font-size:clamp(40px,5.6vw,68px);line-height:1.1;font-weight:300;letter-spacing:-.04em}.st2 span{font-size:20px;color:rgba(255,255,255,.66)}
.sm{display:flex;flex-wrap:wrap;gap:12px}
.sm .p{display:flex;align-items:center;gap:14px;padding:10px 22px 10px 12px;border-radius:32px;background:rgba(255,255,255,.1);box-shadow:inset 0 1px 1px rgba(255,255,255,.28),inset 0 0 0 1px rgba(255,255,255,.1);font-size:19px;line-height:24px}
.sm small{display:block;font-size:16px;line-height:20px;color:rgba(255,255,255,.7)}
.ring{width:44px;height:44px;flex:none;border-radius:22px;display:grid;place-items:center;background:conic-gradient(#FFC45C var(--p),rgba(255,255,255,.16) 0)}
.ring ha-icon{--mdc-icon-size:20px;width:36px;height:36px;border-radius:18px;background:#1a1633;display:grid;place-items:center}
.saver.night .sbg{opacity:.08}.saver.night .sw{opacity:.42}.saver.night .sw.out{opacity:0}
.root.saving>.tab,.root.saving>.pho,.root.saving>.bg,.root.saving>.shade{visibility:hidden}
/* Raum-Fenster */
.veil{position:absolute;inset:0;z-index:5;background:rgba(8,6,32,.45);display:flex;align-items:center;justify-content:center;animation:fade .2s}
.sheet{width:min(480px,100%);max-height:calc(100% - 48px);overflow-y:auto;border-radius:36px;padding:24px 20px;display:flex;flex-direction:column;gap:18px;background:rgba(24,20,54,.72);animation:up .28s cubic-bezier(.2,.8,.2,1);scrollbar-width:none}
.sheet>*{flex:none}
.narrow .veil{align-items:flex-end}
.narrow .sheet{border-radius:36px 36px 0 0;max-height:calc(100% - 28px);padding-bottom:calc(24px + env(safe-area-inset-bottom))}
@keyframes fade{from{opacity:0}}@keyframes up{from{transform:translateY(40px);opacity:0}}
.sheet h2{margin:0;font-size:30px;line-height:36px;font-weight:600;letter-spacing:-.03em}
.x{width:44px;height:44px;border-radius:22px;flex:none}
.box{border-radius:26px;padding:14px;background:var(--in);box-shadow:inset 0 1px 1px rgba(255,255,255,.4),inset 0 0 0 1px rgba(255,255,255,.1)}
.lts{display:flex;flex-direction:column;gap:10px}
.lt{position:relative;height:56px;width:100%;border-radius:20px;overflow:hidden;background:var(--in);box-shadow:inset 0 1px 1px rgba(255,255,255,.4),inset 0 0 0 1px rgba(255,255,255,.1);touch-action:pan-y;display:block}
.lt i{position:absolute;inset:0;background:rgba(150,84,12,.72);transform-origin:left;transform:scaleX(0);transition:transform .2s}
.lt.drag i{transition:none}
.lt span{position:relative;display:flex;justify-content:space-between;gap:12px;padding:0 18px;font-size:16px;line-height:56px;pointer-events:none}
.lt[disabled]{opacity:.5}
.sheet .scenes{grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:56px;flex:none}
.sheet .scenes .b{place-items:center;text-align:center;padding:6px 4px;font-size:15px;min-width:0;overflow:hidden}
@media (max-width:1230px){.tab .heat .big{font-size:36px;line-height:52px}.tab .rnd{width:48px;height:48px;border-radius:24px}.tab .vopen{gap:10px}.tab .vopen .s{font-size:14px}}
@media (max-height:700px){.tab{padding:14px;gap:14px}.tab .col,.tab .rooms{gap:12px}.tab .pad{padding:14px 16px;gap:10px}.tab .clock .t{font-size:56px}.tab .clock .d{margin-top:4px;font-size:17px}.tab .clock .w{font-size:15px}
.tab .stack{min-height:0}.tab .pg{padding:12px 18px 24px;gap:6px}.tab .pg .big{font-size:36px;line-height:40px}.tab .days{gap:3px}.tab .days .day:nth-child(n+4){display:none}.tab .spark{min-height:16px}.tab .two b{font-size:18px;line-height:22px}
.tab .heat .big{font-size:34px;line-height:44px}.tab .rnd{width:44px;height:44px}.tab .three .b{height:44px}.tab .col .scenes{gap:8px;grid-auto-rows:minmax(34px,1fr)}.tab .col .scenes .b{font-size:14px;padding:2px 12px;border-radius:14px}
.tab .room .open{padding:14px 16px}.tab .room .tg{left:14px;top:14px;width:44px;height:44px}.tab .room .tp{top:16px;font-size:26px}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
@media (prefers-reduced-transparency:reduce){.g{-webkit-backdrop-filter:none;backdrop-filter:none;background:rgba(30,26,62,.92)}}
`;
const W = {"clear-night":["Klar","weather-night"],cloudy:["Bewölkt","weather-cloudy"],fog:["Nebel","weather-fog"],hail:["Hagel","weather-hail"],lightning:["Gewitter","weather-lightning"],"lightning-rainy":["Gewitter","weather-lightning-rainy"],partlycloudy:["Teils bewölkt","weather-partly-cloudy"],pouring:["Starkregen","weather-pouring"],rainy:["Regen","weather-rainy"],snowy:["Schnee","weather-snowy"],"snowy-rainy":["Schneeregen","weather-snowy-rainy"],sunny:["Sonnig","weather-sunny"],windy:["Windig","weather-windy"],"windy-variant":["Windig","weather-windy-variant"],exceptional:["Unwetter","alert-circle-outline"]};
const VAC = {docked:"Station",cleaning:"Saugt gerade",returning:"Fährt zurück",paused:"Pausiert",idle:"Bereit",error:"Braucht Hilfe",unavailable:"Nicht erreichbar"};
const bad = (v) => v === undefined || v === null || v === "unavailable" || v === "unknown" || v === "";
const fmt = (n, d = 0) => Number(n).toLocaleString("de-DE", {minimumFractionDigits: d, maximumFractionDigits: d});
const el = (tag, cls, kids) => { const e = document.createElement(tag); if (cls) e.className = cls; for (const k of [].concat(kids ?? [])) e.append(k); if (tag === "button") e.type = "button"; return e; };
const icon = (n) => { const i = document.createElement("ha-icon"); i.setAttribute("icon", "mdi:" + n); i.setAttribute("aria-hidden", "true"); return i; };
const btn = (cls, label, kid, fn) => { const b = el("button", cls, kid); if (label) b.setAttribute("aria-label", label); b.addEventListener("click", fn); return b; };
const put = (n, t) => { if (n.textContent !== t) n.textContent = t; };
const seticon = (i, n) => { if (i.getAttribute("icon") !== "mdi:" + n) i.setAttribute("icon", "mdi:" + n); };
const iso = (d) => d.toISOString();
const deg = (t) => t == null || isNaN(t) ? "–" : fmt(Math.round(t) + 0) + "°";
const hm = (d) => new Date(d).toLocaleTimeString("de-DE", {hour: "2-digit", minute: "2-digit"});
const tcol = (t) => { const c = [[-10, 120, 160, 255], [0, 142, 197, 255], [10, 150, 226, 190], [20, 255, 211, 110], [30, 255, 146, 86]]; const x = Math.max(-10, Math.min(30, t)), i = Math.min(3, Math.floor((x + 10) / 10)), a = c[i], b = c[i + 1], f = (x - a[0]) / 10; return `rgb(${[1, 2, 3].map((k) => Math.round(a[k] + (b[k] - a[k]) * f)).join(",")})`; };

class GlassHome extends HTMLElement {
  static getStubConfig() { return {rooms: []}; }
  constructor() { super(); this.attachShadow({mode: "open"}); this._up = []; this._timers = []; this._tmp = {}; }
  setConfig(c) {
    if (!c || !Array.isArray(c.rooms)) throw new Error("glass-home: 'rooms' fehlt in der Konfiguration");
    this._c = {stack_seconds: 12, stack: ["energy", "weather", "calendar", "appliances"], ...c};
    this._mode = null; this._ids = null;
    if (this.isConnected) this._layout();
  }
  getCardSize() { return 12; }
  getGridOptions() { return {columns: "full", rows: "auto"}; }
  set hass(h) {
    const o = this._h; this._h = h;
    if (!o) { this._layout(); this._data(); return; }
    if (o.connection !== h.connection) this._data();
    if (!this._ids) this._ids = this._collect();
    if (this._ids.some((i) => o.states[i] !== h.states[i])) this._update();
  }
  get hass() { return this._h; }
  connectedCallback() {
    if (!this.style.display) this.style.display = "block";
    this._ro = new ResizeObserver(() => this._layout()); this._ro.observe(this);
    this._timers = [setInterval(() => this._tick(), 5000), setInterval(() => this._rotate(), 1000), setInterval(() => this._data(true), 300000), setInterval(() => this._idle(), 2000)];
    this._active = Date.now(); this._touch = (e) => { if (this._sv) { e.preventDefault(); e.stopImmediatePropagation(); if (["pointerdown", "keydown"].includes(e.type)) this._wake(); return; } if (e.type !== "click") this._active = Date.now(); else if (Date.now() < (this._eat || 0)) { e.preventDefault(); e.stopImmediatePropagation(); } };
    for (const t of ["pointerdown", "keydown", "wheel", "click"]) window.addEventListener(t, this._touch, {capture: true, passive: false});
    this._esc = (e) => { if (e.key === "Escape") this._close(); }; window.addEventListener("keydown", this._esc);
    if (this._h) { this._layout(); this._data(); }
  }
  disconnectedCallback() {
    if (this._touch) for (const t of ["pointerdown", "keydown", "wheel", "click"]) window.removeEventListener(t, this._touch, {capture: true}); clearTimeout(this._svt); this._sv = null;
    this._ro?.disconnect(); this._timers.forEach(clearInterval); window.removeEventListener("keydown", this._esc);
    this._unsub?.then?.((u) => u && u()).catch(() => {}); this._unsub = null;
  }
  /* Helfer */
  _s(id) { return id ? this._h?.states[id] : undefined; }
  _v(id) { const v = this._s(id)?.state; return bad(v) ? undefined : v; }
  _n(id) { const v = parseFloat(this._v(id)); return Number.isFinite(v) ? v : undefined; }
  _call(d, s, data) { return this._h.callService(d, s, data).catch((e) => console.warn("glass-home", d, s, e)); }
  _collect() { const out = new Set(["sun.sun"]); const walk = (x) => { if (typeof x === "string") { if (/^[a-z_]+\.[a-z0-9_]+$/.test(x)) out.add(x); } else if (x && typeof x === "object") Object.values(x).forEach(walk); }; walk(this._c); if (this._c.vacuum) walk(this._vac()); return [...out]; }
  _lights(r) { return (r.lights || []).map((l) => typeof l === "string" ? {entity: l} : l); }
  _update() { for (const f of this._up) { try { f(); } catch (e) { console.warn("glass-home", e); } } }
  _tick() { this._clock?.(); }

  _layout() {
    if (!this._c || !this._h) return;
    const w = this.clientWidth || this.getBoundingClientRect().width; if (!w) return;
    const mode = w >= (this._c.tablet_width || 900) ? "tab" : "pho";
    if (mode === this._mode) return;
    this._mode = mode; this._up = []; this._clock = null; this._veil = null; this._stack = null; clearTimeout(this._svt); this._sv = null;
    const st = el("style"); st.textContent = CSS;
    const root = el("div", "root" + (mode === "pho" ? " narrow" : "") + (this._c.lite ? " lite" : ""));
    const bg = el("div", "bg"); bg.style.backgroundImage = `url("${String(this._c.background || BG).replace(/["\\\n]/g, "")}")`;
    root.append(bg, el("div", "shade"), mode === "tab" ? this._tablet() : this._phone());
    this._root = root; this.shadowRoot.replaceChildren(st, root);
    this._up.push(() => root.classList.toggle("night", this._s("sun.sun")?.state === "below_horizon"));
    this._update(); this._tick(); this._paint();
  }
  _tablet() {
    const c = this._c, focus = c.rooms.find((r) => r.id === c.focus_room) || c.rooms[0];
    const left = el("div", "col", [this._clockCard(), this._stackCard()]);
    if (c.vacuum) left.append(this._vacCard());
    const right = el("div", "col");
    if (focus?.climate) right.append(this._heatCard(focus));
    if (c.media) right.append(this._mediaCard(c.media));
    if (focus?.scenes) { const s = el("div", "g pad", [this._txt("h", "Szenen " + focus.name), this._scenes(focus)]); s.style.cssText = "flex:1;min-height:0"; right.append(s); }
    return el("div", "tab", [left, this._rooms(), right]);
  }
  _phone() {
    const c = this._c, wrap = el("div", "pho");
    const sub = el("div", "s"); sub.style.fontSize = "16px"; this._up.push(() => put(sub, this._wtext()));
    const head = el("div", "", [this._txt("ttl", c.title || "Zuhause", "h1"), sub]);
    const start = el("div", "page", [head, this._stackCard(), this._rooms()]);
    if (c.vacuum) start.append(this._vacCard());
    const klima = el("div", "page", [this._txt("ttl", "Klima", "h1"), ...c.rooms.filter((r) => r.climate).map((r) => this._heatCard(r)), this._temps()]);
    const energie = el("div", "page", [this._txt("ttl", "Energie", "h1"), this._energyFull()]);
    const medien = el("div", "page", [this._txt("ttl", "Medien", "h1"), ...(c.media ? [this._mediaCard(c.media)] : []), ...(c.media?.others || []).map((m) => this._mediaCard(m))]);
    const pages = [["Start", start], ["Klima", klima], ["Energie", energie], ["Medien", medien]];
    const nav = el("nav", "nav g"); nav.setAttribute("aria-label", "Bereiche");
    const pager = el("div", "pager", pages.map((p) => p[1])), pill = el("div", "pill"), N = pages.length; let cur = 0;
    const move = (f) => { pager.style.transform = `translate3d(${-100 * f}%,0,0)`; pill.style.transform = `translate3d(${100 * f}%,0,0)`; };
    const tabs = pages.map(([k], i) => btn("", null, k, () => go(i)));
    const mark = (n) => tabs.forEach((b, i) => i === n ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
    const go = (n) => { cur = Math.max(0, Math.min(N - 1, n)); move(cur); mark(cur); pages.forEach(([, p], i) => { p.inert = i !== cur; }); };
    nav.append(pill, ...tabs);
    /* Zwischen den Reitern wischen. Die wechselnde Kachel und der linke Rand (Seitenleiste) behalten ihre eigene Geste. */
    let g = null, block = 0;
    pager.addEventListener("pointerdown", (e) => { if (e.button || !e.isPrimary || e.target.closest(".stack") || e.clientX - wrap.getBoundingClientRect().left < 20) return; g = {id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, dx: 0, on: false}; });
    pager.addEventListener("pointermove", (e) => {
      if (!g || g.id !== e.pointerId) return; const dx = e.clientX - g.x, dy = e.clientY - g.y;
      if (!g.on) { if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) { g = null; return; } if (Math.abs(dx) < 10) return; g.on = true; pager.classList.add("drag"); try { pager.setPointerCapture(e.pointerId); } catch (_) {} }
      g.dx = dx; const w = wrap.clientWidth || 1, edge = (cur === 0 && dx > 0) || (cur === N - 1 && dx < 0), f = cur - (edge ? dx * .25 : dx) / w;
      move(f); mark(Math.max(0, Math.min(N - 1, Math.round(f))));
    });
    const end = (e) => { if (!g || g.id !== e.pointerId) return; const {on, dx, t} = g; g = null; if (!on) return; pager.classList.remove("drag"); block = Date.now() + 80; const v = Math.abs(dx) / Math.max(1, e.timeStamp - t), ok = e.type !== "pointercancel" && (Math.abs(dx) > wrap.clientWidth * .3 || (v > .35 && Math.abs(dx) > 30)); go(cur - (ok ? Math.sign(dx) : 0)); };
    pager.addEventListener("pointerup", end); pager.addEventListener("pointercancel", end);
    pager.addEventListener("click", (e) => { if (Date.now() < block) { e.stopPropagation(); e.preventDefault(); } }, true);
    pager.addEventListener("touchmove", (e) => { if (g?.on) { if (e.cancelable) e.preventDefault(); e.stopPropagation(); } }, {passive: false});
    wrap.append(pager, nav); go(0); return wrap;
  }
  _txt(cls, t, tag = "div") { const e = el(tag, cls); e.textContent = t; return e; }
  _wtext() { const w = this._s(this._c.weather); if (!w || bad(w.state)) return ""; const t = this._n(this._c.outdoor) ?? w.attributes.temperature; return `${t === undefined ? "" : fmt(t) + "° draußen, "}${(W[w.state]?.[0] || w.state).toLowerCase()}`; }

  _clockCard() {
    const t = el("div", "t"), d = el("div", "d"), w = el("div", "w");
    this._clock = () => { const n = new Date(); put(t, n.toLocaleTimeString("de-DE", {hour: "2-digit", minute: "2-digit"})); put(d, n.toLocaleDateString("de-DE", {weekday: "long", day: "numeric", month: "long"})); };
    this._up.push(() => put(w, this._wtext()));
    return el("div", "clock", [t, d, w]);
  }
  _rooms() {
    return el("div", "rooms", this._c.rooms.map((r) => {
      const n = this._txt("n", r.name), st = el("div", "st"), tp = el("div", "tp");
      const tg = btn("tg b", null, icon(r.icon || "home"), () => this._toggle(r));
      const card = el("div", "room g", [btn("open", r.name + " öffnen", [n, st], () => this._open(r)), tg, tp]);
      this._up.push(() => {
        const on = this._s(r.light)?.state === "on" || this._lights(r).some((l) => this._s(l.entity)?.state === "on"), k = this._lights(r).filter((l) => this._s(l.entity)?.state === "on").length;
        card.classList.toggle("on", on); tg.setAttribute("aria-pressed", on); tg.setAttribute("aria-label", `Licht ${r.name} ${on ? "ausschalten" : "einschalten"}`);
        const win = this._s(r.window)?.state === "on" ? ", Fenster offen" : "";
        put(st, (on ? (k === 1 ? "1 Lampe an" : (k || "") + " Lampen an") : "Licht aus") + win);
        const v = this._n(r.temperature); put(tp, v === undefined ? "" : fmt(v, 1) + "°");
      });
      return card;
    }));
  }
  _toggle(r) {
    const on = this._s(r.light)?.state === "on" || this._lights(r).some((l) => this._s(l.entity)?.state === "on");
    const ids = on ? [r.light, ...this._lights(r).filter((l) => this._s(l.entity)?.state === "on").map((l) => l.entity)] : [r.light || this._lights(r).map((l) => l.entity)].flat();
    this._call("light", on ? "turn_off" : "turn_on", {entity_id: [...new Set(ids.filter(Boolean))]});
  }
  _scenes(r) {
    const box = el("div", "scenes", (r.scenes || []).map((s) => btn("b", null, s.name, () => this._call("scene", "turn_on", {entity_id: s.entity}))));
    box.append(btn("b", null, "Alles aus", () => this._call("light", "turn_off", {entity_id: [r.light, ...this._lights(r).map((l) => l.entity)].filter(Boolean)})));
    return box;
  }
  _heat(r) {
    const big = el("div", "big"); big.setAttribute("aria-live", "polite");
    const step = (dir) => {
      const c = this._s(r.climate); if (!c || bad(c.state)) return; const a = c.attributes;
      const cur = this._tmp[r.climate]?.v ?? a.temperature ?? a.current_temperature ?? 20, sz = a.target_temp_step || 0.5;
      const v = Math.min(a.max_temp ?? 25, Math.max(a.min_temp ?? 5, Math.round((cur + dir * sz) / sz) * sz));
      clearTimeout(this._tmp[r.climate]?.t);
      const t = setTimeout(() => { this._call("climate", "set_temperature", {entity_id: r.climate, temperature: v}); this._tmp[r.climate].t = setTimeout(() => { delete this._tmp[r.climate]; this._update(); }, 6000); }, 900);
      this._tmp[r.climate] = {v, t}; this._update();
    };
    this._up.push(() => {
      const c = this._s(r.climate), p = this._tmp[r.climate];
      if (p && c?.attributes.temperature === p.v) { /* bestätigt */ }
      put(big, p ? fmt(p.v, 1) + "°" : !c || bad(c.state) ? "–" : c.state === "off" ? "Aus" : c.attributes.temperature == null ? "Auto" : fmt(c.attributes.temperature, 1) + "°");
    });
    return el("div", "heat", [btn("rnd b", "Kälter in " + r.name, "−", () => step(-1)), big, btn("rnd b", "Wärmer in " + r.name, "+", () => step(1))]);
  }
  _heatCard(r) {
    const s = el("div", "s");
    this._up.push(() => { const c = this._s(r.climate), a = c?.attributes || {}; put(s, !c || bad(c.state) ? "Nicht erreichbar" : `${fmt(a.current_temperature ?? 0, 1)}° gemessen${a.hvac_action === "heating" ? ", heizt" : ""}`); });
    return el("div", "g pad", [el("div", "", [this._txt("h", "Heizung " + r.name), s]), this._heat(r)]);
  }
  _temps() {
    const box = el("div", "g pad", this._txt("h", "Alle Räume")); const list = el("div", "days"); box.append(list);
    this._c.rooms.filter((r) => r.temperature).forEach((r) => { const v = el("span"); const line = el("div", "row", [this._txt("grow", r.name), v]); line.style.cssText = "font-size:17px;line-height:30px"; list.append(line);
      this._up.push(() => { const t = this._n(r.temperature), h = this._n(r.humidity); put(v, (t === undefined ? "–" : fmt(t, 1) + "°") + (h === undefined ? "" : `, ${fmt(h)} %`)); }); });
    return box;
  }
  _mediaCard(m) {
    const h = el("div", "h"), s = el("div", "s"), bar = el("i"), pi = icon("play");
    const pick = () => { const l = [m.player, ...(m.players || [])].filter(Boolean); return l.find((i) => this._s(i)?.state === "playing") || l.find((i) => ["paused", "buffering"].includes(this._s(i)?.state)) || l.find((i) => this._v(i) && this._v(i) !== "off") || l[0]; };
    const vol = () => m.volume || pick();
    const pb = btn("b hot", "Wiedergabe", pi, () => this._call("media_player", "media_play_pause", {entity_id: pick()}));
    this._up.push(() => {
      const p = this._s(pick()), a = p?.attributes || {}, on = p && !bad(p.state) && !["off", "idle", "standby"].includes(p.state);
      put(h, m.name || a.friendly_name || "Medien"); put(s, on ? a.media_title || ({playing: "Läuft", paused: "Pausiert", buffering: "Lädt"}[p.state] || "An") : "Aus");
      seticon(pi, p?.state === "playing" ? "pause" : "play"); pb.setAttribute("aria-label", p?.state === "playing" ? "Pause" : "Wiedergabe");
      const v = this._s(vol())?.attributes.volume_level; bar.style.transform = `scaleX(${Number.isFinite(v) ? v : 0})`;
    });
    const step = (d) => this._call("media_player", d > 0 ? "volume_up" : "volume_down", {entity_id: vol()});
    return el("div", "g pad", [el("div", "", [h, s]), el("div", "bar", bar), el("div", "three", [btn("b", "Leiser", icon("volume-minus"), () => step(-1)), pb, btn("b", "Lauter", icon("volume-plus"), () => step(1))])]);
  }
  _vacCard() {
    const c = this._c.vacuum, s = el("div", "s"), ic = icon("play");
    const b = btn("rnd b", "Saugen starten", ic, () => this._call("vacuum", this._s(c.entity)?.state === "cleaning" ? "return_to_base" : "start", {entity_id: c.entity}));
    this._up.push(() => { const v = this._s(c.entity)?.state, p = this._n(c.battery); put(s, (VAC[v] || v || "–") + (p === undefined ? "" : `, ${fmt(p)} %`)); seticon(ic, v === "cleaning" ? "home-import-outline" : "play"); b.setAttribute("aria-label", v === "cleaning" ? "Zur Station schicken" : "Saugen starten"); b.disabled = !v || bad(v); });
    const full = el("div", "s"); this._up.push(() => { const d = this._day(this._vac().full); full.hidden = !d; put(full, "Komplett: " + d); });
    const open = btn("grow row vopen", (c.name || "Roborock") + " öffnen", [icon("robot-vacuum"), el("div", "grow", [this._txt("h", c.name || "Roborock"), s, full])], () => this._openVac());
    const e = el("div", "g row", [open, b]); e.style.cssText = "padding:14px 14px 14px 18px;gap:8px"; return e;
  }
  /* Zugehörige Entitäten findet die Karte über den Namen des Saugers */
  _vac() {
    const c = this._c.vacuum || {}, n = (c.entity || "").split(".")[1], f = (k) => c[k] || `sensor.${n}_${k}`;
    return {start: f("last_clean_start"), dur: f("last_clean_duration"), area: f("last_clean_area"), nowArea: f("current_clean_area"), nowDur: f("current_clean_duration"), main: f("main_brush_remaining"), side: f("side_brush_remaining"), filter: f("filter_remaining"), sens: f("sensor_dirty_remaining"), full: c.last_full, auto: c.automation};
  }
  _day(id, time) {
    const v = this._v(id); if (!v) return ""; const d = new Date(/^\d{4}-\d\d-\d\d$/.test(v) ? v + "T00:00:00" : v); if (isNaN(d)) return "";
    const k = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(d).setHours(0, 0, 0, 0)) / 864e5), t = k === 0 ? "heute" : k === 1 ? "gestern" : d.toLocaleDateString("de-DE", {day: "numeric", month: "long"});
    return time ? `${t}, ${d.toLocaleTimeString("de-DE", {hour: "2-digit", minute: "2-digit"})} Uhr` : t;
  }
  _openVac() {
    const c = this._c.vacuum, m = this._vac(), id = {entity_id: c.entity}, st = () => this._s(c.entity)?.state;
    this._sheet(c.name || "Roborock", (sub) => {
      const busy = () => ["cleaning", "paused", "returning"].includes(st());
      const secs = (v) => v === undefined ? "–" : v < 60 ? "unter 1 min" : fmt(Math.round(v / 60)) + " min";
      this._up.push(() => { const v = st(), p = this._n(c.battery), a = this._n(m.nowArea); put(sub, [VAC[v] || v || "–", v === "cleaning" && a !== undefined ? fmt(a, 1) + " m²" : "", p === undefined ? "" : fmt(p) + " % Akku"].filter(Boolean).join(", ")); });
      const act = (ic, t, fn, on) => { const i = icon(ic), l = el("span"); put(l, t); const b = btn("b vact", null, [i, l], fn); this._up.push(() => { b.disabled = !this._v(c.entity) || !on(b, i, l); }); return b; };
      const top = el("div", "three vtop", [
        act("play", "Alles saugen", () => this._call("vacuum", "start", id), () => !busy()),
        act("pause", "Pause", () => this._call("vacuum", st() === "paused" ? "start" : "pause", id), (b, i, l) => { const p = st() === "paused"; seticon(i, p ? "play" : "pause"); put(l, p ? "Weiter" : "Pause"); return p || st() === "cleaning"; }),
        act("home-import-outline", "Zur Station", () => this._call("vacuum", "return_to_base", id), () => ["cleaning", "paused", "idle", "error"].includes(st()))]);
      const kids = [top];
      if (c.rooms?.length) { const g = el("div", "scenes", c.rooms.map((r) => { const b = btn("b", r.name + " saugen", r.name, () => this._call("xiaomi_miio", "vacuum_clean_segment", {...id, segments: [].concat(r.segment)})); this._up.push(() => { b.disabled = !this._v(c.entity) || busy(); }); return b; })); kids.push(el("div", "vsec", [this._txt("h", "Nur einen Raum"), g])); }
      if (m.auto) { const v = el("em"), b = el("button", "lt vauto", [el("i"), el("span", "", [this._txt("", "Automatisch, wenn alle weg sind", "b"), v])]); b.addEventListener("click", () => this._call("automation", this._s(m.auto)?.state === "on" ? "turn_off" : "turn_on", {entity_id: m.auto})); this._up.push(() => { const on = this._s(m.auto)?.state === "on"; b.disabled = !this._v(m.auto); put(v, b.disabled ? "Nicht erreichbar" : on ? "An" : "Aus"); b.firstChild.style.transform = `scaleX(${on ? 1 : 0})`; b.setAttribute("aria-pressed", on); }); kids.push(b); }
      const line = (n, f) => { const v = el("span"); this._up.push(() => put(v, f() || "–")); return el("div", "row", [this._txt("grow", n), v]); };
      kids.push(el("div", "lines", [this._txt("h", "Zuletzt"), ...(m.full ? [line("Ganze Wohnung", () => this._day(m.full))] : []), line("Letzte Fahrt", () => this._day(m.start, true)), line("Dauer", () => secs(this._n(m.dur))), line("Fläche", () => { const a = this._n(m.area); return a === undefined ? "" : fmt(a, 1) + " m²"; })]));
      const parts = [["Hauptbürste", m.main], ["Seitenbürste", m.side], ["Filter", m.filter], ["Sensoren reinigen", m.sens]].filter((x) => this._s(x[1]));
      if (parts.length) kids.push(el("div", "lines", [this._txt("h", "Wartung"), ...parts.map(([n, i]) => line(n, () => { const v = this._n(i); return v === undefined ? "" : v <= 0 ? "jetzt fällig" : `in ${fmt(Math.max(1, Math.round(v / 3600)))} Stunden`; }))]));
      return kids;
    });
  }
  /* Smart Stack */
  _grid() { const l = [].concat(this._c.energy?.grid || []).map((i) => this._n(i)).filter((x) => x !== undefined); return l.length ? l.reduce((a, b) => a + b, 0) : undefined; }
  _power(w) { return w === undefined ? "–" : Math.abs(w) >= 1000 ? fmt(Math.abs(w) / 1000, 2) + " kW" : fmt(Math.abs(w)) + " W"; }
  _energyBody() {
    const e = this._c.energy || {}, big = el("div", "big"), s = el("div", "s"), a = el("b"), b = el("b");
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); svg.setAttribute("class", "spark"); svg.setAttribute("viewBox", "0 0 300 80"); svg.setAttribute("preserveAspectRatio", "none"); svg.setAttribute("role", "img"); svg.setAttribute("aria-label", "Stromverbrauch der letzten 24 Stunden");
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path"); for (const [k, v] of Object.entries({fill: "none", stroke: "#BFDCFF", "stroke-width": "2.5", "stroke-linejoin": "round", "stroke-linecap": "round", "vector-effect": "non-scaling-stroke"})) p.setAttribute(k, v); svg.append(p);
    this._up.push(() => { const g = this._grid(); put(big, this._power(g)); put(s, g !== undefined && g < -5 ? "Einspeisung ins Netz" : "Bezug aus dem Netz"); put(a, this._power(this._n(e.solar))); const q = this._n(e.battery); put(b, q === undefined ? "–" : fmt(q) + " %"); if (this._path) p.setAttribute("d", this._path); });
    return [el("div", "", [big, s]), svg, el("div", "two", [el("div", "", [a, this._txt("s", "Solar")]), el("div", "", [b, this._txt("s", "Solarbank")])])];
  }
  _head(t, r) { const x = this._txt("s", r); const l = el("div", "row", [this._txt("h grow", t), x]); return l; }
  _energyFull() {
    const more = btn("more", "Energie-Details öffnen", ["Details", icon("chevron-right")], (e) => { e.stopPropagation(); this._openEnergy(); });
    const box = el("div", "g pad tap", [el("div", "row", [this._txt("h grow", "Strom"), more]), ...this._energyBody()]), sp = box.querySelector(".spark"); sp.style.cssText = "height:150px;max-height:none;flex:none"; box.addEventListener("click", () => this._openEnergy());
    for (const x of this._c.energy?.details || []) { const v = el("span"), line = el("div", "row", [this._txt("grow", x.name), v]); line.style.fontSize = "17px"; box.append(line); this._up.push(() => { const o = this._s(x.entity), n = this._n(x.entity); put(v, n === undefined ? "–" : `${fmt(n, n % 1 && Math.abs(n) < 1000 ? 1 : 0)} ${o.attributes.unit_of_measurement || ""}`); }); }
    return box;
  }
  _stackCard() {
    const track = el("div", "track"), dots = el("div", "dots"), box = el("div", "stack g", [track, dots]); box.setAttribute("role", "group"); box.setAttribute("aria-label", "Wechselnde Infos");
    const mk = {
      energy: () => {
        const more = btn("more", "Energie-Details öffnen", ["Details", icon("chevron-right")], (e) => { e.stopPropagation(); this._openEnergy(); });
        const n = el("div", "pg tap", [el("div", "row", [this._txt("h grow", "Energie"), more]), ...this._energyBody()]); n.addEventListener("click", () => { if (!this._stack?.moved) this._openEnergy(); }); return {n};
      },
      weather: () => {
        const big = el("div", "big"), s = el("div", "s"), ic = icon("weather-cloudy"), days = el("div", "days"); ic.style.cssText = "--mdc-icon-size:52px;width:52px;height:52px";
        this._up.push(() => {
          const w = this._s(this._c.weather); if (!w) return; put(big, fmt(this._n(this._c.outdoor) ?? w.attributes.temperature ?? 0) + "°"); put(s, W[w.state]?.[0] || w.state); seticon(ic, W[w.state]?.[1] || "weather-cloudy");
          const f = this._fc || []; if (days._k === f) return; days._k = f;
          days.replaceChildren(...f.slice(0, 5).map((x, i) => { const d = new Date(x.datetime), i2 = icon(W[x.condition]?.[1] || "weather-cloudy"); return el("div", "day", [this._txt("", i ? d.toLocaleDateString("de-DE", {weekday: "short"}) : "Heute"), i2, this._txt("lo", x.templow == null ? "" : deg(x.templow)), this._txt("", deg(x.temperature))]); }));
        });
        const top = el("div", "row", [el("div", "grow", [big, s]), ic]); const more = btn("more", "Wetter-Details öffnen", ["Details", icon("chevron-right")], (e) => { e.stopPropagation(); this._openWeather(); });
        const n = el("div", "pg tap", [el("div", "row", [this._txt("h grow", this._c.weather_name ? "Wetter " + this._c.weather_name : "Wetter"), more]), top, days]); n.addEventListener("click", () => { if (!this._stack?.moved) this._openWeather(); }); return {n};
      },
      calendar: () => {
        const list = el("div", "evs");
        this._up.push(() => {
          const e = this._ev; if (list._k === e && e !== undefined) return; list._k = e;
          const none = !this._cals().length;
          if (none || !e || !e.length) { const t = this._txt("s", none ? "Noch kein Kalender verbunden." : e ? "Keine Termine in den nächsten 14 Tagen." : "Termine werden geladen."); t.style.whiteSpace = "normal"; list.replaceChildren(t); return; }
          list.replaceChildren(...e.slice(0, 6).map((x) => el("div", "ev", [el("i"), el("div", "", [this._txt("", x.summary || "Termin", "b"), this._txt("s", this._when(x))])])));
        });
        return {n: el("div", "pg", [this._head("Termine", ""), list])};
      },
      appliances: () => {
        const list = el("div", "evs"), state = (a) => a.state ? String(this._v(a.state)).toLowerCase() : this._n(a.progress) === undefined ? "" : "run", act = () => (this._c.appliances || []).filter((a) => ["run", "delayedstart", "pause", "finished"].includes(state(a)));
        this._up.push(() => list.replaceChildren(...act().map((a) => { const p = this._n(a.progress), f = this._v(a.finish), st = state(a); const t = st === "finished" ? "Fertig" : st === "delayedstart" ? "Startet später" : st === "pause" ? "Pausiert" : [p === undefined ? "Läuft" : fmt(p) + " %", f && !isNaN(new Date(f)) ? "fertig um " + new Date(f).toLocaleTimeString("de-DE", {hour: "2-digit", minute: "2-digit"}) : ""].filter(Boolean).join(", "); return el("div", "ev", [el("i"), el("div", "", [this._txt("", a.name, "b"), this._txt("s", t)])]); })));
        return {n: el("div", "pg", [this._head("Haushalt", ""), list]), show: () => act().length > 0};
      }
    };
    const pg = this._c.stack.filter((k) => mk[k]).map((k) => mk[k]()); pg.forEach((p) => track.append(p.n));
    const S = this._stack = {track, dots, pg, i: 0, last: Date.now(), hold: 0, box};
    const count = () => pg.filter((p) => !p.n.hidden).length;
    const hold = () => { S.hold = Date.now() + 30000; };
    S.go = (i) => { S.i = Math.max(0, Math.min(count() - 1, i)); track.style.transform = `translate3d(${-100 * S.i}%,0,0)`; [...dots.children].forEach((d, j) => { d.firstChild.classList.toggle("a", j === S.i); d.setAttribute("aria-current", j === S.i); }); };
    this._up.push(() => {
      const cur = pg.filter((p) => !p.n.hidden)[S.i]; let ch = false;
      pg.forEach((p) => { const h = p.show ? !p.show() : false; if (p.n.hidden !== h) { p.n.hidden = h; ch = true; } });
      const n = count(); if (!ch && dots.children.length === n) return;
      dots.replaceChildren(...Array.from({length: n}, (_, i) => btn("", `Seite ${i + 1}`, el("i"), () => { hold(); S.go(i); })));
      S.go(Math.max(0, pg.filter((p) => !p.n.hidden).indexOf(cur)));
    });
    /* Wischen mit Finger, Stift und Maus */
    let g = null;
    box.addEventListener("pointerdown", (e) => { if (e.button || !e.isPrimary || e.target.closest("button")) return; hold(); S.moved = false; g = {id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, dx: 0, on: false}; });
    box.addEventListener("pointermove", (e) => {
      if (!g || g.id !== e.pointerId) return; const dx = e.clientX - g.x, dy = e.clientY - g.y;
      if (!g.on) { if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { g = null; return; } if (Math.abs(dx) < 6) return; g.on = true; S.moved = true; track.classList.add("drag"); try { box.setPointerCapture(e.pointerId); } catch (_) {} }
      const edge = (S.i === 0 && dx > 0) || (S.i === count() - 1 && dx < 0); g.dx = dx;
      track.style.transform = `translate3d(calc(${-100 * S.i}% + ${edge ? dx * .3 : dx}px),0,0)`;
    });
    const end = (e) => { if (!g || g.id !== e.pointerId) return; const {on, dx, t} = g; g = null; if (!on) return; track.classList.remove("drag"); hold(); const v = Math.abs(dx) / Math.max(1, e.timeStamp - t); S.go(S.i + (Math.abs(dx) > box.clientWidth * .25 || (v > .3 && Math.abs(dx) > 24) ? -Math.sign(dx) : 0)); };
    box.addEventListener("pointerup", end); box.addEventListener("pointercancel", end);
    /* iOS: waagerechtes Wischen nicht an die App weitergeben */
    box.addEventListener("touchmove", (e) => { if (g?.on && e.cancelable) e.preventDefault(); e.stopPropagation(); }, {passive: false});
    /* Trackpad: zwei Finger */
    let wx = 0, wt = 0; box.addEventListener("wheel", (e) => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); hold(); const n = e.timeStamp; if (n - wt < 600) return; wx += e.deltaX; if (Math.abs(wx) > 40) { S.go(S.i + Math.sign(wx)); wx = 0; wt = n; } }, {passive: false});
    box.tabIndex = 0; box.addEventListener("keydown", (e) => { const d = {ArrowRight: 1, ArrowLeft: -1}[e.key]; if (d) { e.preventDefault(); hold(); this._step(d); } });
    return box;
  }
  _step(d) {
    const S = this._stack; if (!S) return; const n = S.pg.filter((p) => !p.n.hidden).length; if (n < 2) return;
    S.last = Date.now(); S.go((S.i + d + n) % n);
  }
  _rotate() {
    const S = this._stack, now = Date.now(); if (!S || !this._c.stack_seconds || document.hidden || this._veil || this._sv || S.hold > now || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (now - Math.max(S.last, S.hold) >= this._c.stack_seconds * 1000) this._step(1);
  }
  /* Daten: Vorhersage, Verlauf, Kalender */
  _cals() { const c = this._c.calendars; return c?.length ? c : Object.keys(this._h?.states || {}).filter((i) => i.startsWith("calendar.")); }
  _when(x) {
    const a = x.start.dateTime || x.start.date || x.start, all = !!x.start.date || /^\d{4}-\d\d-\d\d$/.test(a), d = new Date(all ? a + "T00:00:00" : a), t0 = new Date(); t0.setHours(0, 0, 0, 0);
    const k = Math.round((new Date(d).setHours(0, 0, 0, 0) - t0) / 864e5), day = k <= 0 ? "Heute" : k === 1 ? "Morgen" : d.toLocaleDateString("de-DE", {weekday: "short", day: "numeric", month: "short"});
    return all ? day + ", ganztägig" : `${day}, ${d.toLocaleTimeString("de-DE", {hour: "2-digit", minute: "2-digit"})}`;
  }
  _data(poll) {
    const h = this._h, c = this._c; if (!h || !c || !this.isConnected) return;
    if (c.weather && !poll) {
      this._unsub?.then?.((u) => u && u()).catch(() => {});
      this._unsub = h.connection.subscribeMessage((m) => { this._fc = m.forecast || []; this._update(); }, {type: "weather/subscribe_forecast", forecast_type: "daily", entity_id: c.weather}).catch(() => null);
    }
    const ids = [].concat(c.energy?.grid || []);
    if (ids.length) h.callWS({type: "recorder/statistics_during_period", start_time: iso(new Date(Date.now() - 864e5)), statistic_ids: ids, period: "5minute", types: ["mean"]}).then((r) => {
      const m = new Map(); for (const i of ids) for (const x of r[i] || []) m.set(x.start, (m.get(x.start) || 0) + (x.mean || 0));
      let v = [...m.entries()].sort((a, b) => a[0] - b[0]); const q = Math.max(1, Math.ceil(v.length / 72)), g = []; for (let i = 0; i < v.length; i += q) { const s = v.slice(i, i + q); g.push([+new Date(s[0][0]), s.reduce((a, b) => a + b[1], 0) / s.length]); }
      if (g.length > 1) { const ys = g.map((p) => p[1]), lo = Math.min(0, ...ys), hi = Math.max(...ys, lo + 1), a = Date.now() - 864e5; this._path = g.map(([t, y], i) => `${i ? "L" : "M"}${Math.max(0, (t - a) / 864e5 * 300).toFixed(1)} ${(76 - (y - lo) / (hi - lo) * 72).toFixed(1)}`).join(" "); this._update(); }
    }).catch((e) => console.warn("glass-home Verlauf", e));
    const nw = c.screensaver?.news; if (nw && h.states[nw]) h.callWS({type: "todo/item/list", entity_id: nw}).then((r) => { const seen = new Set(); this._news = (r.items || []).filter((x) => x.status !== "completed" && x.summary).reverse().filter((x) => !seen.has(x.summary) && seen.add(x.summary)).map((x) => ({t: x.summary, s: this._src(x.description)})); }).catch((e) => console.warn("glass-home Nachrichten", e));
    const cal = this._cals();
    if (cal.length) { const a = new Date(), z = new Date(Date.now() + 14 * 864e5); Promise.all(cal.map((i) => h.callApi("GET", `calendars/${i}?start=${encodeURIComponent(iso(a))}&end=${encodeURIComponent(iso(z))}`).catch(() => []))).then((l) => { this._ev = l.flat().sort((x, y) => new Date(x.start.dateTime || x.start.date) - new Date(y.start.dateTime || y.start.date)); this._update(); }); }
  }
  _paint() { this._update(); }
  /* Raum-Fenster */
  _open(r) {
    this._sheet(r.name, (sub) => {
    this._up.push(() => { const h = this._n(r.humidity), t = this._n(r.temperature), w = this._v(r.window); put(sub, [t === undefined ? "" : fmt(t, 1) + "°", h === undefined ? "" : fmt(h) + " % Luftfeuchte", w ? (w === "on" ? "Fenster offen" : "Fenster zu") : ""].filter(Boolean).join(", ")); });
      const kids = []; if (r.climate) kids.push(el("div", "box", this._heat(r)));
      kids.push(this._scenes(r)); if (r.lights?.length) kids.push(el("div", "lts", this._lights(r).map((l) => this._light(l))));
      return kids;
    });
  }
  _sheet(title, build) {
    this._close(true); const mark = this._up.length, back = this.shadowRoot.activeElement;
    const sub = el("div", "s"), x = btn("x b", "Schließen", icon("close"), () => this._close());
    const sheet = el("div", "sheet g", [el("div", "row", [el("div", "grow", [this._txt("", title, "h2"), sub]), x]), ...build(sub)]); sheet.setAttribute("role", "dialog"); sheet.setAttribute("aria-modal", "true"); sheet.setAttribute("aria-label", title);
    const veil = el("div", "veil", sheet); veil.addEventListener("click", (e) => { if (e.target === veil) this._close(); });
    veil.addEventListener("keydown", (e) => { if (e.key !== "Tab") return; const f = [...sheet.querySelectorAll("button:not([disabled])")], a = this.shadowRoot.activeElement; if (e.shiftKey && a === f[0]) { e.preventDefault(); f.at(-1).focus(); } else if (!e.shiftKey && a === f.at(-1)) { e.preventDefault(); f[0].focus(); } });
    this._veil = {veil, mark, back}; this._root.append(veil); this._update(); x.focus({preventScroll: true});
  }
  _close(quiet) { const v = this._veil; if (!v) return; this._veil = null; v.veil.remove(); this._wxoff?.(); this._wxoff = null; this._up.length = v.mark; if (!quiet) v.back?.focus?.({preventScroll: true}); if (this._stack) this._stack.last = Date.now(); }
  /* Bildschirmschoner */
  _src(d) { const u = String(d || "").split("\n")[0], m = this._c.screensaver?.sources || {}; for (const k in m) if (u.includes(k)) return m[k]; try { return new URL(u).hostname.replace(/^(www|newsfeed|rss|feeds?)\./, ""); } catch (_) { return u; } }
  _idle() {
    const c = this._c?.screensaver; if (!c || !this._h || !this._root) return;
    const on = [].concat(c.wake || []).some((i) => this._s(i)?.state === "on");
    if (on) { this._active = Date.now(); if (this._sv) this._wake(); return; }
    if (this._sv || document.hidden) return;
    const u = [].concat(c.users || []).map((x) => String(x).toLowerCase()); if (u.length && !u.includes(String(this._h.user?.name || "").toLowerCase())) return;
    if (Date.now() - this._active >= (c.minutes ?? 3) * 60000) this._save();
  }
  _wake() { const s = this._sv; if (!s) return; this._sv = null; this._eat = Date.now() + 600; this._active = Date.now(); clearTimeout(this._svt); this._root.classList.remove("saving"); s.el.classList.remove("in"); setTimeout(() => s.el.remove(), 900); }
  _night() { const n = this._c.screensaver?.night; if (!Array.isArray(n) || n.length < 2) return false; const p = (x) => { const [a, b] = String(x).split(":").map(Number); return a * 60 + (b || 0); }, d = new Date(), m = d.getHours() * 60 + d.getMinutes(), a = p(n[0]), b = p(n[1]); return a <= b ? m >= a && m < b : m >= a || m < b; }
  _machines() {
    const out = []; for (const a of this._c.appliances || []) {
      const st = a.state ? String(this._v(a.state)).toLowerCase() : this._n(a.progress) === undefined ? "" : "run", p = this._n(a.progress), f = this._v(a.finish), left = f ? Math.round((new Date(f) - Date.now()) / 60000) : NaN;
      const ic = a.icon || (/sp[üu]l|dish/i.test(a.name) ? "dishwasher" : "washing-machine"), fin = (m) => m >= 60 ? `noch ${Math.floor(m / 60)} Std. ${m % 60 ? (m % 60) + " Min." : ""}`.trim() : `noch ${m} Min.`;
      if (st === "run") out.push({n: a.name, ic, p: p ?? 0, t: left > 0 ? `${fin(left)}, fertig um ${hm(f)}` : p === undefined ? "Läuft" : fmt(p) + " %"});
      else if (st === "finished") out.push({n: a.name, ic, p: 100, t: "Fertig"}); else if (st === "pause") out.push({n: a.name, ic, p: p ?? 0, t: "Pausiert"});
    }
    const v = this._c.vacuum; if (v && ["cleaning", "returning", "error"].includes(this._s(v.entity)?.state)) { const s = this._s(v.entity).state, q = this._n(this._vac().nowArea); out.push({n: v.name || "Roborock", ic: "robot-vacuum", p: 100, t: VAC[s] + (s === "cleaning" && q ? `, ${fmt(q)} m²` : "")}); }
    return out;
  }
  _slides() {
    const c = this._c.screensaver, w = this._s(this._c.weather), news = [], by = {}; for (const n of this._news || []) (by[n.s] ||= []).push(n);
    for (let i = 0; i < 6; i++) for (const k in by) if (by[k][i]) news.push(by[k][i]);
    const extra = [], sk = (t) => this._txt("sk", t);
    if (this._ev?.length) extra.push(() => [sk("Nächste Termine"), el("div", "sl", this._ev.filter((x) => new Date(x.end?.dateTime || x.end?.date || x.start.dateTime || x.start.date) > Date.now()).slice(0, 4).map((x) => el("div", "", [this._txt("", this._when(x), "span"), this._txt("", x.summary || "Termin", "span")])))]);
    for (const g of c.stats || []) { const l = (g.items || []).filter((x) => this._v(x.entity) !== undefined); if (l.length) extra.push(() => [sk(g.name), el("div", "st2", l.map((x) => { const v = this._n(x.entity), u = x.unit ?? this._s(x.entity)?.attributes.unit_of_measurement; return el("div", "", [this._txt("", (v === undefined ? this._v(x.entity) : fmt(v, v % 1 ? 2 : 0)) + (u ? " " + u : ""), "b"), this._txt("", x.name, "span")]); }))]); }
    if (w && !bad(w.state)) extra.push(() => { const k = (d) => new Date(d).toDateString(), t = (this._fc || []).find((x) => k(x.datetime) === k(Date.now())), m = (this._fc || []).find((x) => k(x.datetime) === k(Date.now() + 864e5)), row = (n, x) => el("div", "", [this._txt("", n, "span"), this._txt("", `${W[x.condition]?.[0] || x.condition}, ${deg(x.templow)} bis ${deg(x.temperature)}${x.precipitation > 0 ? `, ${fmt(x.precipitation, 1)} mm` : ""}`, "span")]); return [sk("Wetter"), el("div", "sl", [...(t ? [row("Heute", t)] : []), ...(m ? [row("Morgen", m)] : []), ...(!t && !m ? [el("div", "", [this._txt("", "Jetzt", "span"), this._txt("", this._wtext(), "span")])] : [])])]; });
    const out = [], ns = news.map((n) => () => [sk(n.s), this._txt("sn", n.t)]); let j = 0;
    ns.forEach((n, i) => { out.push(n); if (i % 2 === 1 && extra.length) out.push(extra[j++ % extra.length]); }); while (j < extra.length) out.push(extra[j++]);
    return out;
  }
  _save() {
    this._close(true); const bg = el("div", "sbg"), box = el("div", "sw"), e = el("div", "saver", [bg, box]); bg.style.backgroundImage = this._root.querySelector(".bg").style.backgroundImage; e.setAttribute("aria-hidden", "true");
    const S = this._sv = {el: e, i: 0}; this._root.append(e); void e.offsetWidth; e.classList.add("in"); setTimeout(() => { if (this._sv === S) this._root.classList.add("saving"); }, 1100);
    const secs = Math.max(5, this._c.screensaver.seconds || 12) * 1000;
    const draw = () => {
      if (this._sv !== S) return; const night = this._night(), sl = night ? [] : this._slides(), d = new Date(), m = this._machines(); e.classList.toggle("night", night);
      const head = el("div", "sh", [this._txt("", hm(d), "b"), this._txt("", d.toLocaleDateString("de-DE", {weekday: "long", day: "numeric", month: "long"}), "span"), this._txt("", night ? "" : this._wtext().split(",")[0].replace(" draußen", ""), "span")]);
      const kids = [head]; if (sl.length) kids.push(el("div", "", sl[S.i % sl.length]()));
      if (m.length) kids.push(el("div", "sm", m.map((x) => { const r = el("div", "ring", icon(x.ic)); r.style.setProperty("--p", Math.max(2, Math.min(100, x.p)) + "%"); return el("div", "p", [r, el("div", "", [x.n, this._txt("", x.t, "small")])]); })));
      box.style.left = box.style.top = "0px"; box.replaceChildren(...kids); S.i++;
      /* Bei jedem Wechsel an eine andere Stelle, damit sich nichts einbrennt */
      const P = [[.08, .2], [.85, .75], [.3, .9], [.95, .12], [.02, .6], [.6, .4], [.5, .05], [.15, .95]], [px, py] = P[S.i % P.length], fx = e.clientWidth - box.offsetWidth, fy = e.clientHeight - box.offsetHeight, g = Math.min(36, Math.max(0, fx / 3)), q = Math.min(36, Math.max(0, fy / 3));
      box.style.left = Math.round(g + Math.max(0, fx - 2 * g) * px + Math.random() * 6) + "px"; box.style.top = Math.round(q + Math.max(0, fy - 2 * q) * py + Math.random() * 6) + "px"; box.classList.remove("out");
      this._svt = setTimeout(() => { box.classList.add("out"); this._svt = setTimeout(draw, 750); }, night ? 60000 : secs);
    };
    draw();
  }
  /* Wetter-Fenster */
  _sun(kind) { const v = this._s("sun.sun")?.attributes[kind === "up" ? "next_rising" : "next_setting"]; const d = new Date(v); return v && !isNaN(d) ? d.getHours() * 60 + d.getMinutes() : null; }
  _wicon(c, t) { const m = t && new Date(t).getHours() * 60 + new Date(t).getMinutes(), u = this._sun("up"), d = this._sun("down"), night = t && u !== null && d !== null && (m < u || m >= d); return night && c === "partlycloudy" ? "weather-night-partly-cloudy" : night && c === "sunny" ? "weather-night" : W[c]?.[1] || "weather-cloudy"; }
  _openWeather() {
    const c = this._c; if (!this._s(c.weather)) return;
    this._sheet(c.weather_name || "Wetter", (sub) => {
      sub.hidden = true; let hrs = [], sel = null; const key = (t) => new Date(t).toDateString(), at = () => this._s(c.weather)?.attributes || {}, today = key(Date.now());
      const T = el("div", "t"), C = el("div", "c"), H = el("div", "hl"), hero = el("div", "hero", [T, C, H]);
      const sum = el("div", "sum"), strip = el("div", "hrs"), read = el("div", "read"), rl = el("span"), rv = el("b"), plot = el("div", "plot wx"), rain = el("div", "plot wr"), xl = el("div", "xl"), cap = el("div", "cap"); read.append(rl, rv); read.style.marginTop = "18px"; strip.tabIndex = 0; strip.setAttribute("aria-label", "Stündliche Vorhersage");
      let md = null; strip.addEventListener("pointerdown", (e) => { if (e.pointerType === "mouse") md = {x: e.clientX, l: strip.scrollLeft}; }); strip.addEventListener("pointermove", (e) => { if (md && e.buttons) strip.scrollLeft = md.l - (e.clientX - md.x); else md = null; });
      const list = el("div", "box"), tiles = el("div", "wt");
      const pick = () => { const now = Date.now(); if (sel && sel !== today) return hrs.filter((h) => key(h.datetime) === sel); return hrs.filter((h) => +new Date(h.datetime) > now - 36e5).slice(0, 24); };
      const when = (t, w) => { const d = new Date(t), k = key(t) === today ? "" : key(t) === key(Date.now() + 864e5) ? "morgen " : d.toLocaleDateString("de-DE", {weekday: "long"}) + " "; return `${k}${w} etwa ${d.getHours()} Uhr`; };
      const drawHours = () => {
        const h = pick(); strip.replaceChildren(); plot.replaceChildren(); rain.replaceChildren(); xl.replaceChildren(); cap.hidden = rain.hidden = true;
        if (!h.length) { put(sum, "Stündliche Werte werden geladen."); put(rl, ""); put(rv, ""); return; }
        const wet = (x) => (x.precipitation || 0) > 0, snow = (x) => /snow/.test(x.condition) ? "Schnee" : "Regen", is = !sel || sel === today, total = h.reduce((a, x) => a + (x.precipitation || 0), 0);
        if (is) { if (wet(h[0])) { const e = h.find((x) => !wet(x)); put(sum, e ? `${snow(h[0])} ${when(e.datetime, "bis")}.` : `${snow(h[0])} in den nächsten 24 Stunden.`); } else { const e = h.find(wet); put(sum, e ? `${snow(e)} ${when(e.datetime, "ab")}, insgesamt ${fmt(total, 1)} mm.` : "Kein Niederschlag in den nächsten 24 Stunden."); } }
        else { const full = h.length > 20, e = h.find(wet), n = new Date(h[0].datetime).toLocaleDateString("de-DE", {weekday: "long", day: "numeric", month: "long"}); put(sum, `${n}: ${e ? `${snow(e)} ab etwa ${new Date(e.datetime).getHours()} Uhr, ${fmt(total, 1)} mm` : "kein Niederschlag"}${full ? "" : ` (Vorhersage bis ${new Date(h.at(-1).datetime).getHours()} Uhr)`}.`); }
        const items = h.map((x) => ({t: +new Date(x.datetime), x})), a = items[0].t, z = items.at(-1).t;
        for (const k of ["up", "down"]) { const m = this._sun(k); if (m === null) continue; for (const o of [0, 1]) { const d = new Date(a); d.setHours(0, m, 0, 0); d.setDate(d.getDate() + o); if (+d > Math.max(a, is ? Date.now() : 0) && +d < z) items.push({t: +d, k}); } }
        items.sort((p, q) => p.t - q.t);
        strip.append(...items.map((i, n) => i.k ? el("div", "hr sun", [this._txt("", hm(i.t)), icon("weather-sunset-" + i.k), this._txt("m", ""), this._txt("d", i.k === "up" ? "Aufgang" : "Untergang")]) : el("div", "hr", [this._txt("", is && n === 0 ? "Jetzt" : new Date(i.t).getHours() + " Uhr"), icon(this._wicon(i.x.condition, i.t)), this._txt("m", wet(i.x) ? fmt(i.x.precipitation, 1) + " mm" : ""), this._txt("d", deg(i.x.temperature))]))); strip.scrollLeft = 0;
        this._wxChart(h, {plot, rain, xl, rl, rv, cap, total});
      };
      const drawDays = () => {
        const f = this._fc || []; if (!f.length) { list.replaceChildren(this._txt("s", "Vorhersage wird geladen.")); return; }
        const lo = Math.min(...f.map((x) => x.templow ?? x.temperature)), hi = Math.max(...f.map((x) => x.temperature)), p = (t) => Math.max(0, Math.min(100, (t - lo) / Math.max(1, hi - lo) * 100)), have = new Set(hrs.map((h) => key(h.datetime))), cur = this._n(c.outdoor) ?? at().temperature;
        list.replaceChildren(this._txt("cap", f.length + "-Tage-Vorhersage"), ...f.map((x, i) => {
          const k = key(x.datetime), l = x.templow ?? x.temperature, bar = el("i"), rg = el("div", "rg", bar); bar.style.cssText = `left:${p(l)}%;right:${100 - p(x.temperature)}%;min-width:6px;background:linear-gradient(90deg,${tcol(l)},${tcol(x.temperature)})`;
          if (k === today && cur != null) { const d = el("b"); d.style.left = p(cur) + "%"; rg.append(d); }
          const name = k === today ? "Heute" : new Date(x.datetime).toLocaleDateString("de-DE", {weekday: "short"});
          const b = btn("wd", null, [this._txt("", name, "span"), icon(this._wicon(x.condition)), this._txt("mm", x.precipitation > 0 ? fmt(x.precipitation, 1) + " mm" : ""), this._txt("lo", deg(l)), rg, this._txt("hi", deg(x.temperature))], () => { sel = k; drawHours(); drawDays(); sheetTop(); });
          b.disabled = !have.has(k); b.setAttribute("aria-pressed", (sel || today) === k); b.setAttribute("aria-label", `${name}, ${W[x.condition]?.[0] || x.condition}, ${deg(l)} bis ${deg(x.temperature)}`); return b;
        }));
        list.firstChild.style.margin = "0 0 6px";
      };
      const sheetTop = () => { const s = this._veil?.veil.firstChild; s?.scrollTo({top: 0, behavior: "smooth"}); };
      const tile = (n, v, s, extra) => el("div", "box", [this._txt("s", n), el("div", "v", [...(extra ? [extra] : []), v]), this._txt("s", s)]);
      const drawTiles = () => {
        const a = at(), t = this._n(c.outdoor) ?? a.temperature, w = a.wind_speed, u = a.wind_speed_unit || "km/h", out = [];
        if (t != null && w != null && u === "km/h") { const v = Math.pow(w, .16), f = t <= 10 && w > 4.8 ? 13.12 + .6215 * t - 11.37 * v + .3965 * t * v : t; out.push(tile("Gefühlt", deg(f), Math.round(f) < Math.round(t) ? "Durch den Wind kälter" : "Etwa wie gemessen")); }
        if (w != null) { const ar = icon("navigation"), b = a.wind_bearing; if (typeof b === "number") ar.style.transform = `rotate(${b + 180}deg)`; const dir = typeof b === "number" ? ["Nord", "Nordost", "Ost", "Südost", "Süd", "Südwest", "West", "Nordwest"][Math.round(b / 45) % 8] : ""; out.push(tile("Wind", `${fmt(w)} ${u}`, dir ? "Aus Richtung " + dir : "", dir ? ar : null)); }
        const up = this._sun("up"), dn = this._sun("down"), f2 = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`; if (up !== null && dn !== null) { const n = new Date(), m = n.getHours() * 60 + n.getMinutes(), day = m >= up && m < dn; out.push(tile(day ? "Sonnenuntergang" : "Sonnenaufgang", f2(day ? dn : up), day ? `Aufgang war ${f2(up)}` : `Untergang ${f2(dn)}`)); }
        const f0 = (this._fc || []).find((x) => key(x.datetime) === today); if (f0?.precipitation != null) out.push(tile("Niederschlag", fmt(f0.precipitation, 1) + " " + (a.precipitation_unit || "mm"), "Heute erwartet"));
        if (a.humidity != null) out.push(tile("Luftfeuchte", fmt(a.humidity) + " %", a.dew_point != null ? `Taupunkt ${deg(a.dew_point)}` : ""));
        if (a.uv_index != null) out.push(tile("UV-Index", fmt(a.uv_index), a.uv_index < 3 ? "Niedrig" : a.uv_index < 6 ? "Mäßig" : a.uv_index < 8 ? "Hoch" : "Sehr hoch"));
        if (a.pressure != null) out.push(tile("Luftdruck", fmt(a.pressure), a.pressure_unit || "hPa"));
        if (a.cloud_coverage != null) out.push(tile("Bewölkung", fmt(a.cloud_coverage) + " %", W[this._s(c.weather).state]?.[0] || ""));
        tiles.replaceChildren(...out);
      };
      const att = el("div", "att"); let k0 = null, kf = null;
      this._up.push(() => {
        const w = this._s(c.weather), f0 = (this._fc || []).find((x) => key(x.datetime) === today); if (!w) return;
        put(T, deg(this._n(c.outdoor) ?? w.attributes.temperature)); put(C, W[w.state]?.[0] || w.state); put(H, f0 ? `H: ${deg(f0.temperature)}  T: ${deg(f0.templow)}` : ""); put(att, w.attributes.attribution || "");
        if (k0 !== w || kf !== this._fc) { k0 = w; kf = this._fc; drawTiles(); drawDays(); }
      });
      let dead = false, off = null; this._h.connection.subscribeMessage((m) => { if (dead) return; hrs = m.forecast || []; drawHours(); drawDays(); if (!hrs.length) put(sum, "Keine stündliche Vorhersage verfügbar."); }, {type: "weather/subscribe_forecast", forecast_type: "hourly", entity_id: c.weather}).then((u) => { if (dead) u?.(); else off = u; }).catch(() => put(sum, "Stündliche Vorhersage konnte nicht geladen werden."));
      this._wxoff = () => { dead = true; off?.(); };
      drawHours();
      return [hero, el("div", "box", [sum, strip, read, plot, cap, rain, xl]), list, tiles, att];
    });
  }
  _wxChart(h, {plot, rain, xl, rl, rv, cap, total}) {
    const NS = "http://www.w3.org/2000/svg", mk = (t, a) => { const x = document.createElementNS(NS, t); for (const k in a) x.setAttribute(k, a[k]); return x; }, svg = (l) => mk("svg", {viewBox: "0 0 100 100", preserveAspectRatio: "none", role: "img", "aria-label": l});
    const n = h.length, X = (i) => (i + .5) / n * 100, ts = h.map((x) => x.temperature), lo = Math.floor(Math.min(...ts) - .5), hi = Math.ceil(Math.max(...ts) + .5), Y = (v) => 100 - (v - lo) / (hi - lo) * 100;
    const s = svg("Temperaturverlauf"); for (const v of [hi, lo]) { s.append(mk("line", {x1: 0, x2: 100, y1: Y(v), y2: Y(v), stroke: "#fff", "stroke-opacity": .18, "stroke-width": 1, "vector-effect": "non-scaling-stroke"})); const l = this._txt("y", deg(v)); l.style.top = Y(v) + "%"; plot.append(l); }
    s.append(mk("path", {d: ts.map((t, i) => `${i ? "L" : "M"}${X(i).toFixed(2)} ${Y(t).toFixed(2)}`).join(""), fill: "none", stroke: "#FFD9A0", "stroke-width": 2.5, "stroke-linejoin": "round", "stroke-linecap": "round", "vector-effect": "non-scaling-stroke"})); plot.prepend(s);
    const has = total > 0; cap.hidden = rain.hidden = !has; const curs = [el("div", "cur")]; plot.append(curs[0]);
    if (has) { put(cap, "Niederschlag in mm pro Stunde"); const mx = Math.max(1, ...h.map((x) => x.precipitation || 0)), r = svg("Niederschlag pro Stunde"); r.append(mk("line", {x1: 0, x2: 100, y1: 100, y2: 100, stroke: "#fff", "stroke-opacity": .4, "stroke-width": 1, "vector-effect": "non-scaling-stroke"})); h.forEach((x, i) => { const p = (x.precipitation || 0) / mx * 100; if (p) r.append(mk("rect", {x: X(i) - 35 / n, width: 70 / n, y: 100 - p, height: p, fill: "#A9D4FF"})); }); const l = this._txt("y", fmt(mx, 1)); l.style.top = "0%"; rain.append(r, l, curs[1] = el("div", "cur")); }
    xl.replaceChildren(...[0, 1 / 3, 2 / 3, 1].map((k) => this._txt("", new Date(h[Math.round(k * (n - 1))].datetime).getHours() + " Uhr", "span")));
    const base = () => { curs.forEach((c) => c.hidden = true); put(rl, "Temperatur"); put(rv, `${deg(Math.min(...ts))} bis ${deg(Math.max(...ts))}`); };
    const at = (e) => { const b = plot.getBoundingClientRect(), i = Math.max(0, Math.min(n - 1, Math.floor((e.clientX - b.left) / b.width * n))), x = h[i]; curs.forEach((c) => { c.hidden = false; c.style.left = X(i) + "%"; }); put(rl, `${new Date(x.datetime).toLocaleDateString("de-DE", {weekday: "short"})} ${new Date(x.datetime).getHours()} Uhr, ${W[x.condition]?.[0] || x.condition}`); put(rv, fmt(x.temperature, 1) + "°" + (x.precipitation > 0 ? `, ${fmt(x.precipitation, 1)} mm` : "")); };
    for (const p of [plot, rain]) { p.onpointerdown = at; p.onpointermove = at; p.onpointerleave = (e) => { if (e.pointerType === "mouse") base(); }; } base();
  }
  /* Energie-Fenster */
  _alt(id, a, b) { const n = id && id.endsWith(a) ? id.slice(0, -a.length) + b : null; return n && this._s(n) ? n : null; }
  _meters() {
    const e = this._c.energy || {}, g = [].concat(e.grid || []);
    return {in: e.import ? [].concat(e.import) : g.map((i) => this._alt(i, "_power", "_energy")).filter(Boolean), out: e.export ? [].concat(e.export) : g.map((i) => this._alt(i, "_power", "_energy_returned")).filter(Boolean),
      sun: [e.yield || (e.details || []).map((d) => d.entity).find((i) => i.endsWith("_yield_total"))].filter(Boolean), home: e.home || this._alt(e.solar, "_sb_solar_power", "_home_demand")};
  }
  _openEnergy() {
    const e = this._c.energy || {}, m = this._meters(); let range = "24", token = 0;
    this._sheet("Energie", (sub) => {
      this._up.push(() => { const g = this._grid(); put(sub, g === undefined ? "Keine aktuellen Werte" : `${this._power(g)} ${g < -5 ? "Einspeisung" : "Netzbezug"} gerade`); });
      const seg = el("div", "seg box"), read = el("div", "read"), rl = el("span"), rv = el("b"), plot = el("div", "plot"), xl = el("div", "xl"), note = el("div", "note"), tiles = el("div", "now"); read.append(rl, rv); note.hidden = true;
      const T = ["Netzbezug", "Solarertrag", "Eingespeist"].map((n) => { const b = this._txt("", "–", "b"); tiles.append(el("div", "", [b, this._txt("s", n)])); return b; });
      const kwh = (v) => v === undefined ? "–" : fmt(v, v < 100 ? 1 : 0) + " kWh";
      const load = async () => {
        const my = ++token, day = range !== "24", n = +range, t1 = new Date(), t0 = new Date(); if (day) { t0.setHours(0, 0, 0, 0); t0.setDate(t0.getDate() - n + 1); } else t0.setTime(t1 - 864e5);
        [...seg.children].forEach((b) => b.setAttribute("aria-pressed", b.value === range)); T.forEach((b) => put(b, "–")); note.hidden = true; plot.replaceChildren(); xl.replaceChildren(); put(rl, "Wird geladen"); put(rv, "");
        const all = [...m.in, ...m.out, ...m.sun], grid = [].concat(e.grid || []), ask = (ids, period, type) => ids.length ? this._h.callWS({type: "recorder/statistics_during_period", start_time: iso(t0), statistic_ids: ids, period, types: [type], ...(type === "change" ? {units: {energy: "kWh"}} : {})}) : Promise.resolve({});
        let ch, pw; try { [ch, pw] = await Promise.all([ask(all, day ? "day" : "hour", "change"), day ? {} : ask(grid, "5minute", "mean")]); } catch (x) { console.warn("glass-home Energie", x); if (my === token) put(rl, "Verlauf konnte nicht geladen werden"); return; }
        if (my !== token || !plot.isConnected) return;
        const add = (res, ids, k) => { const o = new Map(); for (const i of ids) for (const x of res[i] || []) if (x[k] != null) o.set(+new Date(x.start), (o.get(+new Date(x.start)) || 0) + x[k]); return o; };
        const total = (ids) => { const o = add(ch, ids, "change"); return o.size ? [...o.values()].reduce((a, b) => a + b, 0) : undefined; };
        [m.in, m.sun, m.out].forEach((ids, i) => put(T[i], kwh(total(ids))));
        const src = [...(day ? add(ch, m.in, "change") : add(pw, grid, "mean")).entries()].sort((a, b) => a[0] - b[0]);
        if (!src.length) { put(rl, "Noch keine Aufzeichnung für diesen Zeitraum"); return; }
        this._chart({plot, xl, rl, rv, src, day, n, t0: +t0, t1: +t1, kwh});
        if (src[0][0] - t0 > (day ? 864e5 / 2 : 36e5)) { note.hidden = false; put(note, `Aufzeichnung erst seit ${new Date(src[0][0]).toLocaleString("de-DE", day ? {day: "numeric", month: "long"} : {day: "numeric", month: "long", hour: "2-digit", minute: "2-digit"})}${day ? "" : " Uhr"}.`); }
      };
      for (const [v, t] of [["24", "24 Stunden"], ["7", "7 Tage"], ["30", "30 Tage"]]) { const b = btn("", null, t, () => { range = v; load(); }); b.value = v; seg.append(b); }
      const line = (name, f) => { const v = el("span"); this._up.push(() => put(v, f())); return el("div", "row", [this._txt("grow", name), v]); };
      const w = (id) => () => { const v = this._n(id); return v === undefined ? "–" : (v < 0 ? "−" : "") + this._power(v); };
      const jetzt = el("div", "lines", [this._txt("h", "Jetzt")]);
      if (m.home) jetzt.append(line("Hausverbrauch", w(m.home)));
      if (e.solar) jetzt.append(line("Solar", w(e.solar)));
      if (e.battery) jetzt.append(line("Solarbank", () => { const v = this._n(e.battery); return v === undefined ? "–" : fmt(v) + " %"; }));
      [].concat(e.grid || []).forEach((id, i, a) => { if (a.length > 1) jetzt.append(line("Phase " + (/_phase_([abc])_/.exec(id)?.[1].toUpperCase() || i + 1), w(id))); });
      const ges = el("div", "lines", [this._txt("h", "Gesamt"), ...(e.details || []).map((x) => line(x.name, () => { const v = this._n(x.entity); return v === undefined ? "–" : `${fmt(v, v % 1 && Math.abs(v) < 1000 ? 1 : 0)} ${this._s(x.entity).attributes.unit_of_measurement || ""}`; }))]);
      queueMicrotask(load);
      return [seg, el("div", "box", [read, plot, xl, note]), tiles, jetzt, ...(e.details?.length ? [ges] : [])];
    });
  }
  _chart({plot, xl, rl, rv, src, day, n, t0, t1, kwh}) {
    const NS = "http://www.w3.org/2000/svg", mk = (t, a) => { const x = document.createElementNS(NS, t); for (const k in a) x.setAttribute(k, a[k]); return x; };
    let it; if (day) { const o = new Map(src.map(([t, v]) => [new Date(t).toDateString(), v])); it = Array.from({length: n}, (_, i) => { const d = new Date(t0); d.setDate(d.getDate() + i); return {t: +d, v: o.get(d.toDateString()), x: (i + .5) / n * 100}; }); }
    else { const g = []; for (let i = 0; i < src.length; i += 2) { const p = src.slice(i, i + 2); g.push({t: p[0][0], v: p.reduce((a, b) => a + b[1], 0) / p.length}); } it = g.map((p) => ({...p, x: Math.max(0, Math.min(100, (p.t - t0) / (t1 - t0) * 100))})); }
    const vals = it.map((p) => p.v).filter((v) => v !== undefined), nice = (v) => { const e = 10 ** Math.floor(Math.log10(v)); return [1, 1.5, 2, 3, 4, 5, 6, 8, 10].find((k) => k * e >= v) * e; };
    const hi = nice(Math.max(day ? .1 : 50, ...vals)), mn = Math.min(0, ...vals), lo = mn < 0 ? -nice(-mn) : 0, y = (v) => 100 - (v - lo) / (hi - lo) * 100;
    const svg = mk("svg", {viewBox: "0 0 100 100", preserveAspectRatio: "none", role: "img", "aria-label": day ? `Netzbezug pro Tag, ${n} Tage` : "Netzleistung der letzten 24 Stunden"});
    const lab = (v) => day ? fmt(v, v < 10 && v % 1 ? 1 : 0) + " kWh" : (v < 0 ? "−" : "") + this._power(v);
    for (const v of new Set([hi, (hi + lo) / 2, 0, lo])) { if (v !== 0 && v !== hi && v !== lo && Math.abs(y(v) - y(0)) < 15) continue; svg.append(mk("line", {x1: 0, x2: 100, y1: y(v), y2: y(v), stroke: "#fff", "stroke-opacity": v === 0 ? .5 : .18, "stroke-width": 1, "vector-effect": "non-scaling-stroke"})); if (v !== 0) { const l = this._txt("y", lab(v)); l.style.top = y(v) + "%"; plot.append(l); } }
    if (day) for (const p of it) { if (p.v === undefined) continue; const bw = 100 / n * .64; svg.append(mk("rect", {x: p.x - bw / 2, width: bw, y: y(p.v), height: Math.max(.6, 100 - y(p.v)), fill: "#BFDCFF"})); }
    else { let d = ""; it.forEach((p, i) => { d += `${i && p.t - it[i - 1].t < 18e5 ? "L" : "M"}${p.x.toFixed(2)} ${y(p.v).toFixed(2)}`; }); svg.append(mk("path", {d, fill: "none", stroke: "#BFDCFF", "stroke-width": 2.5, "stroke-linejoin": "round", "stroke-linecap": "round", "vector-effect": "non-scaling-stroke"})); }
    plot.prepend(svg); const cur = el("div", "cur"); cur.hidden = true; plot.append(cur);
    xl.className = "xl" + (day ? " bars" : ""); xl.style.gridTemplateColumns = day ? `repeat(${n},minmax(0,1fr))` : "";
    if (day) xl.append(...it.map((p, i) => { const s = this._txt("", n === 7 ? new Date(p.t).toLocaleDateString("de-DE", {weekday: "short"}) : i % 7 === 3 ? new Date(p.t).toLocaleDateString("de-DE", {day: "numeric", month: "numeric"}) : "", "span"); s.style.whiteSpace = "nowrap"; if (n > 7) { s.style.overflow = "visible"; s.style.display = "flex"; s.style.justifyContent = "center"; } return s; }));
    else xl.append(...[0, 1 / 3, 2 / 3, 1].map((k) => this._txt("", k === 1 ? "Jetzt" : new Date(t0 + (t1 - t0) * k).toLocaleTimeString("de-DE", {hour: "2-digit", minute: "2-digit"}), "span")));
    const base = () => { cur.hidden = true; if (day) { const k = vals.length; put(rl, "Netzbezug pro Tag"); put(rv, "Ø " + kwh(vals.reduce((a, b) => a + b, 0) / k)); } else { put(rl, "Netzleistung"); put(rv, "Spitze " + this._power(Math.max(...vals))); } };
    const at = (ev) => { const b = plot.getBoundingClientRect(), q = (ev.clientX - b.left) / b.width * 100, p = it.reduce((a, c) => Math.abs(c.x - q) < Math.abs(a.x - q) ? c : a); cur.hidden = false; cur.style.left = p.x + "%"; put(rl, day ? new Date(p.t).toLocaleDateString("de-DE", {weekday: "short", day: "numeric", month: "long"}) : new Date(p.t).toLocaleTimeString("de-DE", {hour: "2-digit", minute: "2-digit"}) + " Uhr"); put(rv, p.v === undefined ? "Keine Daten" : day ? kwh(p.v) : (p.v < 0 ? "Einspeisung " : "") + this._power(p.v)); };
    plot.onpointerdown = at; plot.onpointermove = at; plot.onpointerleave = (ev) => { if (ev.pointerType === "mouse") base(); }; base();
  }
  _light(l) {
    const fill = el("i"), nm = el("span"), a = el("b"), z = el("em"); a.style.fontWeight = 500; z.style.fontStyle = "normal"; nm.append(a, z);
    const b = el("button", "lt", [fill, nm]); let drag = null;
    const dim = () => (this._s(l.entity)?.attributes.supported_color_modes || []).some((m) => m !== "onoff");
    const pct = () => { const s = this._s(l.entity); return s?.state !== "on" ? 0 : dim() ? Math.max(1, Math.round((s.attributes.brightness ?? 255) / 2.55)) : 100; };
    const show = (p) => { fill.style.transform = `scaleX(${p / 100})`; put(z, p ? (dim() ? p + " %" : "An") : "Aus"); };
    const set = (p) => { this._tmp[l.entity] = {v: p}; setTimeout(() => { delete this._tmp[l.entity]; this._update(); }, 2500); this._call("light", p ? "turn_on" : "turn_off", p && dim() ? {entity_id: l.entity, brightness_pct: p} : {entity_id: l.entity}); this._update(); };
    this._up.push(() => { const s = this._s(l.entity); put(a, l.name || s?.attributes.friendly_name || l.entity); b.disabled = !s || bad(s.state); b.setAttribute("aria-pressed", s?.state === "on"); if (b.disabled) { fill.style.transform = "scaleX(0)"; put(z, "Nicht erreichbar"); } else if (!drag?.on) show(this._tmp[l.entity]?.v ?? pct()); });
    b.addEventListener("pointerdown", (e) => { drag = {x: e.clientX, p: pct(), on: false, id: e.pointerId}; });
    b.addEventListener("pointermove", (e) => { if (!drag || drag.id !== e.pointerId || !dim()) return; const dx = e.clientX - drag.x; if (!drag.on && Math.abs(dx) > 8) { drag.on = true; b.classList.add("drag"); b.setPointerCapture(e.pointerId); } if (drag.on) { drag.v = Math.min(100, Math.max(0, Math.round(drag.p + dx / b.clientWidth * 100))); show(drag.v); } });
    const end = (ok) => () => { if (drag?.on) { b.classList.remove("drag"); const v = drag.v; drag = {skip: true}; if (ok && v !== undefined) set(v); else this._update(); setTimeout(() => { drag = null; }, 0); } else drag = null; };
    b.addEventListener("pointerup", end(true)); b.addEventListener("pointercancel", end(false));
    b.addEventListener("click", () => { if (drag?.skip) return; const on = this._s(l.entity)?.state === "on"; this._call("light", on ? "turn_off" : "turn_on", {entity_id: l.entity}); });
    b.addEventListener("keydown", (e) => { const d = {ArrowRight: 10, ArrowLeft: -10}[e.key]; if (d && dim()) { e.preventDefault(); set(Math.min(100, Math.max(0, (this._tmp[l.entity]?.v ?? pct()) + d))); } });
    return b;
  }
}
if (!customElements.get("glass-home")) customElements.define("glass-home", GlassHome);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "glass-home")) window.customCards.push({type: "glass-home", name: "Glass Home", description: "Zuhause im Glas-Look für iPhone und Wand-Tablet"});
console.info(`glass-home ${VERSION}`);
