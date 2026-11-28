/* Inspection refinement: only presentation; original case state, scoring and graph own all decisions. */
if(compiledPack.worlds?.length===12){
 const d=document.querySelector('#aq-label-detective');
 const css=document.createElement('style');css.id='aq-inspection-refine';css.textContent=`
 #aq-label-detective.aq-studio.aq-refine{--paper:#fcf7eb;--ink:#382b20;--line:#d8c6a9;--accent:#946020}
 #aq-label-detective.aq-studio.aq-refine header{background:#292119b0!important;padding:5px 18px!important;gap:12px!important}
 #aq-label-detective.aq-studio.aq-refine header h2{font-size:clamp(24px,2.8vw,41px)!important;text-align:left!important}
 #aq-label-detective.aq-studio.aq-refine header .aqd-story,#aq-label-detective.aq-studio.aq-refine header .aqd-kicker{display:none!important}
 #aq-label-detective.aq-studio.aq-refine .aq-item-count{color:#fff4d9;font:650 14px/1.2 system-ui;white-space:nowrap}
 #aq-label-detective.aq-studio.aq-refine .aqd-plan{margin:0!important;padding:7px 18px!important;background:#f9eedbfa!important;gap:4px 20px!important}
 #aq-label-detective.aq-studio.aq-refine .aqd-plan p{display:flex!important;align-items:baseline!important;gap:7px!important;flex:1 1 290px!important}
 #aq-label-detective.aq-studio.aq-refine .aqd-plan strong{white-space:nowrap!important;flex:0 0 auto!important;font-size:12px!important}
 #aq-label-detective.aq-studio.aq-refine .aqd-plan span{font-size:14px!important}
 #aq-label-detective.aq-studio.aq-refine .aqd-work{padding:10px max(3vw,12px) 12px max(22vw,12px)!important;scrollbar-gutter:auto!important}
 #aq-label-detective.aq-studio.aq-refine .aqd-receipt{margin:0 0 10px!important}
 #aq-label-detective.aq-studio.aq-refine [data-receipt-list]{gap:5px!important;padding:0 0 3px!important}
 #aq-label-detective.aq-studio.aq-refine [data-receipt]{min-height:44px!important;display:flex!important;align-items:center!important;gap:7px!important;background:#fff9ecdf!important;border-radius:6px!important;padding:5px 8px!important;flex:1 1 0!important;font-size:13px!important;min-width:0!important}
 #aq-label-detective.aq-studio.aq-refine [data-receipt][aria-pressed=true]{background:#f8d78e!important;box-shadow:inset 0 -3px #a06a28!important}
 #aq-label-detective.aq-studio.aq-refine [data-receipt] .aq-slot{display:inline-grid!important;place-items:center;flex:0 0 24px!important;width:24px!important;height:24px!important;border-radius:50%;border:1px solid #bda27d;font-size:12px;background:#fcf2dd;color:#493621!important}
 #aq-label-detective.aq-studio.aq-refine [data-receipt] .aq-slot-name{display:block!important;min-width:0;overflow-wrap:anywhere;font-weight:650}
 #aq-label-detective.aq-studio.aq-refine .aqd-stage{grid-template-columns:minmax(0,.84fr) minmax(0,1.45fr)!important;gap:5px 22px!important;padding:8px 18px!important}
 #aq-label-detective.aq-studio.aq-refine .aqd-stage:before{inset:0 0 0 37%!important;background:#fcf7eb!important;border-radius:12px!important;box-shadow:0 8px 28px #25190e55!important}
 #aq-label-detective.aq-studio.aq-refine .aq19-product-art{padding:0 6px 10px!important;align-self:center!important;top:0!important;position:sticky!important;min-height:0!important}
 #aq-label-detective.aq-studio.aq-refine .aq-photo-mat{display:grid;place-items:center;width:100%;padding:10px;background:#fffdf7;border:1px solid #dfceb0;border-radius:9px;box-shadow:0 12px 18px #39271660,0 2px 0 #c3ab85;isolation:isolate}
 #aq-label-detective.aq-studio.aq-refine .aq-photo-mat .cin-food-art{width:auto!important;max-width:100%!important;max-height:min(43vh,340px)!important;height:auto!important;box-shadow:none!important;border-radius:0!important;background:transparent!important;mix-blend-mode:multiply;object-fit:contain!important}
 #aq-label-detective.aq-studio.aq-refine.ref-recipe .aq-photo-mat{padding:7px;background:#fff9ed}
 #aq-label-detective.aq-studio.aq-refine .aq-photo-caption{font:550 12px/1.35 system-ui!important;max-width:100%!important;background:#34281ee8!important;border-radius:4px!important;padding:4px 6px!important}
 #aq-label-detective.aq-studio.aq-refine .aq-photo-zoom{background:#fcf0d9!important;color:#4e3520!important;border:1px solid #d1b584!important;border-radius:6px!important;min-height:44px!important;margin-top:6px!important}
 #aq-label-detective.aq-studio.aq-refine .aqd-tabs{border-bottom:1px solid #cfb998!important}
 #aq-label-detective.aq-studio.aq-refine .aqd-tabs button{font-size:14px!important;min-height:44px!important}
 #aq-label-detective.aq-studio.aq-refine .aqd-label h3{font-size:clamp(21px,2vw,30px)!important;margin:3px 0 5px!important;padding:0 0 6px!important}
 #aq-label-detective.aq-studio.aq-refine .aqd-label p{margin:2px 0!important;line-height:1.4!important}
 #aq-label-detective.aq-studio.aq-refine .aqd-clues{gap:4px!important;margin:3px 0!important}
 #aq-label-detective.aq-studio.aq-refine [data-clue]{background:#fffdf8!important;border:1px solid #c4ad8c!important;min-height:44px!important;padding:5px 9px!important;font-size:15px!important}
 #aq-label-detective.aq-studio.aq-refine [data-clue][aria-pressed=true]{background:#f4d38d!important;border:2px solid #80531c!important;box-shadow:inset 0 -2px #c69950!important}
 #aq-label-detective.aq-studio.aq-refine .aqd-answer{gap:5px!important;padding-top:8px!important}
 #aq-label-detective.aq-studio.aq-refine .aqd-answer h3{font-size:20px!important}
 #aq-label-detective.aq-studio.aq-refine .aqd-feedback{font-size:14px!important}
 #aq-label-detective.aq-studio.aq-refine .aqd-source{font-size:12px!important}
 #aq-label-detective.aq-studio.aq-refine .aqd-footer{padding:5px 14px max(5px,env(safe-area-inset-bottom))!important;flex-wrap:nowrap!important;gap:8px!important;align-items:center!important;justify-content:space-between!important;background:#30261ff5!important}
 #aq-label-detective.aq-studio.aq-refine .aqd-footer small{flex:1 1 auto!important;min-width:0!important;max-width:none!important;font:500 12px/1.3 system-ui!important}
 #aq-label-detective.aq-studio.aq-refine #aqd-next{flex:0 0 auto!important;max-width:56%!important;white-space:normal!important;min-height:44px!important;font-size:14px!important;padding:6px 13px!important}
 #aq-label-detective.aq-studio.aq-refine .aq19-product-art[data-zoom=true]{position:fixed!important;inset:0!important;z-index:999!important;background:#292119f5!important;display:flex!important;justify-content:center!important;align-items:center!important;gap:8px!important;overflow:auto!important;padding:16px!important;max-width:none!important;width:100%!important;height:100%!important}
 #aq-label-detective.aq-studio.aq-refine .aq19-product-art[data-zoom=true] .aq-photo-mat{width:min(88vw,560px)!important;max-height:76dvh!important;flex:0 1 auto!important}
 #aq-label-detective.aq-studio.aq-refine .aq19-product-art[data-zoom=true] .cin-food-art{max-height:65dvh!important;max-width:100%!important;width:auto!important}
 #aq-label-detective.aq-studio.aq-refine .aq19-product-art[data-zoom=true] .aq-photo-zoom{min-height:44px!important;color:#352719!important}
 #aq-label-detective.aq-studio.aq-refine.aq-zoom-active header,#aq-label-detective.aq-studio.aq-refine.aq-zoom-active .aqd-plan,#aq-label-detective.aq-studio.aq-refine.aq-zoom-active .aqd-receipt,#aq-label-detective.aq-studio.aq-refine.aq-zoom-active .aqd-tabs,#aq-label-detective.aq-studio.aq-refine.aq-zoom-active .aqd-print,#aq-label-detective.aq-studio.aq-refine.aq-zoom-active .aqd-answer,#aq-label-detective.aq-studio.aq-refine.aq-zoom-active .aqd-source,#aq-label-detective.aq-studio.aq-refine.aq-zoom-active .aqd-footer,#aq-label-detective.aq-studio.aq-refine.aq-zoom-active .aq-studio-intro{visibility:hidden!important}
 #aq-label-detective.aq-studio.aq-refine .aq19-product-art[data-zoom=true] .aq-photo-caption{color:#fff6de!important;background:#392b20!important;text-align:center!important}
 #aq-label-detective.aq-studio.aq-refine .aq19-product-art[data-zoom=true] .aq-photo-zoom{align-self:center!important}
 @media(max-width:1000px){#aq-label-detective.aq-studio.aq-refine .aqd-work{padding:8px 10px 12px!important}}
 @media(max-aspect-ratio:4/5){
 #aq-label-detective.aq-studio.aq-refine header{padding:3px 9px!important;gap:7px!important}#aq-label-detective.aq-studio.aq-refine header h2{font-size:23px!important;line-height:1.1!important}#aq-label-detective.aq-studio.aq-refine .aq-item-count{font-size:12px}
 #aq-label-detective.aq-studio.aq-refine .aqd-plan{display:grid!important;gap:2px!important;padding:5px 10px!important}#aq-label-detective.aq-studio.aq-refine .aqd-plan p{gap:5px!important;margin:0!important;align-items:baseline!important}#aq-label-detective.aq-studio.aq-refine .aqd-plan strong{font-size:11px!important;flex:0 0 74px!important;white-space:normal!important}#aq-label-detective.aq-studio.aq-refine .aqd-plan span{font-size:12px!important;line-height:1.25!important}
 #aq-label-detective.aq-studio.aq-refine .aqd-work{padding:5px 6px 8px!important}#aq-label-detective.aq-studio.aq-refine .aqd-receipt{margin:0 0 5px!important}#aq-label-detective.aq-studio.aq-refine [data-receipt-list]{display:flex!important;gap:4px!important;padding:0!important;overflow:visible!important}
 #aq-label-detective.aq-studio.aq-refine [data-receipt]{flex:0 0 44px!important;justify-content:center!important;padding:0!important;min-width:44px!important;min-height:44px!important}#aq-label-detective.aq-studio.aq-refine .aq-slot{width:27px!important;height:27px!important;flex-basis:27px!important}#aq-label-detective.aq-studio.aq-refine .aq-slot-name{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip-path:inset(50%)!important;white-space:nowrap!important}
 #aq-label-detective.aq-studio.aq-refine .aqd-stage{display:flex!important;flex-direction:column!important;gap:5px!important;padding:7px 10px 13px!important;border-radius:9px!important;background:var(--paper)!important;min-width:0!important}
 #aq-label-detective.aq-studio.aq-refine .aq19-product-art:not([data-zoom=true]){display:grid!important;grid-template-columns:64px minmax(0,1fr)!important;gap:3px 8px!important;padding:0 0 5px!important;position:static!important;width:100%!important;align-self:stretch!important;border-bottom:1px solid var(--line)!important}
 #aq-label-detective.aq-studio.aq-refine .aq-photo-mat{grid-row:1/3!important;padding:2px!important;box-shadow:none!important;border-radius:4px!important}#aq-label-detective.aq-studio.aq-refine .aq-photo-mat .cin-food-art{max-height:70px!important;width:auto!important;max-width:100%!important}
 #aq-label-detective.aq-studio.aq-refine .aq-photo-caption{grid-column:2!important;color:#594430!important;background:none!important;padding:0!important;margin:0!important;font-size:12px!important;line-height:1.25!important;text-align:left!important}
 #aq-label-detective.aq-studio.aq-refine .aq-photo-zoom{grid-column:2!important;min-height:44px!important;margin:0!important;font-size:13px!important;justify-self:start!important;padding:4px 10px!important}
 #aq-label-detective.aq-studio.aq-refine .aqd-stage[data-studio-side=front] .aq19-product-art:not([data-zoom=true]){display:flex!important;flex-direction:column!important;align-items:center!important;gap:5px!important}#aq-label-detective.aq-studio.aq-refine .aqd-stage[data-studio-side=front] .aq-photo-mat{width:min(65vw,260px)!important;padding:5px!important}#aq-label-detective.aq-studio.aq-refine .aqd-stage[data-studio-side=front] .aq-photo-mat .cin-food-art{max-height:29dvh!important;max-width:100%!important;width:auto!important}
 #aq-label-detective.aq-studio.aq-refine .aqd-label h3{font-size:21px!important}#aq-label-detective.aq-studio.aq-refine .aqd-label p{font-size:14px!important}#aq-label-detective.aq-studio.aq-refine [data-clue]{font-size:15px!important}#aq-label-detective.aq-studio.aq-refine [data-answer]{font-size:15px!important;min-height:48px!important}
 #aq-label-detective.aq-studio.aq-refine .aqd-footer{padding:4px 8px max(4px,env(safe-area-inset-bottom))!important;display:flex!important;flex-direction:row!important}#aq-label-detective.aq-studio.aq-refine .aqd-footer small{font-size:11px!important}#aq-label-detective.aq-studio.aq-refine #aqd-next{font-size:13px!important;padding:4px 8px!important}
 }
 @media(max-height:480px) and (min-aspect-ratio:4/5){#aq-label-detective.aq-studio.aq-refine .aqd-work{padding:4px 8px!important}#aq-label-detective.aq-studio.aq-refine .aq19-product-art{position:static!important}#aq-label-detective.aq-studio.aq-refine .aq-photo-mat .cin-food-art{max-height:145px!important}#aq-label-detective.aq-studio.aq-refine header{padding:2px 10px!important}#aq-label-detective.aq-studio.aq-refine .aqd-plan{padding:3px 10px!important}}
 @media(prefers-reduced-motion:no-preference){#aq-label-detective.aq-refine .aq-photo-mat{animation:aq-paper-arrive .22s ease-out both}@keyframes aq-paper-arrive{from{opacity:.55;transform:translateY(5px)}to{opacity:1;transform:none}}}
 #game.cin-no-motion #aq-label-detective.aq-refine .aq-photo-mat{animation:none!important}
 `;document.head.append(css);
 function refine(){
  const st=d.querySelector('.aqd-stage');if(!d.open||!st){d.classList.remove('aq-refine','aq-zoom-active');return}if(!st.dataset.studioReady||st.dataset.refineReady)return;st.dataset.refineReady='true';d.classList.remove('aq-zoom-active');d.classList.add('aq-refine');
  const buttons=[...d.querySelectorAll('[data-receipt]')],active=buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true');
  buttons.forEach((b,i)=>{const name=b.firstChild?.textContent?.trim()||b.textContent.trim();const completed=name.startsWith('✓');b.setAttribute('aria-label',name);const n=document.createElement('span');n.className='aq-slot';n.textContent=completed?'✓':String(i+1).padStart(2,'0');n.setAttribute('aria-hidden','true');const label=document.createElement('span');label.className='aq-slot-name';label.textContent=name.replace(/^✓\s*/,'');b.replaceChildren(n,label)});
  const head=d.querySelector('header');if(head){const count=document.createElement('span');count.className='aq-item-count';count.textContent=(active+1)+' / '+buttons.length;count.setAttribute('aria-label','Item '+(active+1)+' of '+buttons.length);head.append(count)}
  const art=st.querySelector('.aq19-product-art'),img=art?.querySelector('.cin-food-art');if(img){const mat=document.createElement('div');mat.className='aq-photo-mat';img.replaceWith(mat);mat.append(img);const zoom=art.querySelector('.aq-photo-zoom');if(zoom){zoom.setAttribute('aria-label','Enlarge reference image');zoom.addEventListener('click',()=>{const on=art.dataset.zoom==='true';d.classList.toggle('aq-zoom-active',on);zoom.setAttribute('aria-label',on?'Close enlarged image':'Enlarge reference image');for(const n of [...d.querySelectorAll('header,.aqd-plan,.aqd-receipt,.aqd-tabs,.aqd-print,.aqd-answer,.aqd-source,.aqd-footer,.aq-studio-intro')])n.inert=on;zoom.focus({preventScroll:true})});mat.addEventListener('click',()=>{if(art.dataset.zoom!=='true')zoom.click()});mat.style.cursor='zoom-in'}}
  const hint=st.querySelector('.aqd-clue-hint');if(hint)hint.textContent='Mark conflicts or missing evidence. No conflict? Leave unmarked.';
  const intro=st.querySelector('.aqd-label small');if(intro?.textContent==='Reference ingredients')intro.remove();
  const footer=d.querySelector('.aqd-footer small');if(footer){const match=footer.textContent.match(/\d+\/\d+/);if(match)footer.textContent=match[0]+' filed · Adult review required.'}
 }
 new MutationObserver(refine).observe(d,{childList:true,subtree:true,attributes:true,attributeFilter:['open']});
 d.addEventListener('keydown',e=>{const art=d.querySelector('.aq19-product-art[data-zoom=true]');if(e.key==='Escape'&&art){e.preventDefault();e.stopImmediatePropagation();art.querySelector('.aq-photo-zoom')?.click()}},true);
}
