const app={
 commands:[['MASTER YOURSELF.','Lead yourself first. Everything else follows.'],['BUILD YOUR FUTURE.','Your future is built by the standards you keep today.'],['PROTECT YOUR ENERGY.','Not every battle deserves your attention.'],['THE NEXT DECISION MATTERS.','One clear choice can change the direction of the day.'],['THE PAUSE IS POWER.','Response protects what reaction can damage.'],['DISCIPLINE CREATES FREEDOM.','Small promises kept become identity.'],['FOCUS ON WHAT MATTERS.','Attention is your most valuable asset.'],['OPERATE IN FLOW.','Align effort with purpose and move with intention.'],['BECOME THE PERSON YOUR FUTURE REQUIRES.','The next decision matters more than the last mistake.']],
 sets:[{morning:'PROTECT YOUR ENERGY.',midday:'THE NEXT DECISION MATTERS.',evening:'REFLECT. LEARN. REALIGN.'},{morning:'MASTER YOURSELF.',midday:'FOCUS ON WHAT MATTERS.',evening:'REST. RESET. RETURN.'},{morning:'CONTROL TODAY. COMMAND TOMORROW.',midday:'THE PAUSE IS POWER.',evening:'PROGRESS BEATS PERFECTION.'},{morning:'BUILD YOUR FUTURE.',midday:'SERVE THE MISSION.',evening:'STAY ON THE PATH.'}],
 reflections:[{cat:'SELF-MASTERY',t:'The Pause',b:'The pause is not weakness. It is self-command. In the space between emotion and action, you decide whether ego or wisdom leads.',p:['Name the emotion','Breathe before speaking','Choose the future over the moment'],q:'Where do I need more pause today?'},{cat:'DISCIPLINE',t:'Standards Over Moods',b:'Discipline is the decision to honor your future even when your current mood wants comfort.',p:['Keep one promise','Reduce one distraction','Finish one priority'],q:'Where did my mood try to negotiate with my standards?'},{cat:'PURPOSE',t:'Mission Leads Mood',b:'Purpose gives energy direction. When emotion gets loud, values become the compass.',p:['Name today’s mission','Remove one distraction','Take one aligned step'],q:'What matters most today?'},{cat:'RECOVERY',t:'Rebuilding Without Shame',b:'Recovery is proof that you are willing to become honest. The rebuilt version of you does not need to hate the old version. It needs to learn from it.',p:['Tell the truth to yourself','Release one shame story','Take one grounded action'],q:'What am I learning to forgive?'},{cat:'LEADERSHIP',t:'Lead Yourself First',b:'Strong leaders create stability, not fear. Leadership begins with regulating yourself before expecting others to trust your direction.',p:['Lower your tone','Listen fully','Choose clarity over control'],q:'How did my emotional state affect others today?'}],
 flows:{Reset:{seconds:60,t:'The Pressure Reset',o:'Pressure does not require panic. Let the body slow down before the mind decides what the moment means.',p:['Inhale slowly through the nose','Relax the jaw and shoulders','Choose one calm next action'],a:'I can pause before I respond.'},Focus:{seconds:180,t:'Return to Focus',o:'Attention is your most valuable asset. Bring it back to the one thing that matters now.',p:['Close one distraction','Name the priority','Work for one clean block'],a:'I focus on what matters.'},Recovery:{seconds:600,t:'Rebuild Calm',o:'You are not behind. You are rebuilding. Confidence returns when actions begin matching values again.',p:['Release yesterday for one minute','Name one honest step','Let that be enough'],a:'Small steps rebuild trust.'}},
 path:[['1','Master Yourself First','You cannot lead your life if you cannot lead yourself.',['Pause before reacting','Keep one private standard','Choose response over reaction']],['4','Protect Your Energy','Attention is your most valuable asset.',['Eliminate one distraction','Protect one priority','Create one moment of silence']],['5','Serve the Mission','Purpose over pride. Mission over mood. Direction over ego.',['Name the mission','Release the need to prove','Act with purpose']],['10','Focus on What Matters','Eliminate distractions and return to the priority that moves the future forward.',['Pick one priority','Close one loop','Move without noise']],['16','Operate in Flow','Align effort with purpose. Let focus, calm, and discipline work together.',['Breathe','Choose the next action','Move with intention']],['17','Stay on the Path','The journey never ends. Practice is the path.',['Return after distraction','Learn without shame','Take one honest step']]],
 shadows:['What am I giving attention to that no longer serves me?','Where did ego try to take the wheel today?','Where did I confuse control with strength?','What emotion did I avoid by becoming reactive?','What outcome do I need to release?','Where does ambition need more wisdom?']
};
let state=JSON.parse(localStorage.getItem('commandV9'))||{entries:[],favorites:[],ritual:{reflection:false,flow:false,path:false},reflectionIndex:0,pathIndex:0,setIndex:0,slot:'morning',scene:'journey',flowMode:'Reset',used:{commands:[],shadows:[]}};
let timer=null,timerRemaining=60,currentText='PROTECT YOUR ENERGY.';
const $=id=>document.getElementById(id); function save(){localStorage.setItem('commandV9',JSON.stringify(state))} function setText(id,v){const e=$(id); if(e)e.textContent=v}
function enterApp(){ $('launch')?.classList.add('hide') } setTimeout(()=>{$('launch')?.classList.add('soft-ready')},800);
function showScreen(id){document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active')); $(id)?.classList.add('active'); document.querySelectorAll('.nav').forEach(n=>n.classList.remove('active')); [...document.querySelectorAll('.nav')].find(n=>n.getAttribute('onclick')?.includes(`'${id}'`))?.classList.add('active'); if(id==='signatures')drawWallpaper(); updateProgress()}
function openModal(t,b){setText('modalTitle',t);setText('modalBody',b);$('modal').classList.add('show')} function closeModal(){$('modal').classList.remove('show')}
function pick(key,list){state.used[key]=state.used[key]||[]; if(state.used[key].length>=list.length)state.used[key]=[]; const a=list.map((_,i)=>i).filter(i=>!state.used[key].includes(i)); const idx=a[Math.floor(Math.random()*a.length)]; state.used[key].push(idx); save(); return list[idx]}
function rotation(){const h=new Date().getHours(); if(h<12)return{slot:'morning',label:'Morning Command',next:'Next rotation 12:00 PM',thought:'Start with intention.'}; if(h<20)return{slot:'midday',label:'Midday Command',next:'Next rotation 8:00 PM',thought:'Return to what matters.'}; return{slot:'evening',label:'Evening Command',next:'Next rotation 6:00 AM',thought:'Close the day with honesty.'}}
function syncRotation(){const r=rotation(),set=app.sets[state.setIndex%app.sets.length]; currentText=set[r.slot]; setText('rotationLabel',r.label); setText('nextRotation',r.next); setText('activeCommand',currentText); setText('activeThought',r.thought); setText('miniPoster',currentText.replaceAll(' ', '\n'))}
function newCommand(){const c=pick('commands',app.commands); currentText=c[0]; setText('activeCommand',c[0]); setText('activeThought',c[1]); drawWallpaper()}
function generateSet(){state.setIndex=(state.setIndex+1)%app.sets.length; save(); updateStudio(); syncRotation(); drawWallpaper()}
function selectSlot(slot){state.slot=slot; save(); document.querySelectorAll('.period-tabs button').forEach(b=>b.classList.toggle('active',b.dataset.slot===slot)); updateStudio(); drawWallpaper()}
function selectScene(scene){state.scene=scene; save(); document.querySelectorAll('.scene-tabs button').forEach(b=>b.classList.toggle('active',b.dataset.scene===scene)); drawWallpaper()}
function updateStudio(){const set=app.sets[state.setIndex%app.sets.length],slot=state.slot; currentText=set[slot]; const titles={morning:'MORNING COMMAND',midday:'MIDDAY COMMAND',evening:'EVENING COMMAND'}; const subs={morning:'Start with intention before the day owns your attention.',midday:'Return to the next clear decision.',evening:'Close the day with reflection, not regret.'}; setText('studioPeriod',titles[slot]); setText('studioTitle',currentText); setText('studioSubtitle',subs[slot])}
function renderReflection(){const r=app.reflections[state.reflectionIndex]; setText('reflectionCategory',r.cat); setText('reflectionTitle',r.t); setText('reflectionBody',r.b); setText('reflectionPrompt',r.q); $('reflectionPractice').innerHTML=r.p.map(x=>`<li>${x}</li>`).join('')}
function nextReflection(){state.reflectionIndex=(state.reflectionIndex+1)%app.reflections.length; save(); renderReflection()} function completeReflection(){state.ritual.reflection=true; saveJournal(false); updateProgress(); openModal('Reflection Complete','One honest reflection completed.')} function saveJournal(show=true){const t=$('journalText').value.trim(); if(t){state.entries.unshift({text:t,date:new Date().toLocaleString()}); $('journalText').value=''} save(); renderEntries(); if(show)openModal('Saved','Journal saved.')} function renderEntries(){const e=$('entries'); if(!e)return; e.innerHTML=state.entries.slice(0,8).map(x=>`<div class="entry"><small>${x.date}</small><br>${x.text}</div>`).join('')||'<p>No reflections saved yet.</p>'}
function setFlow(mode){state.flowMode=mode; save(); document.querySelectorAll('.mode-switch button').forEach(b=>b.classList.toggle('active',b.dataset.mode===mode)); renderFlow()} function renderFlow(){const f=app.flows[state.flowMode]; timerRemaining=f.seconds; setText('flowCategory',state.flowMode.toUpperCase()); setText('flowTitle',f.t); setText('flowOpening',f.o); setText('timerText',fmt(f.seconds)); setText('flowAffirmation',f.a); $('flowPrompts').innerHTML=f.p.map(x=>`<li>${x}</li>`).join('')} function nextFlow(){const m=Object.keys(app.flows),i=m.indexOf(state.flowMode); setFlow(m[(i+1)%m.length])} function fmt(s){return s<60?`${s} seconds`:`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`} function startFlowTimer(){if(timer)clearInterval(timer); const f=app.flows[state.flowMode]; timerRemaining=f.seconds; $('breathOrb').classList.add('active'); timer=setInterval(()=>{timerRemaining--; setText('timerText',fmt(timerRemaining)); if(timerRemaining<=0){clearInterval(timer); timer=null; $('breathOrb').classList.remove('active'); state.ritual.flow=true; save(); updateProgress(); openModal('Flow Complete','Your nervous system learns through repetition.')}},1000)}
function renderPath(){const p=app.path[state.pathIndex]; setText('pathNumber',p[0]); setText('pathTitle',p[1]); setText('pathText',p[2]); $('pathPractice').innerHTML=p[3].map(x=>`<li>${x}</li>`).join('')} function nextPath(){state.pathIndex=(state.pathIndex+1)%app.path.length; save(); renderPath()} function completePath(){state.ritual.path=true; save(); updateProgress(); openModal('Path Complete','Stay on the path.')} function newShadow(){setText('shadowPrompt',pick('shadows',app.shadows))}
function updateProgress(){const done=Object.values(state.ritual).filter(Boolean).length,pct=Math.round(done/3*100); setText('ritualPercent',pct+'%'); setText('reflectStatus',state.ritual.reflection?'Complete':'One prompt'); setText('flowStatus',state.ritual.flow?'Complete':'60 seconds'); setText('pathStatus',state.ritual.path?'Complete':'Stay on the path'); const r=$('ritualRing'); if(r)r.style.background=`conic-gradient(var(--gold2) ${pct}%, #262626 0)`} function resetToday(){state.ritual={reflection:false,flow:false,path:false}; save(); updateProgress(); openModal('Reset','Daily practice reset.')}
const PRODUCTS={command_flow_monthly:{title:'Flow Path',entitlement:'flow'},command_mastery_yearly:{title:'Mastery Path',entitlement:'mastery'},command_founder_lifetime:{title:'Founder Path',entitlement:'founder'}}; function updatePurchaseStatus(){const e=$('purchaseStatus'); if(e)e.textContent=({foundation:'Foundation Path active.',flow:'Flow Path active.',mastery:'Mastery Path active.',founder:'Founder Path active.'}[localStorage.getItem('commandEntitlement')||'foundation'])} function activateFoundationPath(){localStorage.setItem('commandEntitlement','foundation'); updatePurchaseStatus(); openModal('Foundation Active','Foundation Path active.')} async function purchasePath(id){const p=PRODUCTS[id]; if(window.CommandIAP?.purchase){const r=await window.CommandIAP.purchase(id); if(r?.success)localStorage.setItem('commandEntitlement',p.entitlement)} else openModal('Apple Purchase Required',p.title+' must be connected to StoreKit in Xcode. Product ID: '+id); updatePurchaseStatus()} async function restorePurchases(){openModal('Restore Purchases','Restore becomes fully active after StoreKit bridge is connected in Xcode.')} function openSupportEmail(){location.href='mailto:commandappofficial@gmail.com?subject=COMMAND%20Support'}
function sceneImage(){return{
  journey:'COMMAND_Journey.png',
  discipline:'COMMAND_Discipline.png',
  courage:'COMMAND_Courage.png',
  legacy:'COMMAND_Legacy_Solitude.png',
  perspective:'COMMAND_Perspective.png',
  recovery:'COMMAND_Recovery.png',
  calm:'COMMAND_Calm.png',
  storm:'flexcity.jpeg',
  summit:'image.jpeg'
}[state.scene]||null}
function coverAtmosphere(ctx,img,w,h){
  ctx.save();
  ctx.filter='blur(15px) brightness(0.38) saturate(0.78) contrast(1.05)';
  const r=Math.max(w/img.width,h/img.height)*1.18,nw=img.width*r,nh=img.height*r;
  ctx.drawImage(img,(w-nw)/2,(h-nh)/2,nw,nh);
  ctx.restore();
}
function paintObsidian(ctx,w,h){
  const g=ctx.createLinearGradient(0,0,0,h);
  const scene=state.scene||'obsidian';
  if(scene==='discipline' || scene==='courage'){
    g.addColorStop(0,'#14090a'); g.addColorStop(.42,'#050505'); g.addColorStop(1,'#000');
  } else {
    g.addColorStop(0,'#171717'); g.addColorStop(.52,'#050505'); g.addColorStop(1,'#000');
  }
  ctx.fillStyle=g; ctx.fillRect(0,0,w,h);
  const rg=ctx.createRadialGradient(w*.5,h*.22,10,w*.5,h*.22,h*.72);
  rg.addColorStop(0, scene==='flex'?'rgba(143,18,24,.24)':'rgba(213,173,92,.16)');
  rg.addColorStop(.45,'rgba(213,173,92,.05)');
  rg.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle=rg; ctx.fillRect(0,0,w,h);
}
function drawWallpaper(){
  const c=$('wallpaperCanvas'); if(!c)return;
  const ctx=c.getContext('2d'),w=c.width,h=c.height,imgSrc=sceneImage();
  const finish=()=>{
    // Heavy cinematic grade: background is mood only, never readable text.
    let grd=ctx.createLinearGradient(0,0,0,h);
    grd.addColorStop(0,'rgba(0,0,0,.62)');
    grd.addColorStop(.38,'rgba(0,0,0,.72)');
    grd.addColorStop(1,'rgba(0,0,0,.94)');
    ctx.fillStyle=grd;ctx.fillRect(0,0,w,h);
    let v=ctx.createRadialGradient(w/2,h*.44,h*.06,w/2,h*.44,h*.78);
    v.addColorStop(0,'rgba(0,0,0,.06)');v.addColorStop(.42,'rgba(0,0,0,.38)');v.addColorStop(1,'rgba(0,0,0,.84)');
    ctx.fillStyle=v;ctx.fillRect(0,0,w,h);
    ctx.textAlign='center';
    ctx.fillStyle='rgba(255,255,255,.82)';ctx.font='500 54px -apple-system,Arial';ctx.fillText(lockTime(),w/2,250);
    ctx.fillStyle='rgba(255,255,255,.56)';ctx.font='500 28px -apple-system,Arial';ctx.fillText(lockDate(),w/2,298);
    const logo=new Image();
    logo.onload=()=>{ctx.drawImage(logo,w/2-82,396,164,164);drawText(ctx,w,h,currentText)};
    logo.onerror=()=>drawText(ctx,w,h,currentText);
    logo.src='command_logo.png';
  };
  if(imgSrc){const im=new Image();im.onload=()=>{coverAtmosphere(ctx,im,w,h);finish()}; im.onerror=()=>{paintObsidian(ctx,w,h);finish()}; im.src=imgSrc}
  else{paintObsidian(ctx,w,h);finish()}
}
function drawText(ctx,w,h,text){ctx.fillStyle='rgba(243,215,154,.96)';ctx.font='700 38px Georgia,serif';ctx.fillText('COMMAND',w/2,630);ctx.fillStyle='rgba(255,255,255,.96)';ctx.font='700 96px Georgia,serif';let y=960;lines(text,15).forEach(line=>{ctx.fillText(line,w/2,y);y+=116});ctx.strokeStyle='rgba(243,215,154,.58)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(w/2-150,h-485);ctx.lineTo(w/2+150,h-485);ctx.stroke();ctx.fillStyle='rgba(243,215,154,.92)';ctx.font='800 28px -apple-system,Arial';ctx.fillText((state.slot||'morning').toUpperCase()+' COMMAND',w/2,h-430);ctx.fillStyle='rgba(255,255,255,.72)';ctx.font='500 34px -apple-system,Arial';ctx.fillText('Master Yourself. Build Your Future.',w/2,h-356);ctx.fillStyle='rgba(243,215,154,.58)';ctx.font='500 24px Georgia,serif';ctx.fillText('COMMAND • THE 17 PATH',w/2,h-266)}
function lines(text,max){let out=[],line='';String(text).split(' ').forEach(w=>{if((line+' '+w).trim().length>max&&line){out.push(line.trim());line=w}else line=(line+' '+w).trim()}); if(line)out.push(line); return out.slice(0,4)} function lockTime(){const d=new Date();let h=d.getHours()%12||12;return `${h}:${String(d.getMinutes()).padStart(2,'0')}`} function lockDate(){return new Date().toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'})}
function enterPreview(){drawWallpaper();const a=$('wallpaperCanvas'),b=$('previewCanvas');b.getContext('2d').drawImage(a,0,0,b.width,b.height);$('preview').classList.add('show')} function exitPreview(){$('preview').classList.remove('show')} function downloadWallpaper(){drawWallpaper();const a=document.createElement('a');a.download=`COMMAND-${state.slot}-signature.png`;a.href=$('wallpaperCanvas').toDataURL('image/png');a.click()} function downloadAll(){const set=app.sets[state.setIndex%app.sets.length];['morning','midday','evening'].forEach((slot,i)=>setTimeout(()=>{state.slot=slot;currentText=set[slot];drawWallpaper();const a=document.createElement('a');a.download=`COMMAND-${slot}-signature.png`;a.href=$('wallpaperCanvas').toDataURL('image/png');a.click()},i*350))}
function init(){syncRotation();updateStudio();renderReflection();renderFlow();renderPath();newShadow();renderEntries();updateProgress();updatePurchaseStatus();drawWallpaper();setInterval(()=>{syncRotation();drawWallpaper()},60000)} init();
