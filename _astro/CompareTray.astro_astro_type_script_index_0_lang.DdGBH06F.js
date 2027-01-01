import{t as e}from"./capacity.DqosGJPY.js";import{a as t}from"./planFit.B9zSfCND.js";var n=`trr-compare`,r=2,i=document.getElementById(`compare-tray`);if(i){let a=document.getElementById(`compare-items`),o=document.getElementById(`compare-notice`),s=document.getElementById(`compare-open`),c=document.getElementById(`compare-clear`),l=document.getElementById(`compare-overlay`),u=document.getElementById(`compare-dialog`),d=document.getElementById(`compare-backdrop`),f=document.getElementById(`compare-close`),p=document.getElementById(`compare-table`),m=JSON.parse(document.getElementById(`browse-us-states`)?.textContent??`{}`),h=function(){try{let e=JSON.parse(localStorage.getItem(n)??`[]`);return Array.isArray(e)?e.filter(e=>e&&typeof e.slug==`string`&&typeof e.name==`string`).slice(0,r):[]}catch{return[]}}(),g=null,_=null,v;function y(e){return e.replace(/[&<>"']/g,e=>e===`&`?`&amp;`:e===`<`?`&lt;`:e===`>`?`&gt;`:e===`"`?`&quot;`:`&#39;`)}function b(){let e=new Set(h.map(e=>e.slug));for(let t of document.querySelectorAll(`[data-compare-slug]`))t.setAttribute(`aria-pressed`,String(e.has(t.dataset.compareSlug)))}function x(){i.hidden=h.length===0,requestAnimationFrame(()=>document.body.style.paddingBottom=`${i.offsetHeight}px`),s.hidden=h.length!==r;let e=document.getElementById(`compare-plan`);e.hidden=h.length!==r,e.href=`/plan/#v=${h.map(e=>e.slug).join(`,`)}`,a.innerHTML=h.map(e=>`
<li>
  <button type="button" data-compare-remove="${y(e.slug)}" aria-label="Remove ${y(e.name)} from comparison"
    class="flex items-center gap-1.5 rounded-full border border-line bg-line/40 px-3 py-1.5 text-sm font-medium text-ink transition hover:border-pine">
    ${y(e.name)}<span aria-hidden="true" class="text-muted">&times;</span>
  </button>
</li>`).join(``)+(h.length===1?`<li class="text-sm text-muted">Pick one more to compare</li>`:``)}function S(e,t=``){h=e,function(){try{localStorage.setItem(n,JSON.stringify(h))}catch{}}(),x(),b(),function(e){clearTimeout(v),o.textContent=e,e&&(v=setTimeout(()=>o.textContent=``,4e3))}(t),h.length<r&&!l.hidden&&T()}function C(e){return e.category===`event`?`Day events only`:[e.sleeps&&`${e.sleeps} people${t(e.sleepsFrom)}`,e.rooms&&`${e.rooms} ${e.roomsAre}`].filter(Boolean).join(`, `)||`Not known yet`}function w(t){let n=h.map(e=>t.find(t=>t.slug===e.slug)??null);if(n.length!==r||n.some(e=>!e)){p.innerHTML=`<p class="py-6 text-center text-sm text-muted">Could not load venue details — try clearing and re-selecting.</p>`;return}let[i,a]=n,o=e=>`<span class="font-semibold text-pine"><span aria-hidden="true">&check;</span> ${e}</span>`,s=e=>`<span class="text-muted">${e}</span>`,c=e=>y([e.city,e.state?m[e.state]??e.state:null].filter(Boolean).join(`, `)),l=e=>e.hotelChain?`Hotel chain`:e.category===`event`?`Day events`:`Retreat venue`,u=e=>e.lat!=null&&e.lng!=null,d=e=>e===0?`border-b-0 py-3 pl-0 pr-2 sm:pr-4`:`border-b-0 border-l border-line py-3 pl-2 pr-0 sm:pl-5`,f=(e,t)=>`<th scope="col" class="${d(t)} py-5 text-left align-middle text-sm font-normal normal-case tracking-normal">
  <span class="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-4">
    <span aria-hidden="true" class="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-pine-deep font-serif text-3xl text-brass-lift">${y(e.name.charAt(0))}</span>
    <span><span class="block font-serif text-base leading-snug text-ink sm:text-xl">${y(e.name)}</span><span class="mt-0.5 block text-xs text-muted">${c(e)}</span></span>
  </span>
</th>`,g=e=>`<tr><th scope="colgroup" colspan="3" class="border-b-2 border-brass px-0 pb-2 pt-6 text-left text-[.72rem] font-semibold uppercase tracking-[.16em] text-ink">${e}</th></tr>`,_=(e,t,n,r=!1)=>`<tr class="border-b border-line">
  <th scope="row" class="border-b-0 py-3 pl-0 pr-2 text-left align-top sm:pr-4 text-sm font-normal normal-case tracking-normal text-muted">${e}</th>
  <td class="${d(0)} align-top ${r?`font-serif text-[.95rem] text-ink`:``}">${t}</td>
  <td class="${d(1)} align-top ${r?`font-serif text-[.95rem] text-ink`:``}">${n}</td>
</tr>`,v=(e,t)=>_(e,i[t]?o(`Yes`):s(`Not listed`),a[t]?o(`Yes`):s(`Not listed`)),b=(e,t)=>`<td class="${d(t)} pt-5"><a href="/venues/${y(e.slug)}/" class="inline-flex rounded-md bg-pine px-3 py-2.5 sm:px-5 text-sm font-semibold text-paper transition hover:bg-pine/90">View ${y(e.name)}&nbsp;&rarr;</a></td>`;p.innerHTML=`
<table class="m-0 w-full max-w-none table-fixed border-collapse text-sm">
  <thead>
    <tr class="border-b border-line">
      <td class="w-[24%] border-b-0 p-0"></td>
      ${f(i,0)}
      ${f(a,1)}
    </tr>
  </thead>
  <tbody>
    ${g(`The basics`)}
    ${_(`Type`,l(i),l(a),!0)}
    ${_(`Largest event`,y(e(i)??`Ask the venue`),y(e(a)??`Ask the venue`),!0)}
    ${_(`Lodging`,y(C(i)),y(C(a)),!0)}
    ${i.plannerNote||a.plannerNote?_(`Good to know`,y(i.plannerNote??`Nothing to add`),y(a.plannerNote??`Nothing to add`)):``}
    ${g(`On site`)}
    ${v(`On-site lodging`,`lodgingOnsite`)}
    ${v(`Book the whole place`,`exclusiveBuyout`)}
    ${v(`In-house catering`,`cateringInhouse`)}
    ${v(`Sound and picture gear`,`avProduction`)}
    ${g(`For the group`)}
    ${v(`Team building`,`teamBuilding`)}
    ${v(`Wellness`,`wellnessAmenities`)}
    ${v(`Eco-friendly`,`sustainability`)}
    ${g(`On file`)}
    ${_(`Photo`,i.hasPhoto?o(`On file`):s(`Not yet`),a.hasPhoto?o(`On file`):s(`Not yet`))}
    ${_(`Map pin`,u(i)?o(`On the map`):s(`Not yet`),u(a)?o(`On the map`):s(`Not yet`))}
    <tr><td class="border-b-0 p-0"></td>${b(i,0)}${b(a,1)}</tr>
  </tbody>
</table>`}function T(){l.hidden=!0,document.documentElement.style.overflow=``,_?.focus()}document.addEventListener(`click`,e=>{let t=e.target.closest?.(`[data-compare-slug]`);t&&function(e,t){if(h.findIndex(t=>t.slug===e)>=0)S(h.filter(t=>t.slug!==e));else if(h.length<r)S([...h,{slug:e,name:t}]);else{let n=h[0];S([h[1],{slug:e,name:t}],`Replaced ${n.name} — two venues max.`)}}(t.dataset.compareSlug,t.dataset.compareName||t.dataset.compareSlug)}),i.addEventListener(`click`,e=>{let t=e.target.closest(`[data-compare-remove]`);t&&(S(h.filter(e=>e.slug!==t.dataset.compareRemove)),h.length&&c.focus())}),c.addEventListener(`click`,()=>S([])),document.addEventListener(`browse:cards`,b),document.addEventListener(`browse:data`,e=>{let t=e.detail.rows;t.length&&(g=t)}),s.addEventListener(`click`,function(){_=document.activeElement,l.hidden=!1,document.documentElement.style.overflow=`hidden`,p.innerHTML=`<p class="py-6 text-center text-sm text-muted">Loading&hellip;</p>`,(g?Promise.resolve(g):new Promise(e=>{let t=n=>{document.removeEventListener(`browse:data`,t),e(n.detail.rows)};document.addEventListener(`browse:data`,t),document.dispatchEvent(new CustomEvent(`browse:pull`))})).then(w),f.focus()}),f.addEventListener(`click`,T),d.addEventListener(`click`,T),document.addEventListener(`keydown`,e=>{if(l.hidden)return;if(e.key===`Escape`){e.preventDefault(),T();return}if(e.key!==`Tab`)return;let t=Array.from(u.querySelectorAll(`a[href], button:not([disabled])`)).filter(e=>e.offsetParent!==null);if(!t.length)return;let n=t[0],r=t[t.length-1];e.shiftKey&&document.activeElement===n?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),n.focus())}),x(),b()}