import{t as e}from"./capacity.Gx9gduRE.js";var t=`trr-compare`,n=2,r=document.getElementById(`compare-tray`);if(r){let i=document.getElementById(`compare-items`),a=document.getElementById(`compare-notice`),o=document.getElementById(`compare-open`),s=document.getElementById(`compare-clear`),c=document.getElementById(`compare-overlay`),l=document.getElementById(`compare-dialog`),u=document.getElementById(`compare-backdrop`),d=document.getElementById(`compare-close`),f=document.getElementById(`compare-table`),p=JSON.parse(document.getElementById(`browse-us-states`)?.textContent??`{}`),m=function(){try{let e=JSON.parse(localStorage.getItem(t)??`[]`);return Array.isArray(e)?e.filter(e=>e&&typeof e.slug==`string`&&typeof e.name==`string`).slice(0,n):[]}catch{return[]}}(),h=null,g=null,_;function v(e){return e.replace(/[&<>"']/g,e=>e===`&`?`&amp;`:e===`<`?`&lt;`:e===`>`?`&gt;`:e===`"`?`&quot;`:`&#39;`)}function y(){let e=new Set(m.map(e=>e.slug));for(let t of document.querySelectorAll(`[data-compare-slug]`))t.setAttribute(`aria-pressed`,String(e.has(t.dataset.compareSlug)))}function b(){r.hidden=m.length===0,requestAnimationFrame(()=>document.body.style.paddingBottom=`${r.offsetHeight}px`),o.hidden=m.length!==n;let e=document.getElementById(`compare-plan`);e.hidden=m.length!==n,e.href=`/plan/#v=${m.map(e=>e.slug).join(`,`)}`,i.innerHTML=m.map(e=>`
<li>
  <button type="button" data-compare-remove="${v(e.slug)}" aria-label="Remove ${v(e.name)} from comparison"
    class="flex items-center gap-1.5 rounded-full border border-line bg-line/40 px-3 py-1.5 text-sm font-medium text-ink transition hover:border-pine">
    ${v(e.name)}<span aria-hidden="true" class="text-muted">&times;</span>
  </button>
</li>`).join(``)+(m.length===1?`<li class="text-sm text-muted">Pick one more to compare</li>`:``)}function x(e,r=``){m=e,function(){try{localStorage.setItem(t,JSON.stringify(m))}catch{}}(),b(),y(),function(e){clearTimeout(_),a.textContent=e,e&&(_=setTimeout(()=>a.textContent=``,4e3))}(r),m.length<n&&!c.hidden&&w()}function S(e){return[e.sleeps&&`${e.sleeps} people`,e.rooms&&`${e.rooms} ${e.roomsAre}`].filter(Boolean).join(`, `)||`Not known yet`}function C(t){let r=m.map(e=>t.find(t=>t.slug===e.slug)??null);if(r.length!==n||r.some(e=>!e)){f.innerHTML=`<p class="py-6 text-center text-sm text-muted">Could not load venue details — try clearing and re-selecting.</p>`;return}let[i,a]=r,o=e=>`<span class="font-semibold text-pine"><span aria-hidden="true">&check;</span> ${e}</span>`,s=e=>`<span class="text-muted">${e}</span>`,c=e=>v([e.city,e.state?p[e.state]??e.state:null].filter(Boolean).join(`, `)),l=e=>e.hotelChain?`Hotel chain`:e.category===`event`?`Day events`:`Retreat venue`,u=e=>e.lat!=null&&e.lng!=null,d=e=>e===0?`border-b-0 py-3 pl-0 pr-2 sm:pr-4`:`border-b-0 border-l border-line py-3 pl-2 pr-0 sm:pl-5`,h=(e,t)=>`<th scope="col" class="${d(t)} py-5 text-left align-middle text-sm font-normal normal-case tracking-normal">
  <span class="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-4">
    <span aria-hidden="true" class="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-pine-deep font-serif text-3xl text-brass-lift">${v(e.name.charAt(0))}</span>
    <span><span class="block font-serif text-base leading-snug text-ink sm:text-xl">${v(e.name)}</span><span class="mt-0.5 block text-xs text-muted">${c(e)}</span></span>
  </span>
</th>`,g=e=>`<tr><th scope="colgroup" colspan="3" class="border-b-2 border-brass px-0 pb-2 pt-6 text-left text-[.72rem] font-semibold uppercase tracking-[.16em] text-ink">${e}</th></tr>`,_=(e,t,n,r=!1)=>`<tr class="border-b border-line">
  <th scope="row" class="border-b-0 py-3 pl-0 pr-2 text-left align-top sm:pr-4 text-sm font-normal normal-case tracking-normal text-muted">${e}</th>
  <td class="${d(0)} align-top ${r?`font-serif text-[.95rem] text-ink`:``}">${t}</td>
  <td class="${d(1)} align-top ${r?`font-serif text-[.95rem] text-ink`:``}">${n}</td>
</tr>`,y=(e,t)=>_(e,i[t]?o(`Yes`):s(`Not listed`),a[t]?o(`Yes`):s(`Not listed`)),b=(e,t)=>`<td class="${d(t)} pt-5"><a href="/venues/${v(e.slug)}/" class="inline-flex rounded-md bg-pine px-3 py-2.5 sm:px-5 text-sm font-semibold text-paper transition hover:bg-pine/90">View ${v(e.name)}&nbsp;&rarr;</a></td>`;f.innerHTML=`
<table class="m-0 w-full max-w-none table-fixed border-collapse text-sm">
  <thead>
    <tr class="border-b border-line">
      <td class="w-[24%] border-b-0 p-0"></td>
      ${h(i,0)}
      ${h(a,1)}
    </tr>
  </thead>
  <tbody>
    ${g(`The basics`)}
    ${_(`Type`,l(i),l(a),!0)}
    ${_(`Largest event`,v(e(i)??`Ask the venue`),v(e(a)??`Ask the venue`),!0)}
    ${_(`Sleeps overnight`,v(S(i)),v(S(a)),!0)}
    ${g(`On site`)}
    ${y(`On-site lodging`,`lodgingOnsite`)}
    ${y(`Book the whole place`,`exclusiveBuyout`)}
    ${y(`In-house catering`,`cateringInhouse`)}
    ${y(`Sound and picture gear`,`avProduction`)}
    ${g(`For the group`)}
    ${y(`Team building`,`teamBuilding`)}
    ${y(`Wellness`,`wellnessAmenities`)}
    ${y(`Eco-friendly`,`sustainability`)}
    ${g(`On file`)}
    ${_(`Photo`,i.hasPhoto?o(`On file`):s(`Not yet`),a.hasPhoto?o(`On file`):s(`Not yet`))}
    ${_(`Map pin`,u(i)?o(`On the map`):s(`Not yet`),u(a)?o(`On the map`):s(`Not yet`))}
    <tr><td class="border-b-0 p-0"></td>${b(i,0)}${b(a,1)}</tr>
  </tbody>
</table>`}function w(){c.hidden=!0,document.documentElement.style.overflow=``,g?.focus()}document.addEventListener(`click`,e=>{let t=e.target.closest?.(`[data-compare-slug]`);t&&function(e,t){if(m.findIndex(t=>t.slug===e)>=0)x(m.filter(t=>t.slug!==e));else if(m.length<n)x([...m,{slug:e,name:t}]);else{let n=m[0];x([m[1],{slug:e,name:t}],`Replaced ${n.name} — two venues max.`)}}(t.dataset.compareSlug,t.dataset.compareName||t.dataset.compareSlug)}),r.addEventListener(`click`,e=>{let t=e.target.closest(`[data-compare-remove]`);t&&(x(m.filter(e=>e.slug!==t.dataset.compareRemove)),m.length&&s.focus())}),s.addEventListener(`click`,()=>x([])),document.addEventListener(`browse:cards`,y),document.addEventListener(`browse:data`,e=>{h=e.detail.rows}),o.addEventListener(`click`,function(){g=document.activeElement,c.hidden=!1,document.documentElement.style.overflow=`hidden`,f.innerHTML=`<p class="py-6 text-center text-sm text-muted">Loading&hellip;</p>`,(h?Promise.resolve(h):new Promise(e=>{let t=n=>{document.removeEventListener(`browse:data`,t),h=n.detail.rows,e(h)};document.addEventListener(`browse:data`,t),document.dispatchEvent(new CustomEvent(`browse:pull`))})).then(C),d.focus()}),d.addEventListener(`click`,w),u.addEventListener(`click`,w),document.addEventListener(`keydown`,e=>{if(c.hidden)return;if(e.key===`Escape`){e.preventDefault(),w();return}if(e.key!==`Tab`)return;let t=Array.from(l.querySelectorAll(`a[href], button:not([disabled])`)).filter(e=>e.offsetParent!==null);if(!t.length)return;let n=t[0],r=t[t.length-1];e.shiftKey&&document.activeElement===n?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),n.focus())}),b(),y()}