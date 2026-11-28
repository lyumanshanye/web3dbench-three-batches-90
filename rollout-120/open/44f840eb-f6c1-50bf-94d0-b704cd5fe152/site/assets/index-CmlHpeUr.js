(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=125e4,t=[{id:`intact`,start:0,end:.08,eyebrow:`Stage 01`,title:`Elastic response`,description:`Repeated load cycles bend the beam. Stresses remain below the endurance limit at the fillet.`,cycle:`0 – 100k cycles`,detail:`No permanent deformation`,short:`Intact`},{id:`initiation`,start:.08,end:.36,eyebrow:`Stage 02`,title:`Crack initiation`,description:`Micro-slip at persistent slip bands breaks the surface. A short crack nucleates at the weld toe.`,cycle:`100k – 450k cycles`,detail:`Surface slip → microcrack`,short:`Initiation`},{id:`growth`,start:.36,end:.72,eyebrow:`Stage 03`,title:`Stable propagation`,description:`The crack advances with every load cycle, sharpening its tip and leaving beach marks on the fracture face.`,cycle:`450k – 900k cycles`,detail:`Fatigue crack growth`,short:`Propagation`},{id:`critical`,start:.72,end:1,eyebrow:`Stage 04`,title:`Critical failure`,description:`The remaining ligament can no longer carry the load. Fracture becomes sudden and unstable.`,cycle:`900k – 1.25M cycles`,detail:`Reduced net section`,short:`Critical`}],n=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),r=e=>e*e*(3-2*e),i=(e,t,i)=>r(n((i-e)/(t-e)));function a(e){let t=Math.round(e/1e3)*1e3;return t===0?`0`:t>=1e6?`${(t/1e6).toFixed(t%1e6==0?1:2)}M`:`${Math.round(t/1e3)}k`}function o(e){return t.find(t=>e>=t.start&&e<t.end)??t[t.length-1]}function s(e){let t=i(.1,.14,e);return{length:(t*.12+i(.13,1,e)*2.15)*3.28,opened:t*(.012+i(.16,1,e)*.2),started:t}}var c=`modulepreload`,l=function(e){return`/`+e},u={},d={},f=function(e){return e.pathname.endsWith(`.css`)},p=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},m=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=l(t,n);let r=s(t),i=f(r);return p(u,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?d[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:c,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete d[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(d[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},h={play:`<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.2v9.6L12.4 8 5 3.2Z" fill="currentColor"/></svg>`,pause:`<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 3h2.6v10H4.5V3Zm4.4 0h2.6v10H7.1V3Z" fill="currentColor"/></svg>`,reset:`<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3.5v4h4M3.6 7.1A5 5 0 1 1 3 9.6" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,cube:`<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m10 2 7 4v8l-7 4-7-4V6l7-4Zm0 0v8m7-4-7 4m-7-4 7 4" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>`};function g(){return t.map((e,n)=>`<button class="timeline-stage" style="--stage-left:${n/t.length*100}%" data-stage="${n}" aria-label="Jump to ${e.short}, ${e.cycle}">
      <span class="timeline-stage__tick"></span>
      <span class="timeline-stage__label">${String(n+1).padStart(2,`0`)} <b>${e.short}</b></span>
    </button>`).join(``)}function _(r){r.innerHTML=`
    <div class="app-shell">
      <aside class="rail" aria-label="Study navigation">
        <a class="brand" href="#" aria-label="Threshold home">
          <span class="brand__mark"><i></i><i></i><i></i></span>
          <span class="brand__word">THRESHOLD</span>
        </a>
        <span class="rail__line"></span>
        <span class="rail__index">F-04</span>
        <span class="rail__vertical">FATIGUE MECHANICS</span>
        <span class="rail__line"></span>
        <button class="rail__info" id="rail-info" aria-label="Show study summary">i</button>
      </aside>

      <header class="topbar">
        <div class="crumbs"><span>MATERIALS LAB</span><i>/</i><span>FAILURE MODES</span><i>/</i><b>FATIGUE</b></div>
        <div class="topbar__status">
          <span class="live-dot"></span>
          <span>SIMULATION LIVE</span>
          <span class="topbar__spec">A36 STEEL · R = 0.1</span>
        </div>
      </header>

      <main class="content">
        <section class="hero-copy">
          <p class="kicker"><span></span>INTERACTIVE STUDY · 04</p>
          <h1>Metal<br><em>fatigue.</em></h1>
          <p class="intro">One crack. A million small decisions. Follow the slow architecture of failure under repeated stress.</p>
          <a class="scroll-cue" href="#timeline-panel"><span>↓</span> SCRUB THE TIMELINE</a>
        </section>

        <section class="stage-panel" aria-live="polite">
          <div class="stage-index"><span id="stage-eyebrow">Stage 01</span><span class="stage-index__slash">/</span><span>04</span></div>
          <div class="stage-copy" id="stage-copy">
            <h2 id="stage-title">Elastic response</h2>
            <p id="stage-description">Repeated load cycles bend the beam. Stresses remain below the endurance limit at the fillet.</p>
          </div>
          <div class="readouts">
            <div class="readout">
              <span class="readout__label">CYCLES</span>
              <strong id="cycle-readout">0</strong>
              <span class="readout__unit">N</span>
            </div>
            <div class="readout readout--alt">
              <span class="readout__label">CRACK LENGTH</span>
              <strong id="length-readout">0.00</strong>
              <span class="readout__unit">mm</span>
            </div>
          </div>
          <div class="status-row">
            <span class="status-chip" id="status-chip">INTACT</span>
            <span id="stage-detail">No permanent deformation</span>
          </div>
        </section>

        <section class="viewport-frame" id="viewport-frame" aria-label="3D loaded steel beam with a growing fatigue crack">
          <div id="viewport"></div>
          <div class="viewport__corner viewport__corner--tl"></div>
          <div class="viewport__corner viewport__corner--tr"></div>
          <div class="viewport__corner viewport__corner--bl"></div>
          <div class="viewport__corner viewport__corner--br"></div>
          <div class="canvas-label canvas-label--top"><span>+Y</span><span>SECTION A–A</span><span id="view-angle">ISO 32°</span></div>
          <div class="canvas-label canvas-label--bottom"><span>LOAD 84 kN</span><i></i><span>SPAN 1.8 m</span><i></i><span>T = 18 mm</span></div>
          <div class="annotation annotation--load">
            <span class="annotation__leader"></span>
            <div class="annotation__box"><span class="annotation__tag">APPLIED LOAD</span><b>84 kN</b><small>cyclic · R = 0.1</small></div>
          </div>
          <div class="annotation annotation--crack">
            <span class="annotation__leader"></span>
            <div class="annotation__box"><span class="annotation__tag">CRITICAL DETAIL</span><b>Weld toe</b><small>ΔK ↑ · tip radius → 0</small></div>
          </div>
          <div class="view-tools">
            <button id="rotate-toggle" class="tool-button" aria-pressed="true">${h.cube}<span>ORBIT</span></button>
            <button id="reset-view" class="tool-button tool-button--icon" aria-label="Reset 3D view">${h.reset}</button>
          </div>
          <div class="canvas-readout"><span>01</span> / LOADED BEAM ASSEMBLY</div>
        </section>

        <section class="timeline-panel" id="timeline-panel">
          <div class="timeline-head">
            <div class="timeline-title">
              <span class="timeline-title__number">01</span>
              <div>
                <h3>EXPERIMENT TIMELINE</h3>
                <p>Drag to inspect crack evolution</p>
              </div>
            </div>
            <div class="timeline-actions">
              <span class="timeline-count"><b id="timeline-cycles">0</b> CYCLES</span>
              <button id="play-toggle" class="play-button" aria-label="Play fatigue simulation" aria-pressed="false">${h.play}<span>RUN TEST</span></button>
              <button id="reset-timeline" class="icon-button" aria-label="Reset timeline">${h.reset}</button>
            </div>
          </div>
          <div class="timeline-labels" aria-hidden="true"><span>0</span><span>312.5k</span><span>625k</span><span>937.5k</span><span>1.25M</span></div>
          <div class="timeline-track" id="timeline-track">
            <div class="timeline-progress" id="timeline-progress"></div>
            <div class="timeline-thumb" id="timeline-thumb"><span></span></div>
            <div class="timeline-stages">${g()}</div>
          </div>
          <input type="range" id="timeline-range" min="0" max="1000" value="0" aria-label="Fatigue cycle timeline" />
        </section>

        <section class="legend-panel" aria-label="Legend">
          <div class="legend-head"><span>LEGEND</span><span class="legend-rule"></span></div>
          <ul class="legend-list">
            <li><span class="legend-swatch legend-swatch--beam"></span><span><b>Structural steel</b><small>A36 · 250 MPa yield</small></span></li>
            <li><span class="legend-swatch legend-swatch--stress"></span><span><b>Stress concentration</b><small>Δσ = 174 MPa</small></span></li>
            <li><span class="legend-swatch legend-swatch--crack"></span><span><b>Crack front</b><small>Active fatigue damage</small></span></li>
            <li><span class="legend-swatch legend-swatch--critical"></span><span><b>Critical section</b><small>Unstable propagation</small></span></li>
          </ul>
        </section>

        <footer class="page-footer">
          <span>THRESHOLD / MATERIALS RESEARCH UNIT</span>
          <span class="footer-axis">FIG. 04 — S–N FAILURE ENVELOPE</span>
          <span>EST. 2026</span>
        </footer>

        <div class="hud-corner hud-corner--left"></div>
        <div class="hud-corner hud-corner--right"></div>
      </main>
    </div>

    <dialog id="info-dialog" class="info-dialog">
      <button id="close-dialog" class="dialog-close" aria-label="Close">×</button>
      <p class="kicker"><span></span>METHOD NOTE</p>
      <h2>A record of<br>small failures.</h2>
      <p>This study visualises high-cycle fatigue in a steel beam. Load is applied cyclically at the mid-span, while a geometric discontinuity at the weld toe concentrates stress.</p>
      <dl><div><dt>Model</dt><dd>Paris–Erdogan</dd></div><div><dt>Material</dt><dd>A36 steel</dd></div><div><dt>Cycles</dt><dd>0 – 1.25M</dd></div></dl>
    </dialog>
    <div class="fallback-message">This study requires WebGL. The timeline data remains available below.</div>
  `;let i=r.querySelector(`#viewport`),c=r.querySelector(`#timeline-range`),l=r.querySelector(`#timeline-track`),u=r.querySelector(`#timeline-progress`),d=r.querySelector(`#timeline-thumb`),f=r.querySelector(`#play-toggle`),p=r.querySelector(`#stage-copy`),_=r.querySelector(`#stage-eyebrow`),v=r.querySelector(`#stage-title`),y=r.querySelector(`#stage-description`),b=r.querySelector(`#stage-detail`),x=r.querySelector(`#status-chip`),S=r.querySelector(`#cycle-readout`),C=r.querySelector(`#length-readout`),w=r.querySelector(`#timeline-cycles`),T=0,E=!1,D=0,O=performance.now(),k=null,A=null,j=null;async function M(){try{let{FatigueScene:e}=await m(async()=>{let{FatigueScene:e}=await import(`./scene-Bw6Qpnuj.js`);return{FatigueScene:e}},[]);A=new e(i),A.setProgress(T),r.querySelector(`#viewport-frame`).classList.add(`is-ready`),window.__thresholdScene=A}catch(e){console.error(`[Threshold] WebGL unavailable`,e),document.documentElement.classList.add(`fallback`)}}function N(i=!1){let l=n(T),f=o(l),m=Math.round(l*e),{length:h}=s(l),g=h*18;return c.value=String(Math.round(l*1e3)),c.style.setProperty(`--range-progress`,`${l*100}%`),u.style.width=`${l*100}%`,d.style.left=`${l*100}%`,r.querySelectorAll(`.timeline-stage`).forEach((e,t)=>{e.style.setProperty(`--stage-fill`,`${n((l-t*.25)*4)}`)}),S.textContent=a(m),w.textContent=Math.round(m).toLocaleString(`en-US`),C.textContent=g>0&&g<.1?`<0.10`:g.toFixed(g<1?2:1),x.textContent=f.short.toUpperCase(),x.className=`status-chip status-chip--${f.id}`,_.textContent=f.eyebrow,b.textContent=f.detail,(i||f!==k)&&(p.classList.remove(`is-changing`),p.offsetWidth,v.textContent=f.title,y.textContent=f.description,p.classList.add(`is-changing`),document.querySelectorAll(`.timeline-stage`).forEach((e,n)=>{e.classList.toggle(`is-active`,n===t.indexOf(f))}),document.querySelector(`.stage-panel`).dataset.stage=f.id,k=f,j?.(f)),A?.setProgress(l),{stage:f,cycles:m,length:g}}function P(e,t=!1){T=n(e),t&&E&&(E=!1,F()),N()}function F(){f.setAttribute(`aria-pressed`,String(E)),f.innerHTML=E?`${h.pause}<span>PAUSE</span>`:`${h.play}<span>RUN TEST</span>`,f.setAttribute(`aria-label`,E?`Pause fatigue simulation`:`Play fatigue simulation`)}function I(){clearTimeout(D),T>=1&&(T=0),E=!E,O=performance.now(),F()}function L(e){let t=Math.min(e-O,100);O=e,E&&(T=n(T+t/34e3),N(),T>=1&&(E=!1,F(),clearTimeout(D),D=setTimeout(()=>P(0),2200))),j=null,requestAnimationFrame(L)}requestAnimationFrame(L),c.addEventListener(`input`,()=>P(Number(c.value)/1e3,!0)),l.addEventListener(`pointerdown`,e=>{if(e.target.closest(`.timeline-stage`))return;l.setPointerCapture(e.pointerId);let t=e=>{clearTimeout(D);let t=l.getBoundingClientRect();P((e.clientX-t.left)/t.width,!0)};t(e);let n=e=>t(e),r=()=>{l.removeEventListener(`pointermove`,n),l.removeEventListener(`pointerup`,r),l.removeEventListener(`pointercancel`,r)};l.addEventListener(`pointermove`,n),l.addEventListener(`pointerup`,r),l.addEventListener(`pointercancel`,r)}),l.addEventListener(`keydown`,e=>{(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&(e.preventDefault(),P(T+(e.key===`ArrowRight`?.01:-.01),!0)),(e.key===`Home`||e.key===`End`)&&(e.preventDefault(),P(e.key===`Home`?0:1,!0))}),l.tabIndex=0,r.querySelectorAll(`.timeline-stage`).forEach(e=>{e.addEventListener(`click`,()=>{E=!1,clearTimeout(D),F(),P(Number(e.dataset.stage)/t.length+.005)})}),f.addEventListener(`click`,I),r.querySelector(`#reset-timeline`).addEventListener(`click`,()=>{clearTimeout(D),E=!1,F(),P(0)}),r.querySelector(`#reset-view`).addEventListener(`click`,()=>A?.resetView()),r.querySelector(`#rotate-toggle`).addEventListener(`click`,e=>{let t=e.currentTarget,n=!A?.toggleOrbit();t.setAttribute(`aria-pressed`,String(n)),t.classList.toggle(`is-off`,!n)}),window.addEventListener(`keydown`,e=>{e.code===`Space`&&![`INPUT`,`BUTTON`].includes(document.activeElement.tagName)&&(e.preventDefault(),I()),e.key===`ArrowRight`&&document.activeElement===document.body&&P(T+.02,!0),e.key===`ArrowLeft`&&document.activeElement===document.body&&P(T-.02,!0)});let R=r.querySelector(`#info-dialog`);r.querySelector(`#rail-info`).addEventListener(`click`,()=>R.showModal()),r.querySelector(`#close-dialog`).addEventListener(`click`,()=>R.close()),R.addEventListener(`click`,e=>{e.target===R&&R.close()}),N(!0),M(),window.__thresholdUI={setProgress:P,getProgress:()=>T,update:N}}_(document.querySelector(`#app`));export{s as n,i as r,n as t};