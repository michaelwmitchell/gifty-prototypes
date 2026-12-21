  /* ================= drawer, tabs, deep links, comments ================= */
  var rail=document.getElementById('rail'),tabBtn=document.getElementById('tab');
  function setDrawer(o){rail.classList.toggle('open',o);document.body.classList.toggle('dock',o&&!isNarrow());tabBtn.setAttribute('aria-expanded',o);tabBtn.setAttribute('aria-label',o?'Close controls':'Open controls');setTimeout(fit,340)}
  tabBtn.addEventListener('click',function(){setDrawer(!rail.classList.contains('open'))});
  function showTab(n){var l=n==='list';document.getElementById('t-list').setAttribute('aria-selected',l);document.getElementById('t-anim').setAttribute('aria-selected',!l);document.getElementById('p-list').hidden=!l;document.getElementById('p-anim').hidden=l}
  document.getElementById('t-list').addEventListener('click',function(){showTab('list')});
  document.getElementById('t-anim').addEventListener('click',function(){showTab('anim')});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(!cpop.hidden)openComments(false);else if(isNarrow())setDrawer(false)}});
  if(narrowMq&&narrowMq.addEventListener)narrowMq.addEventListener('change',function(){setDrawer(!isNarrow());render()});
  document.addEventListener('visibilitychange',function(){hidden=document.hidden});
  window.addEventListener('resize',fit);
  (function(){var m=/^#(send|recv|menu|exp)\/(\w+)/.exec(location.hash||'');if(m&&findEnt(m[1],m[2])){state.flow=m[1];state.id=m[2]}else{state.flow='send';state.id='S01b'}})();
  setDrawer(!isNarrow());

  /* comments: saved on this device, and posted to a Google Sheet when GIFTY_PROTOTYPES.commentsUrl is set (see apps-script/) */
  var cpop=document.getElementById('cpop'),cfab=document.getElementById('cfab'),cst=document.getElementById('cst'),CK='gifty_comments_v1',CFG=window.GIFTY_PROTOTYPES||{},memC=[];
  function cLoad(){try{return JSON.parse(localStorage.getItem(CK)||'[]')}catch(e){return memC}}
  function cSave(a){memC=a;try{localStorage.setItem(CK,JSON.stringify(a))}catch(e){}}
  function cCount(flow,id){return cLoad().filter(function(r){return r.flow===flow&&r.screenId===id}).length}
  var pin=null;
  function clearPin(){pin=null;var m=document.getElementById('pinmk');if(m)m.remove();var o=document.getElementById('pinov');if(o)o.remove();document.getElementById('cpst').textContent='';document.getElementById('cpin').textContent='Pin to a spot on the screen'}
  function setTarget(){var e=curEnt();if(pin&&(pin.id!==e.id||pin.bp!==state.bp))clearPin();document.getElementById('cph').textContent='Comment on '+e.id+' · '+e.name;cst.textContent=''}
  function openComments(force){var o=force?true:cpop.hidden;cpop.hidden=!o;cfab.setAttribute('aria-expanded',o);
    if(o){setTarget();var n=document.getElementById('cn');try{if(!n.value)n.value=localStorage.getItem('gifty_cname')||''}catch(e){}setTimeout(function(){document.getElementById('cc').focus()},60)}}
  cfab.addEventListener('click',function(){openComments(false)});
  function closeComments(){if(!cpop.hidden){cpop.hidden=true;cfab.setAttribute('aria-expanded',false)}}
  document.getElementById('cx').addEventListener('click',closeComments);
  /* pin mode: tap the screen to attach the comment to a spot (stored in Figma px from the frame's top-left) */
  document.getElementById('cpin').addEventListener('click',function(){var st=document.getElementById('stage');closeComments();clearPin();
    var o=document.createElement('div');o.id='pinov';st.appendChild(o);toast('Tap the spot you mean. Esc to cancel.');
    function cancel(){var x=document.getElementById('pinov');if(x)x.remove();openComments(true)}
    o.addEventListener('pointerdown',function(e){e.stopPropagation()});
    o.addEventListener('click',function(e){e.stopPropagation();var r=st.getBoundingClientRect(),f=r.width/(BPS[state.bp]||BPS.mobile).W,x=(e.clientX-r.left)/f,y=(e.clientY-r.top)/f,ent=curEnt();
      pin={id:ent.id,bp:state.bp,x:Math.round(x*10)/10,y:Math.round(y*10)/10};o.remove();
      var m=document.createElement('div');m.id='pinmk';m.style.left=(e.clientX-r.left)+'px';m.style.top=(e.clientY-r.top)+'px';st.appendChild(m);
      document.getElementById('cpst').textContent='Pinned at '+Math.round(x)+', '+Math.round(y);document.getElementById('cpin').textContent='Move the pin';openComments(true)});
    document.addEventListener('keydown',function k(e){if(e.key==='Escape'&&document.getElementById('pinov')){document.removeEventListener('keydown',k);cancel()}})});
  document.addEventListener('pointerdown',function(e){if(!cpop.hidden&&!e.target.closest('#cpop,#cfab'))closeComments()},true);
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeComments()});
  function trySync(show){var url=CFG.commentsUrl,a=cLoad(),todo=a.filter(function(r){return !r.sent});
    if(!todo.length){if(show)cst.textContent='Saved.';return}
    if(!url){if(show)cst.textContent='Saved on this device. Sheet sync is not set up yet.';return}
    var left=todo.length;
    todo.forEach(function(r){fetch(url,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(r)}).then(function(){r.sent=true;cSave(a);left--;if(show&&left===0)cst.textContent='Saved and sent to the Sheet.'}).catch(function(){if(show)cst.textContent='Saved on this device. Could not reach the Sheet.'})})}
  document.getElementById('cs-send').addEventListener('click',function(){var ent=curEnt(),txt=document.getElementById('cc').value.trim();
    if(!txt){cst.textContent='Write a comment first.';return}
    var nm=document.getElementById('cn').value.trim();try{localStorage.setItem('gifty_cname',nm)}catch(e){}
    var row={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),ts:new Date().toISOString(),flow:state.flow,screenId:ent.id,screenName:ent.name,figmaNode:ent.node||'',breakpoint:state.bp,occasion:state.occName,amount:state.amt,name:nm,type:document.getElementById('ct').value,comment:txt,page:location.href.split('#')[0],pinX:(pin&&pin.id===ent.id&&pin.bp===state.bp)?pin.x:'',pinY:(pin&&pin.id===ent.id&&pin.bp===state.bp)?pin.y:'',sent:false};
    var a=cLoad();a.push(row);cSave(a);document.getElementById('cc').value='';clearPin();buildList();trySync(true);setTimeout(closeComments,900);toast('Comment saved')});
  document.getElementById('csync').addEventListener('click',function(){trySync(true)});
  function csvAll(){var cols=['ts','flow','screenId','screenName','figmaNode','breakpoint','occasion','amount','name','type','comment','page','pinX','pinY'],a=cLoad();
    return [cols.join(',')].concat(a.map(function(r){return cols.map(function(c){return '"'+String(r[c]==null?'':r[c]).replace(/"/g,'""')+'"'}).join(',')})).join('\n')}
  document.getElementById('cexp').addEventListener('click',function(){var t=csvAll();
    function fb(){var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(e){}ta.remove();toast('Comments copied as CSV.')}
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){toast('Comments copied as CSV.')},fb);else fb()});

  /* asset dock: live drag, fling with momentum, spring snap, tap a card to bring it to the centre, glides back to Bitcoin */
  var DKP=[0],DKS=[124,96,72,72,64,64,56,56,48,48,48,48,48,48,48];(function(){for(var k=1;k<14;k++)DKP[k]=DKP[k-1]+DKS[k-1]/2+10+DKS[k]/2})();
  function dkX(d){var s=d<0?-1:1,a=Math.abs(d),k=Math.min(12,Math.floor(a)),f=a-k;return s*(DKP[k]+(DKP[k+1]-DKP[k])*f)}
  function dkS(d){var a=Math.min(12,Math.abs(d)),k=Math.floor(a),f=a-k;return DKS[k]+(DKS[k+1]-DKS[k])*f}
  function initDock(){var box=document.querySelector('[data-dock]');if(!box||box._ok)return;box._ok=1;
    var cards=[].slice.call(box.querySelectorAll('.dk2')),sel=box.dataset.sel==='1',SWd=+box.dataset.sw||390,UNIT=100;
    var START=+box.dataset.start||0,p=START,v=0,T=START,drag=0,x0=0,p0=0,moved=0,raf=0,last=0,hist=[],idle=0,lastR=0,pid=-1,cap=0;
    function draw(){var cx=SWd/2;cards.forEach(function(el){var u=(+el.dataset.i)+6*(+el.dataset.c),d=((u-p+9)%18+18)%18-9,ad=Math.abs(d);
        if(ad>8.4){el.style.display='none';return}el.style.display='';
        var sz=dkS(d),vb=el.children[0],vs=el.children[1],ob=Math.max(0,1-ad*2),os=Math.min(1,ad*2.2),lift=drag&&ad<.5?1.03:1;
        el.style.transform='translate('+(cx+dkX(d)-62).toFixed(2)+'px,0)';el.style.zIndex=String(100-Math.round(ad*10));
        el.style.opacity=ad>7.4?String(Math.max(0,(8.4-ad))):'1';
        vb.style.transform='scale('+(sz/124*lift).toFixed(4)+')';vb.style.opacity=ob.toFixed(3);vs.style.transform='scale('+(sz/96*lift).toFixed(4)+')';vs.style.opacity=os.toFixed(3);
        vb.style.pointerEvents=ob>.5?'auto':'none';vs.style.pointerEvents=ob>.5?'none':'auto'});
      var r=Math.round(p);if(r!==lastR){lastR=r;try{navigator.vibrate&&navigator.vibrate(6)}catch(e){}}}
    function alive(){return document.body.contains(box)}
    function tick(t){if(!alive()){raf=0;return}var dt=Math.min(.032,(t-last)/1000||.016);last=t;
      if(!drag){var K=210,D=2*Math.sqrt(K)*.78;v+=((T-p)*K-v*D)*dt;p+=v*dt;
        if(Math.abs(T-p)<.0015&&Math.abs(v)<.02){p=T;v=0;draw();raf=0;settled();return}}
      draw();raf=requestAnimationFrame(tick)}
    function run(){if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}}
    function settled(){clearTimeout(idle);if(!sel)return;var ci=((Math.round(p)%6)+6)%6,cc=cards.filter(function(c){return +c.dataset.i===ci})[0];if(cc&&cc.dataset.k!==(state.asset||'btc')&&window.__pickAsset){window.__pickAsset(cc.dataset.k);return}var home=START+Math.round((p-START)/6)*6;if(home!==Math.round(p))idle=setTimeout(function(){if(alive()&&!drag){T=home;run()}},1700)}
    function glideTo(n){clearTimeout(idle);T=n;run()}
    box.addEventListener('pointerdown',function(e){if(e.button>0)return;clearTimeout(idle);drag=1;moved=0;x0=e.clientX;p0=p;v=0;hist=[[performance.now(),e.clientX]];pid=e.pointerId;cap=0;run()});
    box.addEventListener('pointermove',function(e){if(!drag)return;var dx=(e.clientX-x0)/SC;moved=Math.max(moved,Math.abs(dx));if(moved>5){if(!cap){cap=1;try{box.setPointerCapture(pid)}catch(er){}}p=p0-dx/UNIT;hist.push([performance.now(),e.clientX]);if(hist.length>6)hist.shift()}});
    function end(e){if(!drag)return;drag=0;try{box.releasePointerCapture(pid)}catch(er){}
      if(moved<=5){var el=e&&e.target&&e.target.closest?e.target.closest('.dk2'):null;
        if(el){var u=(+el.dataset.i)+6*(+el.dataset.c),d=Math.round(((u-p+9)%18+18)%18-9);if(d!==0){state._dd=Date.now();glideTo(Math.round(p)+d);return}}
        T=Math.round(p);run();return}
      state._dd=Date.now();var h0=hist[0],h1=hist[hist.length-1],vel=0;if(h1&&h0&&h1[0]>h0[0])vel=-((h1[1]-h0[1])/SC/UNIT)/((h1[0]-h0[0])/1000);
      vel=Math.max(-14,Math.min(14,vel));v=vel;T=Math.round(p+vel*.2);T=Math.max(Math.round(p)-6,Math.min(Math.round(p)+6,T));run()}
    box.addEventListener('pointerup',end);box.addEventListener('pointercancel',end);
    draw();settled()}
  window.initDock=initDock;try{initDock()}catch(e){console.error(e)}
  document.addEventListener('click',function(e){if(Date.now()-(state._dd||0)<350&&e.target.closest&&e.target.closest('[data-dock]')){e.stopPropagation();e.preventDefault()}},true);

/* floating main button (phones only). Turn off: drawer > Floating button > Off, or set FLOAT_CTA=false */
var FLOAT_CTA=true;
(function(){
  try{var sv=localStorage.getItem('gp_float');state.fl=sv==='1'?1:0}catch(e){state.fl=0}
  var grp=[],shift=0,raf=0;
  function clear(){grp.forEach(function(e){e.style.transform='';e.style.boxShadow=e.dataset.fsh||'';e.style.zIndex='';delete e.dataset.fsh});grp=[];shift=0}
  function dark(e){var c=getComputedStyle(e).backgroundColor,m=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(c);return !!m&&(m[4]===undefined||+m[4]>.5)&&+m[1]<70&&+m[2]<70&&+m[3]<70}
  function group(scr,R){var t=3*SC,g=[];
    scr.querySelectorAll('*').forEach(function(e){var q=e.getBoundingClientRect();
      if(q.width&&q.left>=R.left-t&&q.right<=R.right+t&&q.top>=R.top-t&&q.bottom<=R.bottom+t)g.push(e)});
    return g.filter(function(e){var p=e.parentElement;while(p&&p!==scr){if(g.indexOf(p)>-1)return false;p=p.parentElement}return true})}
  function pick(){
    var scr=document.querySelector('.scr');if(!scr)return null;var sr=scr.getBoundingClientRect(),c=[];
    scr.querySelectorAll('[data-act]').forEach(function(e){
      var r=e.getBoundingClientRect(),w=r.width/SC,h=r.height/SC;
      if(w<280||h<44||h>68)return;
      if((r.top-sr.top)/SC<H*0.45)return;
      c.push({e:e,r:r})});
    c.sort(function(a,b){return b.r.bottom-a.r.bottom});
    for(var i=0;i<c.length;i++){var g=group(scr,c[i].r);
      if(g.some(function(e){return dark(e)||[].some.call(e.querySelectorAll('*'),dark)}))return {g:g,r:c[i].r}}
    return null}
  function place(){
    raf=0;
    if(!FLOAT_CTA||!state.fl||!isNarrow()||!grp.length)return;
    var vv=window.visualViewport,vh=vv?vv.height:window.innerHeight;
    var nat=grp.base.bottom+0; /* natural bottom, viewport coords, at scroll position when measured */
    var nb=grp.base.bottom-(window.scrollY-grp.base.sy);
    var want=vh-16,s=nb>want?want-nb:0;
    if(s===shift)return;shift=s;
    grp.forEach(function(e){e.style.transform=s?'translateY('+(s/SC)+'px)':''})}
  function setup(){
    clear();
    if(!FLOAT_CTA||!state.fl||!isNarrow())return;
    var p=pick();if(!p)return;
    grp=p.g;grp.base={bottom:p.r.bottom,sy:window.scrollY};
    grp.forEach(function(e){e.style.zIndex=20});
    var top=grp.slice().sort(function(a,b){return b.getBoundingClientRect().width-a.getBoundingClientRect().width})[0];
    if(top){top.dataset.fsh=top.style.boxShadow||'';top.style.boxShadow=(top.style.boxShadow?top.style.boxShadow+',':'')+'0 8px 24px rgba(20,18,16,.28)'}
    place()}
  function sched(){if(!raf)raf=requestAnimationFrame(place)}
  window.addEventListener('scroll',sched,{passive:true});window.addEventListener('resize',function(){setup()});
  if(window.visualViewport)window.visualViewport.addEventListener('resize',sched);
  var __r2=render;render=function(){__r2();clear();setTimeout(setup,60)};
  window.__floatSetup=setup;
  var fb=document.getElementById('fl');
  function sync(){if(!fb)return;[].forEach.call(fb.querySelectorAll('button'),function(b){b.setAttribute('aria-pressed',(+b.dataset.fl)===(state.fl?1:0))})}
  if(fb)fb.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;state.fl=+b.dataset.fl;try{localStorage.setItem('gp_float',state.fl?'1':'0')}catch(x){}sync();setup()});
  sync();
})();

/* sticky, squishing mobile header: logo + menu (+ back row, progress bars when present) stay on screen */
var STICKY_HDR=true;
(function(){
  var els=[],strip=null,raf=0,KMIN=.78;
  function clear(){els.forEach(function(o){o.e.style.transform='';o.e.style.zIndex='';o.e.style.transformOrigin=''});els=[];if(strip){strip.remove();strip=null}}
  function setup(){
    clear();if(!STICKY_HDR||!isNarrow())return;
    var scr=document.querySelector('.scr');if(!scr)return;
    var bg=getComputedStyle(scr).backgroundColor;if(!/rgb/.test(bg)||/rgba\(.*,\s*0\)/.test(bg))return;
    var sr=scr.getBoundingClientRect(),bot=0;
    [].slice.call(scr.children).forEach(function(e){
      if(getComputedStyle(e).position!=='absolute')return;
      var r=e.getBoundingClientRect(),t=(r.top-sr.top)/SC,b=(r.bottom-sr.top)/SC,l=(r.left-sr.left)/SC;
      if(t<-2||b>128||r.height/SC>60||(r.width/SC>340&&r.height/SC>40))return;
      els.push({e:e,l:l,t:t});bot=Math.max(bot,b)});
    if(!els.length)return;
    strip=document.createElement('div');
    strip.style.cssText='position:absolute;left:0;top:0;width:100%;height:'+(bot+8)+'px;background:'+bg+';pointer-events:none';
    scr.insertBefore(strip,scr.firstChild);
    els.push({e:strip,l:0,t:0,strip:1,h:bot+8});
    els.forEach(function(o){o.e.style.zIndex=o.strip?30:31;o.e.style.transformOrigin='0 0'});
    place()}
  function place(){raf=0;if(!els.length)return;
    var sy=Math.max(0,window.scrollY),k=1-(1-KMIN)*Math.min(1,sy/80);
    els.forEach(function(o){
      if(o.strip){o.e.style.transform='translateY('+(sy/SC)+'px)';o.e.style.height=(o.h-8)*k+8+'px';return}
      o.e.style.transform='translate('+(o.l*(k-1))+'px,'+(o.t*(k-1)+sy/SC)+'px) scale('+k+')'})}
  function sched(){if(!raf)raf=requestAnimationFrame(place)}
  window.addEventListener('scroll',sched,{passive:true});window.addEventListener('resize',function(){setup()});
  var __r3=render;render=function(){__r3();clear();setTimeout(setup,80)};
  window.__stickySetup=setup;
})();

/* corporate flow switch: "Send multiple gifts" -> C01 only when on (default off) */
(function(){
  try{state.corp=localStorage.getItem('gp_corp')==='1'?1:0}catch(e){state.corp=0}
  var cb=document.getElementById('corp');
  function sync(){if(!cb)return;[].forEach.call(cb.querySelectorAll('button'),function(b){b.setAttribute('aria-pressed',(+b.dataset.corp)===state.corp)})}
  if(cb)cb.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;state.corp=+b.dataset.corp;try{localStorage.setItem('gp_corp',state.corp?'1':'0')}catch(x){}sync()});
  sync();
  document.querySelector('.scr')&&0;
  scr.addEventListener('click',function(e){var a=e.target.closest('[data-act="toast"]');if(!a||!state.corp)return;
    if((a.dataset.id||'').indexOf('Sending to a team')===0){e.stopImmediatePropagation();go('send','C01',1)}},true);
})();

/* Edge fade "E": progressive blur (8 stacked, masked blur layers, feathered top and bottom) + yellow fade, on the occasion row and the asset carousel. Mouse drag for the row. */
(function(){
  var YEL='255,208,0';
  function sm(t){t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)}
  function mk(css){var d=document.createElement('div');d.className='glass efade';d.style.cssText='z-index:0;'+css;return d}
  function side(el,sd,F){
    var x=parseFloat(el.style.left)||0,y=parseFloat(el.style.top)||0,w=parseFloat(el.style.width)||390,h=parseFloat(el.style.height)||52,N=8,k,g=[],dir=sd==='left'?'right':'left',V=16;
    for(k=0;k<N;k++){var wd=F*(N-k)/N+F/N,lf=sd==='left'?x:x+w-wd;
      var hm='linear-gradient(to '+dir+',rgba(0,0,0,1) 0%,rgba(0,0,0,.85) 35%,rgba(0,0,0,.35) 70%,rgba(0,0,0,0) 100%)',vm='linear-gradient(to bottom,rgba(0,0,0,0) 0,rgba(0,0,0,1) '+V+'px,rgba(0,0,0,1) calc(100% - '+V+'px),rgba(0,0,0,0) 100%)';
      g.push(mk('left:'+lf+'px;top:'+(y-V)+'px;width:'+wd+'px;height:'+(h+2*V)+'px;-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px);-webkit-mask-image:'+hm+','+vm+';-webkit-mask-composite:source-in;mask-image:'+hm+','+vm+';mask-composite:intersect'))}
    var o=[],i;for(i=0;i<=12;i++){var t=i/12;o.push('rgba('+YEL+','+(1-sm((t-.3)/.7)).toFixed(3)+') '+(t*100).toFixed(1)+'%')}
    var yw=F;g.push(mk('left:'+(sd==='left'?x:x+w-yw)+'px;top:'+y+'px;width:'+yw+'px;height:'+h+'px;background:linear-gradient(to '+dir+','+o.join(',')+')'));
    return g}
  window.edgeFade=function(){
    var scr=document.querySelector('.scr');if(!scr)return;
    scr.querySelectorAll('.efade').forEach(function(d){d.remove()});
    var F=WIDE?Math.max(60,Math.min(110,FADE)):46;
    scr.querySelectorAll('.cs,[data-dock]').forEach(function(el){
      var L=side(el,'left',F),R=side(el,'right',F),cs=el.classList.contains('cs'),fr=document.createDocumentFragment();
      L.concat(R).forEach(function(d){fr.appendChild(d)});el.parentNode.insertBefore(fr,el.nextSibling);
      function upd(){if(!cs)return;var max=el.scrollWidth-el.clientWidth,a=Math.min(1,el.scrollLeft/28),b=Math.min(1,(max-el.scrollLeft)/28);L.forEach(function(d){d.style.opacity=a});R.forEach(function(d){d.style.opacity=b})}
      if(cs){el.addEventListener('scroll',upd);upd();setTimeout(upd,60)}})};
  var __id=window.initDock;window.initDock=function(){if(__id)__id.apply(this,arguments);try{edgeFade()}catch(e){console.error('edge',e)}};
  /* mouse drag-to-scroll for the occasion row (touch already pans natively) */
  var dn=null,x0=0,s0=0,mv=0;
  document.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button>0)return;var c=e.target.closest&&e.target.closest('.cs');if(!c&&document.elementsFromPoint){var es=document.elementsFromPoint(e.clientX,e.clientY);for(var i=0;i<es.length&&!c;i++)if(es[i].classList&&es[i].classList.contains('cs'))c=es[i]}if(!c)return;dn=c;x0=e.clientX;s0=c.scrollLeft;mv=0;c.style.scrollBehavior='auto'},true);
  document.addEventListener('pointermove',function(e){if(!dn)return;var dx=(e.clientX-x0);if(Math.abs(dx)>4)mv=1;if(mv)dn.scrollLeft=s0-dx/(typeof SC==='number'?SC:1)},true);
  function up(){if(!dn)return;var c=dn;dn=null;c.style.scrollBehavior='';if(mv){state._dd=Date.now()}}
  document.addEventListener('pointerup',up,true);document.addEventListener('pointercancel',up,true);
  document.addEventListener('click',function(e){if(Date.now()-(state._dd||0)<250&&e.target.closest&&(e.target.closest('.cs')||e.target.closest('.hl'))){e.stopPropagation();e.preventDefault()}},true);
})();
