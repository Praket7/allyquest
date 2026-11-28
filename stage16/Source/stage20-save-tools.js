/* Stage 20: offline progress backup and guarded restore, inside existing Settings.
   No remote accounts, new save key or change to the gameplay/content engine. */
if(compiledPack.worlds?.length===12){
 const priorSettings20=showSettings;
 const validHeroes20=new Set(['ethan','maya','leo','ari',...Object.keys(compiledPack.worldCharacters||{})]);
 const savedKey20='allyquest.welcome.five.v1',prefsKey20='allyquest.five.preferences.v1';
 const style20=document.createElement('style');style20.textContent=`
 #overlay .aq20-save{margin-top:16px;border-top:1px solid #877f7066;padding-top:12px;display:grid;gap:9px}
 #overlay .aq20-save h3{font:700 17px/1.2 system-ui;margin:0}
 #overlay .aq20-save p{font:500 13px/1.4 system-ui;margin:0;max-width:56ch}
 #overlay .aq20-save-actions{display:flex;gap:8px;flex-wrap:wrap}
 #overlay .aq20-save-actions button{min-height:44px;min-width:130px;border-radius:7px;border:1px solid #b2a37e;background:#fff1d5;color:#3a3027;font:700 13px system-ui;padding:8px 13px;cursor:pointer}
 #overlay .aq20-save-actions button:focus-visible{outline:3px solid #4f98bd;outline-offset:3px}
 #overlay .aq20-save-status{min-height:1.35em;color:#fff1d5}
 #overlay .aq20-save input[type=file]{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}
 `;document.head.append(style20);
 function checkedBackup20(data){
  if(!data||data.app!=='AllyQuest'||data.version!==1||typeof data.progress!=='object'||!data.progress||Array.isArray(data.progress))throw Error('This file is not an Ally Quest progress backup.');
  const stored=data.progress.completed;
  if(!stored||typeof stored!=='object'||Array.isArray(stored))throw Error('The backup is missing completed adventures.');
  const completed={};let count=0;
  for(const level of LEVELS){
   const value=stored[level.id];
   if(!value||value.complete!==true)break;
   if(!Number.isInteger(value.stars)||value.stars<0||value.stars>5)throw Error('A completed adventure has invalid stars.');
   const record={complete:true,stars:value.stars};
   if(value.bestTime!==undefined){
    if(typeof value.bestTime!=='number'||!Number.isFinite(value.bestTime)||value.bestTime<0)throw Error('A completed adventure has invalid timing data.');
    record.bestTime=value.bestTime;
   }
   if(value.plays!==undefined){
    if(!Number.isInteger(value.plays)||value.plays<0)throw Error('A completed adventure has invalid replay data.');
    record.plays=value.plays;
   }
   if(value.badges!==undefined){
    if(!Array.isArray(value.badges)||value.badges.length>30||value.badges.some(b=>typeof b!=='string'||b.length>80))throw Error('A completed adventure has invalid badge data.');
    record.badges=[...value.badges];
   }
   completed[level.id]=record;count++;
  }
  if(Object.keys(stored).some(id=>stored[id]?.complete===true&&!Object.hasOwn(completed,id)))throw Error('The backup contains completed adventures outside the earned route.');
  const selected=validHeroes20.has(data.progress.selected)?data.progress.selected:'ethan';
  const totalStars=Object.values(completed).reduce((n,x)=>n+x.stars,0);
  const unlocked=Math.min(LEVELS.length,count+1);
  const restored={unlocked,completed,selected,totalStars};
  const p=data.preferences;
  const prefs=p&&typeof p==='object'&&!Array.isArray(p)?{
   mute:p.mute===true,reducedMotion:p.reducedMotion===true,largeControls:p.largeControls===true
  }:null;
  return {restored,prefs,count};
 }
 showSettings=function(...args){
  priorSettings20(...args);
  const panel=$('#overlay .panel');if(!panel||panel.querySelector('.aq20-save'))return;
  const section=el('section','aq20-save');section.setAttribute('aria-label','Save backup and recovery');
  section.innerHTML='<h3>Keep your progress</h3><p>Save a copy to this device or restore one later. No account or upload is needed. Restoring replaces the current progress on this device.</p><div class="aq20-save-actions"><button type="button" data-aq20-export>Back up progress</button><button type="button" data-aq20-import>Restore backup</button></div><input hidden data-aq20-file type="file" accept="application/json,.json" aria-label="Choose Ally Quest backup"><p class="aq20-save-status" role="status" aria-live="polite"></p>';
  panel.querySelector('.panel-buttons')?.before(section);
  const status=section.querySelector('.aq20-save-status');
  const buttons=section.querySelector('.aq20-save-actions');
  const exportButton=section.querySelector('[data-aq20-export]'),importButton=section.querySelector('[data-aq20-import]'),input=section.querySelector('[data-aq20-file]');
  exportButton.onclick=()=>{
   const doc={app:'AllyQuest',version:1,createdAt:new Date().toISOString(),progress:JSON.parse(JSON.stringify(progress)),preferences:{mute:preferences.mute===true,reducedMotion:preferences.reducedMotion===true,largeControls:preferences.largeControls===true}};
   const blob=new Blob([JSON.stringify(doc,null,2)+'\n'],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');
   a.href=url;a.download='AllyQuest-progress.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
   status.textContent='Backup downloaded. Keep the file somewhere you can find it.';
  };
  importButton.onclick=()=>input.click();
  input.onchange=async()=>{
   const file=input.files?.[0];if(!file)return;
   try{
    if(file.size>1024*1024)throw Error('Backup is too large.');
    const candidate=checkedBackup20(JSON.parse(await file.text()));
    const confirmButton=el('button','','Confirm restore'),cancelButton=el('button','','Cancel');
    confirmButton.type=cancelButton.type='button';
    status.textContent='Restore '+candidate.count+' completed adventures? Current progress will be replaced.';
    buttons.replaceChildren(confirmButton,cancelButton);confirmButton.focus();
    cancelButton.onclick=()=>{buttons.replaceChildren(exportButton,importButton);input.value='';status.textContent='Restore cancelled.';importButton.focus();};
    confirmButton.onclick=()=>{
     let previousSave,previousPrefs,changed=false;
     try{
      previousSave=localStorage.getItem(savedKey20);previousPrefs=localStorage.getItem(prefsKey20);
      if(candidate.prefs)localStorage.setItem(prefsKey20,JSON.stringify(candidate.prefs));
      changed=true;
      localStorage.setItem(savedKey20,JSON.stringify(candidate.restored));
      location.reload();
     }catch{
      if(changed){try{for(const [k,v] of [[savedKey20,previousSave],[prefsKey20,previousPrefs]]){if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}}catch{}}
      status.textContent='Could not restore. Check browser storage and try again.';
     }
    };
   }catch(error){input.value='';status.textContent=error.message||'Backup could not be read.';importButton.focus();}
  };
 };
}
