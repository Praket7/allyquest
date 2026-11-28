/* Compact child-facing investigation. Runs inside the original session closure.
   Uses original evidence, answer, graph and adult-review gates. */
const kidCSS=document.createElement('style');
kidCSS.textContent=[
'#aq-label-detective.aq21-kid{position:fixed!important;inset:0!important;margin:auto!important;width:min(94vw,840px)!important;max-width:94vw!important;height:min(94dvh,690px)!important;max-height:94dvh!important;padding:0!important;border:2px solid #d4c6a6!important;border-radius:16px!important;background:#faf4e5!important;color:#284f50!important;overflow:hidden!important;box-sizing:border-box;font:500 15px/1.35 system-ui!important;box-shadow:0 18px 90px #172f3888!important}',
'#aq-label-detective.aq21-kid[open]{display:flex!important;flex-direction:column!important}',
'#aq-label-detective.aq21-kid::backdrop{background:#17323b99;backdrop-filter:blur(3px)}',
'.aq21-kid *{box-sizing:border-box}.aq21-kid h2,.aq21-kid h3,.aq21-kid p{margin:0}',
'.aq21-kid button{font:700 14px/1.2 system-ui;color:#254e50;background:#fffdf3;border:1px solid #9ab0a5;border-radius:8px;padding:8px 11px;min-height:44px;cursor:pointer;white-space:normal}.aq21-kid button:disabled{opacity:.5;cursor:default}.aq21-kid button:focus-visible{outline:3px solid #2c776e;outline-offset:2px}',
'.aq21-kid .kid-head{padding:10px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px;background:#e8dfc7;flex:none;border-bottom:1px solid #c8bca0}.aq21-kid .kid-head h2{font:800 clamp(20px,3vw,28px)/1.12 system-ui}.aq21-kid .kid-head small{font-size:12px;font-weight:700;color:#4c6f64}.aq21-kid .kid-close{flex:0 0 44px;border-radius:50%;font-size:20px}',
'.aq21-kid .kid-plan{display:flex;align-items:center;flex-wrap:wrap;gap:5px 12px;padding:7px 16px;background:#f0e8d3;color:#385f58;font-size:13px;flex:none}.aq21-kid .kid-items{display:flex;gap:4px;margin-left:auto}.aq21-kid .kid-items button{min-width:44px;min-height:44px;border-radius:50%;padding:0}.aq21-kid .kid-items [aria-pressed=true]{background:#376e63;color:#fffdf1}.aq21-kid .kid-items [data-filed=true]:not([aria-pressed=true]){background:#d9e9d7}',
'.aq21-kid .kid-body{flex:1;min-height:0;overflow:auto;padding:14px 18px;display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:16px;align-items:start;overscroll-behavior:contain}.aq21-kid .kid-body[data-side=front]{align-items:center}',
'.aq21-kid .kid-photo{min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(135deg,#e2dfca,#d4e2d4);border:1px solid #c3c8b3;padding:12px;border-radius:12px;gap:8px}.aq21-kid .kid-photo img{max-width:100%;max-height:250px;object-fit:contain;width:auto;height:auto;filter:drop-shadow(0 5px 7px #555f4b40)}.aq21-kid .kid-photo small{text-align:center;font-size:11px;color:#48695f}.aq21-kid .kid-photo[data-zoom=true]{position:absolute;inset:0;z-index:12;border-radius:0;background:#f0e9d5}.aq21-kid .kid-photo[data-zoom=true] img{max-height:calc(90dvh - 120px);max-width:94%}',
'.aq21-kid .kid-main{min-width:0;display:flex;flex-direction:column;align-items:stretch;gap:8px}.aq21-kid .kid-main h3{font:800 clamp(18px,2.6vw,24px)/1.15 system-ui;overflow-wrap:anywhere}.aq21-kid .kid-prompt{font-size:16px;font-weight:650;color:#385e58}.aq21-kid .kid-read{background:#3c786b!important;color:#fffdf1!important;font-size:17px!important;min-height:52px!important}',
'.aq21-kid .kid-tabs{display:flex;gap:6px;flex-wrap:wrap}.aq21-kid .kid-tabs [aria-pressed=true]{background:#dce9d9}.aq21-kid .kid-clues{display:flex;flex-wrap:wrap;gap:5px}.aq21-kid .kid-clues button{font-weight:550;min-height:44px;font-size:13px;max-width:100%;overflow-wrap:anywhere;text-align:left;padding:6px 9px}.aq21-kid .kid-clues [aria-pressed=true]{background:#f4d99a;border-color:#a87f49;box-shadow:inset 0 -2px #d3af69}.aq21-kid .kid-group{font-size:12px;font-weight:800;color:#466d64}.aq21-kid .kid-record{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:12px}',
'.aq21-kid .kid-source{font-size:12px;color:#547365;overflow-wrap:anywhere}.aq21-kid .kid-source summary{cursor:pointer;padding:7px 0}.aq21-kid .kid-source a{display:block;color:#2e655d}.aq21-kid .kid-source p{margin-top:5px}',
'.aq21-kid .kid-footer{flex:none;display:flex;flex-direction:column;gap:5px;padding:8px 12px;background:#ebe3ce;border-top:1px solid #c8bda2}.aq21-kid .kid-answers{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.aq21-kid .kid-answers[hidden]{display:none!important}.aq21-kid [data-answer]{min-height:48px;font-size:14px}.aq21-kid [data-answer=candidate]{background:#e4eedc}.aq21-kid [data-answer=conflict]{background:#f3ded4}.aq21-kid [data-answer=hold]{background:#f8e9c0}.aq21-kid .kid-bottom{display:flex;align-items:center;justify-content:space-between;gap:8px}.aq21-kid .kid-bottom small{font-size:12px;font-weight:700;color:#466353}.aq21-kid #aqd-next,.aq21-kid #aqd-submit{background:#367267;color:#fff9e9;border-color:#31665a}.aq21-kid .kid-feedback{font-size:13px;font-weight:650;color:#405e51;overflow-wrap:anywhere}',
'.aq21-kid .kid-report{flex:1;min-height:0;overflow:auto;padding:18px;display:flex;flex-direction:column;gap:12px}.aq21-kid .kid-report ul{list-style:none;padding:0;margin:0;display:grid;gap:6px}.aq21-kid .kid-report li{background:#edf0dd;border:1px solid #b5c5a8;padding:9px 12px;border-radius:8px;font-weight:650}',
'@media(max-width:650px){#aq-label-detective.aq21-kid{width:calc(100vw - 12px)!important;max-width:calc(100vw - 12px)!important;height:calc(100dvh - 12px)!important;max-height:calc(100dvh - 12px)!important;border-radius:11px!important}.aq21-kid .kid-head{padding:6px 9px}.aq21-kid .kid-head h2{font-size:20px}.aq21-kid .kid-plan{padding:5px 9px;gap:3px 7px;font-size:12px}.aq21-kid .kid-items{margin-left:0}.aq21-kid .kid-body{display:flex;flex-direction:column;padding:8px 10px;gap:7px}.aq21-kid .kid-body[data-side=front]{align-items:stretch}.aq21-kid .kid-photo{padding:6px;gap:4px;width:100%}.aq21-kid .kid-photo img{max-height:24dvh}.aq21-kid .kid-body[data-side=back] .kid-photo:not([data-zoom=true]){display:grid;grid-template-columns:60px 1fr auto;gap:4px}.aq21-kid .kid-body[data-side=back] .kid-photo:not([data-zoom=true]) img{max-width:60px;max-height:56px}.aq21-kid .kid-photo .aq-photo-zoom{font-size:12px;padding:5px}.aq21-kid .kid-main{width:100%;gap:6px}.aq21-kid .kid-main h3{font-size:18px}.aq21-kid .kid-prompt{font-size:14px}.aq21-kid .kid-footer{padding:5px 7px;gap:4px}.aq21-kid .kid-answers{gap:4px}.aq21-kid [data-answer]{font-size:12px;padding:5px;min-height:48px}.aq21-kid .kid-feedback,.aq21-kid .kid-bottom small{font-size:11px}}',
'@media(max-height:480px) and (min-width:651px){#aq-label-detective.aq21-kid{height:calc(100dvh - 10px)!important;max-height:calc(100dvh - 10px)!important}.aq21-kid .kid-head{padding:4px 12px}.aq21-kid .kid-head h2{font-size:20px}.aq21-kid .kid-plan{padding:3px 12px}.aq21-kid .kid-body{padding:7px 12px;gap:9px}.aq21-kid .kid-photo img{max-height:110px}.aq21-kid .kid-footer{padding:4px 10px}}'
].join('\n');document.head.append(kidCSS);
const kidLabels={candidate:'No listed conflict',conflict:'Conflict found',hold:'Need more info'};
function kidHeader(title,count){
 const head=E('div',undefined,'kid-head'),copy=E('div'),h=E('h2',title);h.id='aqd-title';copy.append(h,E('small',count));
 const close=B('✕',closeCase);close.className='kid-close';close.setAttribute('aria-label','Return to room');head.append(copy,close);return head;
}
function kidPhoto(p){
 const art=E('div',undefined,'kid-photo aq19-product-art');art.dataset.zoom='false';
 const key=p.source?.match(/\/A-\d+$/)?.[0].slice(1),record=p.ingredients&&!p.recipe&&AQ_RETAIL_PACKSHOTS[key];
 const src=record?.src||(p.recipe?AQLabelCases.photos[p.photo]:null);
 if(src){
  const im=E('img');im.src=src;im.alt=(record?'Reference package: ':'Recipe illustration: ')+p.name;im.dataset.assetKind=record?'retail-reference':'recipe-illustration';art.append(im,E('small',record?'Reference photo, not a current label':'Recipe illustration'));
  const z=B('Enlarge image',()=>{const on=art.dataset.zoom!=='true';art.dataset.zoom=String(on);z.textContent=on?'Close image':'Enlarge image';z.setAttribute('aria-pressed',String(on));for(const n of [dlg.querySelector('.kid-head'),dlg.querySelector('.kid-plan'),dlg.querySelector('.kid-main'),dlg.querySelector('.kid-footer')])if(n)n.inert=on;z.focus({preventScroll:true})});z.className='aq-photo-zoom';z.setAttribute('aria-pressed','false');art.append(z);
 }else{const icon=E('div',p.ingredients?'▤':'?');icon.style.cssText='font:800 66px/1 system-ui;color:#73938a';icon.setAttribute('aria-hidden','true');art.append(icon,E('small',p.ingredients?'No matching reference photo':'Information missing'))}
 return art;
}
function kidHint(c,p,result){
 if(result==='conflict')return 'Look for a word that matches the plan.';
 if(result==='hold')return !p.ingredients?'Look for the missing ingredient list.':p.lot!==p.receiptLot?'Compare the record numbers.':'Check the may-contain note.';
 return 'Read all the information. No listed conflict does not mean safe.';
}
render=function(){
 const s=session,c=s.c,p=c.products[s.index],filed=Object.keys(s.answers).length;
 dlg.className='aq21-kid';dlg.replaceChildren();dlg.append(kidHeader(p.recipe?'Recipe detective':'Label detective','Item '+(s.index+1)+' of '+c.products.length));
 const plan=E('div',undefined,'kid-plan'),a=E('span'),d=E('span');a.append(E('b','Allergy plan: '),document.createTextNode('Avoid '+c.avoid.join(', ')));d.append(E('b','Color preference: '),document.createTextNode(c.colorRule==='all'?'No listed added colors':'No listed synthetic dyes'));plan.append(a,d);
 const items=E('div',undefined,'kid-items');items.setAttribute('aria-label','Items to check');
 c.products.forEach((q,i)=>{const b=B(s.answers[q.id]?'✓':String(i+1),()=>{s.index=i;s.back=false;render();focusTitle()});b.dataset.receipt=q.id;b.dataset.filed=String(!!s.answers[q.id]);b.setAttribute('aria-pressed',String(i===s.index));b.setAttribute('aria-label','Item '+(i+1)+': '+q.name);items.append(b)});plan.append(items);dlg.append(plan);
 const body=E('div',undefined,'kid-body');body.dataset.side=s.back?'back':'front';const main=E('section',undefined,'kid-main');main.append(E('h3',p.name));body.append(kidPhoto(p),main);
 const tabs=E('div',undefined,'kid-tabs'),front=B('Picture',()=>{s.back=false;render();focusTitle()}),back=B(s.back?'Ingredients':'Read ingredients →',()=>{s.back=true;s.seen.add(p.id);render();dlg.querySelector('[data-side=back]').focus({preventScroll:true})});front.dataset.side='front';front.setAttribute('aria-pressed',String(!s.back));back.dataset.side='back';back.setAttribute('aria-pressed',String(s.back));
 if(s.back){tabs.append(front,back);main.append(tabs)}else{main.append(E('p','Look at the item. Then read its ingredients.','kid-prompt'));back.className='kid-read';main.append(back)}
 if(s.back){
  main.append(E('p','Tap matching words or missing details.','kid-prompt'));
  const marked=s.marks[p.id]||(s.marks[p.id]=new Set());
  const mark=(id,word)=>{const b=B(word,()=>{if(s.answers[p.id])return;if(marked.has(id))marked.delete(id);else marked.add(id);b.setAttribute('aria-pressed',String(marked.has(id)))});b.dataset.clue=id;b.setAttribute('aria-pressed',String(marked.has(id)));b.disabled=!!s.answers[p.id];return b};
  const terms=(title,values,prefix)=>{if(!values.length)return;main.append(E('div',title,'kid-group'));const list=E('div',undefined,'kid-clues');values.forEach((v,i)=>list.append(mark(prefix+'-'+i,v)));main.append(list)};
  if(p.ingredients){terms('Ingredients',p.ingredients,'ingredient');if(!p.recipe){terms('Contains',p.contains,'contains');terms(p.advisoryText?'Facility note':'May contain',p.advisory,'advisory')}}
  else{const list=E('div',undefined,'kid-clues');list.append(mark('missing','Ingredient list missing'));main.append(list)}
  const record=E('div',undefined,'kid-record'),lot=E('div',undefined,'kid-clues');record.append(E('span','Order record: '+p.receiptLot));lot.append(mark('lot','Item record: '+p.lot));record.append(lot);main.append(record);
 }
 const details=E('details',undefined,'kid-source');details.append(E('summary','Reference details'));const link=E('a',p.sourceName||'Published reference');link.href=p.source;link.target='_blank';link.rel='noopener noreferrer';details.append(link,E('p','Reference snapshot from Nov 26, 2026. Not food approval.'));
 if(p.advisoryText)details.append(E('p',p.advisoryText));if(p.extra)details.append(E('p',p.extra));
 details.append(E('p',p.recipe?'Check actual ingredients and preparation with an adult.':'A missing advisory does not prove absence of cross-contact.'));main.append(details);dlg.append(body);
 const foot=E('div',undefined,'kid-footer'),answers=E('div',undefined,'kid-answers');answers.hidden=!s.back;const status=E('p',s.answers[p.id]?'Checked! An adult decides.':'','kid-feedback');status.setAttribute('role','status');
 for(const [key,label] of Object.entries(kidLabels)){const b=B(label,()=>{
  if(!s.back||!s.seen.has(p.id)||s.answers[p.id])return;const correct=AQLabelCases.result(c,p);
  if(key!==correct){status.textContent='Not quite. '+kidHint(c,p,correct);return}
  if(!AQLabelCases.matchesClues(c,p,s.marks[p.id]||[])){status.textContent='Check the marked clues. Tap only the matching words or missing details.';return}
  s.answers[p.id]=key;render();dlg.querySelector('#aqd-next').focus({preventScroll:true})
 });b.dataset.answer=key;b.disabled=!s.back||!s.seen.has(p.id)||!!s.answers[p.id];answers.append(b)}
 const bottom=E('div',undefined,'kid-bottom');bottom.append(E('small',filed+'/'+c.products.length+' checked · Adult decides.'));
 const next=B(filed===c.products.length?'Review report →':'Next item →',()=>{if(Object.keys(s.answers).length===c.products.length){report();return}if(!s.answers[p.id])return;s.index=c.products.findIndex(q=>!s.answers[q.id]);s.back=false;render();focusTitle()});next.id='aqd-next';next.disabled=!s.answers[p.id]&&filed!==c.products.length;bottom.append(next);foot.append(answers,status,bottom);dlg.append(foot)
};
report=function(){
 const s=session;if(!s||Object.keys(s.answers).length!==s.c.products.length)return;
 dlg.className='aq21-kid';dlg.replaceChildren();dlg.append(kidHeader('Report ready','All items checked'));
 const card=E('div',undefined,'kid-report');card.append(E('p','Show your findings to the adult. Do not eat based on this practice.'));
 const list=E('ul');for(const p of s.c.products)list.append(E('li',p.name+' — '+kidLabels[s.answers[p.id]]));card.append(list);dlg.append(card);
 const foot=E('div',undefined,'kid-footer'),finish=B('Show the adult →',()=>{if(!session||room!==s.room||room.trace.graph.node!==s.node)return closeCase();session=null;closeCase();previousUse(s.object)});finish.id='aqd-submit';foot.append(finish);dlg.append(foot);focusTitle()
};
