const checks = [...document.querySelectorAll('.note input')];
function tally() {
  document.getElementById('count').textContent = checks.filter(input => input.checked).length + ' / ' + checks.length;
}
document.querySelector('.note').addEventListener('change', tally);
window.addEventListener('pageshow', tally);
const warning = document.getElementById('signing');
function reveal() {
  if (location.hash === '#signing') warning.open = true;
}
window.addEventListener('hashchange', reveal);
document.querySelector('a[href="#signing"]').addEventListener('click', () => warning.open = true);
reveal();

const panels = [...document.querySelectorAll('#tour details')];
const slides = [...document.querySelector('.gallery').children];
const video = document.querySelector('.gallery video');
panels.forEach((panel, index) => {
  panel.addEventListener('toggle', () => {
    if (!panel.open) return;
    panels.forEach(other => { if (other !== panel) other.open = false; });
    slides.forEach((slide, i) => slide.hidden = i !== index);
    if (video.hidden) video.pause();
    else if (!matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(() => {});
  });
});

(() => {
 const $=s=>document.querySelector(s);
 const desk=$('.mockDesk'), stack=$('.pile'), leaves=[...stack.querySelectorAll('.leaf')], back=$('.curlBack');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let index=0,sign=1,progress=0,goal=0,speed=0,frame=0,stamp=0,drag=null,wheelTimer=0,used=false;
 function stage(){
   for(let i=0;i<leaves.length;i++){
     const node=leaves[i],front=i===index;
     node.classList.toggle('active',front);
     node.classList.toggle('under',i===(index+sign+3)%3);
     node.setAttribute('aria-hidden',String(!front));
     node.style.clipPath='';node.style.transform='';node.style.filter='';
   }
   $('.flipNav output').textContent=(index+1)+' of 3';
   back.style.display='none';
 }
 // Clip a real sheet against an angled crease, then reflect the lifted part.
 function peel(){
   const w=stack.clientWidth,h=stack.clientHeight;
   const t=Math.max(0,Math.min(1,progress)),front=leaves[index],next=leaves[(index+3+sign)%3];
   const slope=.32+.38*Math.sin(t*Math.PI),edge=(1-t)*(w+h*slope);
   const rect=[[0,0],[w,0],[w,h],[0,h]],distance=([x,y])=>x+y*slope-edge;
   const path=points=>'polygon('+points.map(([x,y])=>(sign>0?x:w-x)+'px '+y+'px').join(',')+')';
   function cut(side){
     const out=[];
     for(let i=0;i<4;i++){
       const a=rect[i],b=rect[(i+1)%4],pa=distance(a)*side,pb=distance(b)*side;
       if(pa>=0)out.push(a);
       if((pa<0)!==(pb<0))out.push(a.map((n,k)=>n+(b[k]-n)*pa/(pa-pb)));
     }
     return out;
   }
   front.style.clipPath=path(cut(-1));
   next.style.transform='translate('+(3*(1-t))+'px,'+(6*(1-t))+'px) rotate('+(2*(1-t))+'deg)';
   next.style.filter='brightness('+(.84+.16*t)+')';
   back.style.display=t>.0001&&t<.9999?'block':'none';
   const fold=cut(1).map(p=>{
      const dist=1.87*distance(p)/(1+slope*slope);
      return [p[0]-dist,p[1]-dist*slope];
   });
   back.style.clipPath=path(fold);
   const a=90+Math.atan(slope)*180/Math.PI;
   const color=getComputedStyle(front).backgroundColor;
   back.style.background='linear-gradient('+(a*sign)+'deg,transparent '+(100*(1-t)-21)+'%,#1c223c36 '+(100*(1-t)-11)+'%,#ffffff45 '+(100*(1-t)-4)+'%,#0001 '+(100*(1-t))+'%),'+color;
 }
 function tick(now){
   const dt=Math.min(.035,(now-stamp)/1000||.016);stamp=now;
   const k=drag?520:220;
   for(let i=0;i<4;i++){
     speed+=((goal-progress)*k-speed*1.87*Math.sqrt(k))*dt/4;
     progress+=speed*dt/4;
   }
   if(reduced.matches||Math.abs(progress-goal)<.001&&Math.abs(speed)<.035){
     progress=goal;speed=frame=0;
     if(goal===1){index=(index+sign+3)%3;progress=goal=0;stage()}
     else if(!goal)stage();else peel();
     return;
   }
   peel();frame=requestAnimationFrame(tick);
 }
 function move(t){
   goal=Math.max(0,Math.min(1,t));
   if(!frame){stamp=performance.now();frame=requestAnimationFrame(tick)}
 }
 function start(dir){
   if(goal===1||drag)return false;
   clearTimeout(wheelTimer);
   if(dir!==sign&&progress>.01){move(0);return false}
   sign=dir;stage();return true;
 }
 function visible(show){
   desk.classList.toggle('folded',!show);
   $('#peek').setAttribute('aria-pressed',String(show));
   $('#peek').setAttribute('aria-label',show?'Hide notes':'Show notes');
   stack.inert=!show;
 }
 function turn(dir){used=true;visible(true);if(start(dir))move(1)}
 $('#flipNext').onclick=()=>turn(1);
 $('#flipBack').onclick=()=>turn(-1);
 $('#peek').onclick=()=>{used=true;visible(desk.classList.contains('folded'))};
 for(const button of document.querySelectorAll('[data-tone]'))button.onclick=()=>{
   used=true;desk.dataset.mode=button.dataset.tone;
   for(const b of document.querySelectorAll('[data-tone]'))b.setAttribute('aria-pressed',String(b===button));
 };
 stack.onkeydown=e=>{
   if(!['ArrowLeft','ArrowRight','Enter',' '].includes(e.key))return;
   e.preventDefault();turn(e.key==='ArrowLeft'?-1:1);
 };
 stack.onpointerdown=e=>{
   const r=stack.getBoundingClientRect();
   if(e.button!==0||!e.isPrimary||!start(e.clientX<r.left+r.width*.36?-1:1))return;
   used=true;stack.setPointerCapture(e.pointerId);
   drag={x:e.clientX,y:e.clientY,width:r.width,at:e.timeStamp,last:0,velocity:0};
 };
 stack.onpointermove=e=>{
   if(!drag||!e.isPrimary)return;
   const x=(drag.x-e.clientX)*sign,y=drag.y-e.clientY;
   const t=(x+.43*y)/drag.width;
   drag.velocity=(t-drag.last)/Math.max(8,e.timeStamp-drag.at);
   drag.last=t;drag.at=e.timeStamp;move(t);
 };
 stack.onpointerup=e=>{
   if(!drag||!e.isPrimary)return;
   const flick=e.timeStamp-drag.at<100?drag.velocity*95:0;
   const click=Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6;
   move(click||goal+flick>.45?1:0);drag=null;
 };
 stack.onlostpointercapture=()=>{if(drag){drag=null;move(0)}};
 stack.addEventListener('wheel',e=>{
   if(e.ctrlKey||e.clientY-stack.getBoundingClientRect().top>stack.clientHeight*.24||!e.deltaY)return;
   e.preventDefault();used=true;
   if(!start(Math.sign(e.deltaY)))return;
   move(goal+Math.min(1,Math.abs(e.deltaY)*(e.deltaMode?32:1)/180));
   wheelTimer=setTimeout(()=>move(goal>.4?1:0),140);
 },{passive:false});
 stage();
 if(!reduced.matches&&'IntersectionObserver' in window){
   const preview=new IntersectionObserver(entries=>{
     if(!entries[0].isIntersecting)return;
     preview.disconnect();setTimeout(()=>{if(!used&&start(1))move(1)},850);
   },{threshold:.75});
   preview.observe(stack);
 }
 const zoom=$('#zoomShot');
 for(const b of document.querySelectorAll('.snap'))b.onclick=()=>{
   const img=b.querySelector('img');
   zoom.querySelector('img').src=img.src;zoom.querySelector('img').alt=img.alt;
   zoom.querySelector('p').textContent=img.alt;zoom.showModal();
 };
 zoom.onclick=e=>{if(e.target===zoom)zoom.close()};
 const entries=[...document.querySelectorAll('#changes details')],more=$('#moreBuilds'),search=$('#findRelease');
 let all=false;
 function filter(){
   let count=0;const query=search.value.trim().toLowerCase();
   for(const item of entries){
     const match=!query||item.textContent.toLowerCase().includes(query);
     item.hidden=!match||(!all&&!query&&count>=5);
     if(match)count++;
   }
   $('.buildCount').textContent=!query?'':count===0?'No matching updates. Try “paper” or “reminders”.':count+' matching update'+(count===1?'':'s');
   more.hidden=!!query;more.textContent=all?'Show recent updates':'View all '+entries.length+' milestones';
 }
 search.oninput=filter;more.onclick=()=>{all=!all;filter();if(!all)$('#history').scrollIntoView()};
 function byHash(){
   const target=entries.find(entry=>'#'+entry.id===location.hash);
   if(!target)return;
   all=true;search.value='';filter();target.open=true;target.scrollIntoView();
 }
 filter();byHash();window.addEventListener('hashchange',byHash);
})();

// A self-contained example. The figures stay in the browser.
(()=>{
 const buttons=[...document.querySelectorAll('.tryChoices button')];
 const previews=document.querySelector('.tryView').children;
 buttons.forEach(button=>button.onclick=()=>{
   buttons.forEach((b,i)=>{
     const chosen=b===button;
     b.setAttribute('aria-pressed',String(chosen));
     document.getElementById(b.getAttribute('aria-controls')).hidden=!chosen;
     previews[i].hidden=!chosen;
   });
 });
 const inputs=[...document.querySelectorAll('.trySum input')];
 for(const input of inputs)input.oninput=()=>{
   const [a,b]=inputs.map(i=>i.valueAsNumber);
   document.querySelector('.trySum output').value=inputs.every(i=>i.validity.valid&&i.value!=='')?String(Math.round((a-b)*100)/100):'—';
 };
 let step=0;
 document.getElementById('tryNumber').onclick=e=>{
   step=(step+1)%3;
   document.getElementById('nextNumber').textContent=['│','3.  Sections│','3.  Sections\n4.  │'][step];
   e.currentTarget.textContent=['Type 3. and Space →','Press Enter →','Replay ↻'][step];
 };
})();
