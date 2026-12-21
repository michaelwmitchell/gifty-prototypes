  /* ================= prototype core: responsive stage, registry, screens added in this repo ================= */
  var BPS={mobile:{K:1,W:390,CW:390},tablet:{K:1.25,W:834,CW:672},desktop:{K:1.3,W:1280,CW:702}};
  /* K = Figma scale vs mobile (tablet 125%, desktop 130%); CW = content column in design px (tablet 720px, desktop 760px on the stage). SW = stage width in design px. */
  var SW=390,CW=390,K=1,WIDE=false,B=0,FADE=120;
  var lastKey='';
  function stag(h,step){var i=0;return h.replace(/<div style="/g,function(){return '<div class="cc" style="--d:'+(i++*step)+'ms;'})}
  function X(x){return 28+(x-28)*(CW-56)/334}
  function eased(n){var a=[],i,t;for(i=0;i<=n;i++){t=i/n;a.push(t*t*(3-2*t))}return a}
  /* Liquid Glass style edge fade: a smoothstep ramp, so there is no visible start or stop line */
  function fadeMask(F){return 'none';var st=eased(12),L=[],R=[];
    st.forEach(function(a,i){var p=(i/12*F).toFixed(1),al=a.toFixed(3);L.push('rgba(0,0,0,'+al+') '+p+'px');R.unshift('rgba(0,0,0,'+al+') calc(100% - '+p+'px)')});
    return 'linear-gradient(to right,'+L.join(',')+','+R.join(',')+')'}
  function ramp(dir){var st=eased(12),o=[];st.forEach(function(a,i){o.push('rgba(0,0,0,'+(1-a).toFixed(3)+') '+(i/12*100).toFixed(1)+'%')});return 'linear-gradient(to '+dir+','+o.join(',')+')'}
  function tint(dir){var st=eased(12),o=[];st.forEach(function(a,i){o.push('rgba(255,208,0,'+((1-a)*.5).toFixed(3)+') '+(i/12*100).toFixed(1)+'%')});return 'linear-gradient(to '+dir+','+o.join(',')+')'}
  /* two blur layers plus a faint yellow tint at each far edge, all faded to nothing */
  function glass(x,y,w,h){return '';var F=FADE,o='';
    [['left',F,5],['left',F*.55,11],['right',F,5],['right',F*.55,11]].forEach(function(l){
      var sd=l[0],wd=l[1],bl=l[2],left=sd==='left'?x:x+w-wd,m=ramp(sd==='left'?'right':'left');
      o+='<div class="glass" style="left:'+left+'px;top:'+y+'px;width:'+wd+'px;height:'+h+'px;-webkit-backdrop-filter:blur('+bl+'px) saturate(1.25);backdrop-filter:blur('+bl+'px) saturate(1.25);-webkit-mask-image:'+m+';mask-image:'+m+'"></div>'});
    [['left',F*.8],['right',F*.8]].forEach(function(l){var sd=l[0],wd=l[1],left=sd==='left'?x:x+w-wd;
      o+='<div class="glass" style="left:'+left+'px;top:'+y+'px;width:'+wd+'px;height:'+h+'px;background:'+tint(sd==='left'?'right':'left')+'"></div>'});
    return o}
  /* Figma: 'dock style, circular (XRP wraps left of Bitcoin)'. Order around Bitcoin: ETH, Gold, ICP, SOL, XRP, then it repeats. */
  var ORDER=[{n:'Bitcoin',k:'btc'},{n:'Ethereum',k:'eth'},{n:'Gold',k:'gold'},{n:'ICP',k:'icp'},{n:'Solana',k:'sol'},{n:'XRP',k:'xrp'}];
  function aIcon(k,q,xo){var s=44.6*q,x=xo==null?13.7*q:xo,y=11.1*q,gx=x+8.6*q,gy=y+7.8*q,gs=27.4*q;
    if(k==='btc')return box(x,y,s,s,{in:BTC});
    if(k==='xrp')return box(x,y,s,s,{bg:'#E1E4E8',r:s/2})+box(gx,gy,gs,gs,{in:XRPG});
    if(k==='eth')return box(x,y,s,s,{bg:'#3E5A75',r:s/2})+box(gx,gy,gs,gs,{in:ETHG});
    if(k==='gold')return box(x,y,s,s,{bg:'rgba(232,200,110,.35)',r:s/2})+box(gx,gy,gs,gs,{bg:'#D4AF37',r:gs/2});
    if(k==='icp')return box(x,y,s,s,{bg:'#dff0fb',r:s/2})+tx(x+s/2,y+s*.18,'∞',{f:7,s:22*q,c:'#7a3cff',w:s,a:'c'});
    return box(x,y,s,s,{bg:'#e6e0f0',r:s/2})+box(gx+3*q,gy+4*q,gs-6*q,4*q,{bg:'#14c4a2',r:2*q})+box(gx+3*q,gy+11.5*q,gs-6*q,4*q,{bg:'#8a5cf0',r:2*q})+box(gx+3*q,gy+19*q,gs-6*q,4*q,{bg:'#14c4a2',r:2*q})}
  function soonPill(x,y,w,h,s){return box(x,y,w,h,{bg:'#e0dbd0',r:h/2,in:tx(0,(h-s*1.5)/2,'Soon',{f:5,s:s,c:MU,w:w,a:'c'})})}
  /* Dock-style circular asset picker, driven live by initDock() in drawer.js: drag, fling, tap-to-centre, snap, and it glides back to Bitcoin. Every layer is centred in its tile. */
  var DKBIG='0 8px 20px -3px rgba(0,0,0,.14)',DKSM='0 5px 14px -2px rgba(0,0,0,.1)';
  window.__pickAsset=function(k){state.asset=k;render()};
  function curAsset(){return state.asset||'btc'}
  function dkCard(a,selected,i,c){
    var btc=a.k==='btc',on=selected&&a.k===curAsset(),att=on?'':(btc?'data-act="pick" data-n="Bitcoin"':'data-act="soon" data-n="'+a.n+'"');
    var nm=(a.k==='eth'||a.k==='icp'||a.k==='sol'||a.k==='xrp'||a.k==='gold')&&on;
    var big=on?box(0,0,124,124,{bg:IN,r:28.8,clip:1,in:(btc?box(39.9,25.7,44.3,44.3,{in:BTC})+tx(0,73.3,'Bitcoin',{f:6,s:16.6,c:CR,w:124,a:'c'}):aIcon(a.k,1,39.7)+tx(0,66.4,a.n,{f:6,s:16.6,c:CR,w:124,a:'c'})+box(25.5,92,73,22,{bg:'rgba(255,255,255,.16)',r:11,in:tx(0,(22-15)/2,'Soon',{f:5,s:10,c:CR,w:73,a:'c'})}))})
      :box(0,0,124,124,{bg:CR,r:28.8,sh:DKBIG,clip:1,in:aIcon(a.k,1,39.7)+tx(0,66.4,a.n,{f:6,s:16.6,c:IN,w:124,a:'c'})+(btc?'':soonPill(25.5,92,73,22,10)),attr:att});
    var sm=box(14,14,96,96,{bg:on?IN:CR,r:22.3,sh:DKSM,clip:1,in:(on&&btc?box(25.7,16.5,44.6,44.6,{in:BTC})+tx(0,62.8,'Bitcoin',{f:6,s:11.1,c:CR,w:96,a:'c'}):aIcon(a.k,1,25.7)+tx(0,57.4,a.n,{f:6,s:11.1,c:on?CR:MD,w:96,a:'c'})+(btc?'':soonPill(22,73.7,52,19,7.7))),attr:att});
    return '<div class="dk2" data-i="'+i+'" data-c="'+c+'" data-k="'+a.k+'" style="left:0;top:0;width:124px;height:124px;will-change:transform"><div class="vb" style="left:0;top:0;width:124px;height:124px">'+big+'</div><div class="vs" style="left:0;top:0;width:124px;height:124px">'+sm+'</div></div>'}
  function assetCarousel(y,selected){
    var out='',i,c,m=WIDE?fadeMask(FADE):'';
    for(c=0;c<3;c++)for(i=0;i<6;i++)out+=dkCard(ORDER[i],selected,i,c);
    var st=selected?Math.max(0,ORDER.map(function(o){return o.k}).indexOf(curAsset())):0;
    return '<div data-dock="1" data-start="'+st+'" data-sel="'+(selected?1:0)+'" data-sw="'+SW+'" style="left:'+(-B)+'px;top:'+y+'px;width:'+SW+'px;height:124px;overflow:hidden;touch-action:pan-y;-webkit-user-select:none;user-select:none;'+(WIDE?'-webkit-mask-image:'+m+';mask-image:'+m+';':'')+'">'+out+'</div>'+glass(-B,y,SW,124)}
  /* Occasion chips: scrolls from the very edge of the screen; first chip still lines up with the 28px margin */
  function stagDock(h){var i=0,lv=0;return h.replace(/<div style="left:/g,function(){return '<div class="cc dk" style="--d:'+Math.min(i++*35,420)+'ms;left:'})}
  function stagChips(h){var seen=[];return h.replace(/<div (class="t" )?style="left:([\d.]+)px/g,function(m,c,l){var i=seen.indexOf(l);if(i<0){seen.push(l);i=seen.length-1}return '<div class="'+(c?'t ':'')+'cc" style="--d:'+(i*55)+'ms;left:'+l+'px'})}
  function occCarousel(chips){var m=WIDE?fadeMask(FADE):'';
    return '<div class="cs" id="cs" style="left:'+(-B)+'px;top:418px;width:'+SW+'px;height:52px;'+(WIDE?'-webkit-mask-image:'+m+';mask-image:'+m+';':'')+'"><div style="position:relative;left:0;top:0;width:'+(28+B+680+28+B)+'px;height:52px"><div style="left:'+(28+B)+'px;top:0;width:680px;height:52px">'+stagChips(chips)+'</div></div></div>'+glass(-B,418,SW,52)}
  function s01a(){
    var chips=[[54,100],[152,250],[250,500]].map(function(c){return box(c[0],595,86,34,{bg:'#efe9dc',r:17,attr:'data-act="need"'})+tx(c[0]+43,602,'$'+c[1],{f:6,s:14,c:MD,w:86,a:'c',np:1})}).join('');
    return {h:844,html:logo()+prog(1)+head('CHOOSE','YOUR GIFT',50,(CW-70))+sub("Pick what you'd like to give. You'll see everything in dollars.",(CW-56))
      +tx(CW/2,84,'SEND A GIFT',{f:7,s:10,ls:1.4,w:160,a:'c'})+tx(CW-26,84,'STEP 01 / 04',{f:5,s:10,ls:1.4,w:160,a:'r'})
      +tx(28,452,'Other assets coming later · Bitcoin only for now',{s:12,c:MD})+assetCarousel(312,false)
      +box(28,489,(CW-56),150,{bg:CR,r:26,sh:SH1,led:1})+box(54,519,38,38,{bg:'#ece6d6',r:19})
      +tx(104,514.9,'$',{f:6,s:36,lh:44})+tx(126,514.9,'Amount',{f:6,s:36,lh:44,c:'#e6dfcb'})+chips
      +box(28,723,(CW-56),56,{bg:'#c6a200',r:28,attr:'data-act="need"'})+tx(CW/2,740,'Choose a gift to continue',{f:6,s:16,c:'#d9c24a',w:(CW-56),a:'c',np:1})+menu()}}
  function ph(ent){return function(){return {h:844,html:logo()+menu()
      +'<div class="hl" style="left:28px;top:130px;font-size:56px;line-height:56px;width:334px">'+ent.id+'</div>'+tx(28,200,ent.name,{f:6,s:16,w:334,wrap:1,lh:22})
      +box(28,286,334,150,{bg:CR,r:24,sh:SH1,in:tx(24,24,'This screen isn’t in the prototype yet. Use the Screens tab to jump to one that is, or keep going.',{s:13,c:MD,w:286,wrap:1,lh:20})})+cta(716,'Next screen','next')}}}
/*__MENU__*/
/*__FIG__*/
  /* ----- registry: the taken screens from the Nov 18 COMPLETE sections. fn = built here, tag = how it is built ----- */
  var MENU='Menu pages',SEND='Send flow',PB='Send · Path B (send it yourself)',RECV='Receive flow',VAR='Gift page variants',BAL='Claim and Your Balance',EM_G='Emails (E02–E14)',CORP='Corporate gifting · concept, outside MVP (switch in drawer)';
  function overSheet(base,key){var sh=figScreen(key);return function(){var b=base(),s=sh(),H=Math.max(844,s.h);return {h:H,html:'<div style="position:absolute;left:-2000px;top:0;width:5000px;height:'+H+'px;overflow:hidden"><div style="position:absolute;left:2000px;top:0;width:100%">'+b.html+'</div><div style="position:absolute;left:0;top:0;width:5000px;height:'+H+'px;background:rgba(0,0,0,.4)"></div></div>'+s.html}}}
  function iiPage(k){var f=figScreen(k);return function(){var r=f();r.html='<div style="position:absolute;left:-2000px;top:0;width:5000px;height:'+r.h+'px;background:#f4f4f6"></div>'+r.html;return r}}
  function curFn(id){var r=null;['send','recv','menu'].forEach(function(f){(REG[f]||[]).forEach(function(e){if(e.id===id)r=e.fn})});return r||function(){return {h:844,html:''}}}
  var REG={send:[
    {id:'S01b',name:'START · How much Bitcoin? · Bitcoin preselected',fn:s01b,group:SEND,node:'1646:345',next:'S02'},
    {id:'S02',name:'Who is the lucky person?',fn:s02,group:SEND,node:'1646:426',next:'S02c'},
    {id:'S02b',name:'That address cannot open a gift',fn:figScreen('S02b'),group:SEND,node:'1646:467'},
    {id:'S02c',name:'Confirm this address',fn:figScreen('S02c'),next:'S03',group:SEND,node:'1646:507'},
    {id:'S03',name:'Personalize your gift',fn:s03,mode:'full',group:SEND,node:'1646:681',next:'S03b'},
    {id:'P03a',name:'Preview · lessons only',fn:prevFn('a'),mode:'hero',hero:prevHero,wnc:1,nochrome:1,group:SEND,node:'2420:810',next:'S03'},
    {id:'P03b',name:'Preview · sealed + lessons',fn:prevFn('b'),mode:'hero',hero:prevHero,wnc:1,nochrome:1,group:SEND,node:'2420:1006',next:'S03'},
    {id:'P03c',name:'Preview · no lessons, claimable',fn:prevFn('c'),mode:'hero',hero:prevHero,wnc:1,nochrome:1,group:SEND,node:'2420:1216',next:'S03'},
    {id:'P03d',name:'Preview · sealed, lessons optional',fn:prevFn('d'),mode:'hero',hero:prevHero,wnc:1,nochrome:1,group:SEND,node:'2420:1386',next:'S03'},
    {id:'S03b',name:'Learn & Unlock · open right away',fn:function(){FIGDATA.S03b=FIGDATA.__S03b();return figScreen('S03b')()},next:'S04',group:SEND,node:'1646:757'},
    {id:'S03c',name:'Learn & Unlock · claim date set',fn:function(){FIGDATA.S03c=FIGDATA.__S03c();return figScreen('S03c')()},next:'S04',group:SEND,node:'1646:961'},
    {id:'S04',name:'Review your gift',fn:s04,group:SEND,node:'1646:715'},
    {id:'S05',name:'Send your gift',fn:s05,group:SEND,node:'1646:534',next:'S06'},
    {id:'S06',name:'Deposit on phone',fn:function(){return S06X(0)},group:SEND,node:'1646:553'},
    {id:'S06s',name:'Pay sheet · Pay with a Bitcoin app',fn:function(){var b=S06X(0),sh=figScreen('S06s')();return {h:844,html:b.html+sh.html}},group:SEND,node:'1651:230'},
    {id:'S06h',name:'Deposit on phone · after handoff',fn:function(){return S06X(147,1)},group:SEND,node:'2409:706'},
    {id:'S07',name:'On its way',fn:figScreen('S07'),group:SEND,node:'1646:1401',next:'S08'},
    {id:'S07b',name:'Add your email · only when no email on file',fn:function(){var b=figScreen('S07')(),sh=figScreen('S07bs')();return {h:1034,html:'<div style="position:absolute;left:0;top:0;width:100%;height:100%;filter:blur(5px)">'+b.html+'</div><div style="position:absolute;left:0;top:0;width:100%;height:100%;background:rgba(20,18,16,.38)"></div>'+sh.html}},group:SEND,node:'2670:2'},
    {id:'S07n',name:'On its way · no email on file',fn:figScreen('S07n'),group:SEND,node:'3296:1063',next:'S08'},
    {id:'T01',name:'Top up · gift paid short',fn:overSheet(function(){return ledgerWide('S','All')},'T01'),group:SEND,node:'1646:1594'},
    {id:'T02',name:'Fund your gift now',fn:overSheet(function(){return ledgerWide('S','All')},'T02'),group:SEND,node:'1646:1608'},
    {id:'T03',name:'Gift closed · not funded',fn:overSheet(function(){return ledgerWide('S','All')},'T03'),group:SEND,node:'1646:1622'},
    {id:'T04',name:'Too many gifts waiting',fn:overSheet(function(){return ledgerWide('S','All')},'T04'),group:SEND,node:'2420:4253'},
    {id:'T05',name:'Stop Gifty emails',fn:overSheet(function(){return ledgerWide('S','All')},'T05'),group:SEND,node:'1646:3976'},
    {id:'S08',name:'Your gifts · Sent',fn:function(){return ledgerWide('S',state.s8f||'All')},group:SEND,node:'1646:1037'},
    {id:'S08b',name:'Sent gift detail',fn:figScreen('S08b'),group:SEND,node:'1646:1122'},
    {id:'S08x',name:'Sent gift detail · bounced',fn:figScreen('S08x'),group:SEND,node:'1749:971'},
    {id:'S08y',name:'Can’t be delivered',fn:figScreen('S08y'),group:SEND,node:'2282:706'},
    {id:'L01',name:'Lesson · quick check',fn:overSheet(function(){return curFn('R04b')()},'L01'),group:SEND,node:'1646:3986'},
    {id:'U01',name:'Gifty is unavailable',fn:figScreen('U01'),group:SEND,node:'1657:396'},
    {id:'S06n',name:'Pay sheet · about to close (no Bitcoin deposit)',fn:function(){var b=S06X(0),sh=figScreen('S06n')();return {h:844,html:b.html+sh.html}},group:SEND,node:'1881:678'},
    {id:'S08z',name:'Can’t be delivered · take back',fn:figScreen('S08z'),group:SEND,node:'2282:728'},
    {id:'L02',name:'Lesson · wrong answer',fn:overSheet(function(){return curFn('R04b')()},'L02'),group:SEND,node:'1840:714'},
    {id:'D01',name:'Delete my details · confirmation (sent gift)',fn:overSheet(function(){return curFn('S08b')()},'D01'),group:SEND,node:'1646:1632'},
    {id:'C01',name:'Who’s getting a gift?',fn:corpFn('C01'),wnc:1,group:CORP,node:'1646:3998',next:'C02'},
    {id:'C02',name:'Connect your HR or payroll',fn:corpFn('C02'),wnc:1,group:CORP,node:'1646:4020',next:'C03'},
    {id:'C03',name:'Review your team',fn:corpFn('C03'),wnc:1,group:CORP,node:'1646:4052',next:'C04'},
    {id:'C04',name:'Set gift levels by title',fn:corpFn('C04'),wnc:1,group:CORP,node:'1646:4084',next:'C05'},
    {id:'C05',name:'Review and fund the batch',fn:corpFn('C05'),wnc:1,group:CORP,node:'1646:4114',next:'C05b'},
    {id:'C05b',name:'How should they arrive?',fn:corpFn('C05b'),wnc:1,group:CORP,node:'1646:4139',next:'C06'},
    {id:'C06',name:'Batch status',fn:corpFn('C06'),wnc:1,group:CORP,node:'1646:4161',next:'W01c'},
    {id:'W01c',name:'Your Balance · branded message',fn:corpFn('W01c'),wnc:1,group:CORP,node:'1653:246'},
    {id:'S09b',name:'Every state a gift can be',fn:figScreen('S09b'),group:SEND,node:'1646:636'},
    {id:'S05B',name:'Send your gift · Path B',fn:figScreen('S05B'),next:'S06B',group:PB,node:'1646:1215'},
    {id:'S06B',name:'Fund your gift · Path B',fn:figScreen('S06B'),next:'S06c',group:PB,node:'1646:1234'},
    {id:'S06c',name:'Your gift is funded · send it yourself',fn:figScreen('S06c'),next:'S06d',group:PB,node:'1646:1270'},
    {id:'S06cs',name:'Share sheet · Send it to Jamie',fn:function(){var b=figScreen('S06c')(),sh=figScreen('S06cs')();return {h:b.h,html:b.html+sh.html}},group:PB,node:'1651:293'},
    {id:'S06d',name:'Variant · funded gift preview',fn:figScreen('S06d'),mode:'hero',hero:function(){return {x:20,y:208,w:350,h:150,r:24}},group:PB,node:'1646:1354'},
    {id:'S08B',name:'Your gifts · Self sent filter',fn:function(){return ledgerWide('S','Self sent')},group:PB,node:'1646:1290'}],
  recv:[
    {id:'R01',name:'Gift email',fn:emailScreen({trigger:'E01 · RECIPIENT · TRIGGER: Gift is fully paid and the sender chose Send by Gifty.',inbox:1,sender:'Uncle Chip',to:'set by the protocol (never a variable)',subject:'Uncle Chip sent you a birthday gift',pre:'See your gift right away. You only sign in when you open it.',head:'Uncle Chip sent you a gift.',note:'Happy birthday, Jamie! Hope this one kicks off something big.',lessons:'Unlocks after 1 short lesson',ret:'',btn:'View gift',h:848}),nochrome:1,next:'R02',group:RECV,node:'1646:1647'},
    {id:'R02',name:'Gift preview · identity steps explained',fn:recvFn('r2','R02'),hero:recvHero,wnc:1,nochrome:1,group:RECV,node:'1646:3191',next:'R02c'},
    {id:'R02b',name:'Internet Identity (non-Gmail)',fn:figScreen('R02b'),nochrome:1,next:'R03',group:RECV,node:'1646:3265'},
    {id:'R02c',name:'Welcome back · sign in the way you did last time',fn:r02c,group:RECV,node:'1646:1677',next:'R03'},
    {id:'R03',mode:'hero',name:'Your gift · lessons to unlock',fn:recvFn('a','R03a'),hero:recvHero,wnc:1,next:'R04',nochrome:1,group:RECV,node:'1646:1718'},
    {id:'R04',name:'Lesson · first play',fn:figScreen('R04'),next:'R04b',group:RECV,node:'1646:1700'},
    {id:'R04b',name:'Lesson · video finished',fn:figScreen('R04b'),next:'R05',group:RECV,node:'1646:3689'},
    {id:'R05',name:'Your gift · lessons done, ready to claim',fn:recvFn('5a','R05'),hero:recvHero,wnc:1,next:'R06',group:RECV,node:'1646:1913'},
    {id:'R03b',mode:'hero',name:'Sealed until a date + lessons',fn:recvFn('b','R03b'),hero:recvHero,wnc:1,nochrome:1,group:VAR,node:'1646:2141'},
    {id:'R03c',mode:'hero',name:'No lessons, no date, claimable now',fn:recvFn('c','R03c'),hero:recvHero,wnc:1,nochrome:1,group:VAR,node:'1646:2552'},
    {id:'R03d',mode:'hero',name:'Sealed, lessons optional',fn:recvFn('d','R03d'),hero:recvHero,wnc:1,nochrome:1,group:VAR,node:'1646:2350'},
    {id:'R05b',name:'Lessons done + matured, unsealed',fn:recvFn('5b','R05b'),hero:recvHero,wnc:1,next:'R06',group:VAR,node:'1646:2721'},
    {id:'R05c',name:'Matured, unsealed, no lessons',fn:recvFn('5c','R05c'),hero:recvHero,wnc:1,next:'R06',group:VAR,node:'1646:2899'},
    {id:'R05d',name:'No lessons, no claim date, claimable',fn:recvFn('5d','R05d'),hero:recvHero,wnc:1,next:'R06',group:VAR,node:'1646:3518'},
    {id:'E02',name:'Reminder · 14 days',fn:EMAILFN['E02'],nochrome:1,group:EM_G,node:'3703:75357'},
    {id:'E03',name:'Reminder · 7 days',fn:EMAILFN['E03'],nochrome:1,group:EM_G,node:'3703:75357'},
    {id:'E04',name:'Sender · funded',fn:EMAILFN['E04'],nochrome:1,group:EM_G,node:'3703:75383'},
    {id:'E05',name:'Sender · funded, send it yourself',fn:EMAILFN['E05'],nochrome:1,group:EM_G,node:'3703:75383'},
    {id:'E06',name:'Sender · gift opened',fn:EMAILFN['E06'],nochrome:1,group:EM_G,node:'3703:75405'},
    {id:'E07',name:'Sender · not opened yet',fn:EMAILFN['E07'],nochrome:1,group:EM_G,node:'3703:75423'},
    {id:'E08',name:'Sender · fund by date',fn:EMAILFN['E08'],nochrome:1,group:EM_G,node:'3703:75445'},
    {id:'E09',name:'Sender · top up',fn:EMAILFN['E09'],nochrome:1,group:EM_G,node:'3703:75464'},
    {id:'E10a',name:'On hold · delivered',fn:EMAILFN['E10a'],nochrome:1,group:EM_G,node:'3703:75483'},
    {id:'E10b',name:'Sender · bounced',fn:EMAILFN['E10b'],nochrome:1,group:EM_G,node:'3703:75501'},
    {id:'E11',name:'Sender · gift claimed',fn:EMAILFN['E11'],nochrome:1,group:EM_G,node:'3703:75520'},
    {id:'E12',name:'On hold · sender delete details',fn:EMAILFN['E12'],nochrome:1,group:EM_G,node:'1652:468'},
    {id:'E13',name:'On hold · recipient delete details',fn:EMAILFN['E13'],nochrome:1,group:EM_G,node:'1652:482'},
    {id:'E14',name:'Deposit arrived',fn:EMAILFN['E14'],nochrome:1,group:EM_G,node:'3703:75538'},
    {id:'R08b',name:'Your gifts · Received · empty',fn:function(){return ledgerWide('R','All',1)},group:RECV,node:'1840:832'},
    {id:'D02',name:'Delete my details · confirmation (received gift)',fn:overSheet(function(){return curFn('R06')()},'D02'),wnc:1,group:RECV,node:'1646:3964'},
    {id:'R06',name:'Claimed · gift-page style',fn:(function(){var m=figScreen('R06');return function(){return WIDE?curFn('R06a')():m()}})(),wnc:1,group:BAL,node:'1646:3707'},
    {id:'R06d',name:'Protect your gift',fn:figScreen('R06d'),group:BAL,node:'1646:3275',next:'A01'},
    {id:'R06t',name:'Protect your gift · tutorial video',fn:function(){var b=figScreen('R06d')(),sh=figScreen('R06tc')();return {h:Math.max(b.h,926),html:'<div style="position:absolute;left:-2000px;top:0;width:5000px;height:100%;filter:blur(4px)"><div style="position:absolute;left:2000px;top:0;width:100%">'+b.html+'</div></div><div style="position:absolute;left:-2000px;top:0;width:5000px;height:100%;background:rgba(20,18,16,.45)"></div>'+sh.html}},group:BAL,node:'2613:930'},
    {id:'R06i1',name:'Internet Identity · step 1 · Sign in',fn:iiPage('R06i1'),group:BAL,node:'2630:1013',wnc:1},
    {id:'R06i2',name:'Internet Identity · step 2 · Recovery methods',fn:iiPage('R06i2'),group:BAL,node:'2630:1033',wnc:1},
    {id:'R06i3',name:'Internet Identity · step 3 · Recovery email',fn:iiPage('R06i3'),group:BAL,node:'2630:1052',wnc:1},
    {id:'R06i4',name:'Internet Identity · step 4 · Recovery phrase',fn:iiPage('R06i4'),group:BAL,node:'2630:1070',wnc:1},
    {id:'A01',name:'Send to another account',fn:figScreen('A01'),group:BAL,node:'1657:366'},
    {id:'A02',name:'Send to another account · invalid account',fn:figScreen('A02'),group:BAL,node:'1881:746'},
    {id:'A03',name:'Send to another account · nothing to send',fn:figScreen('A03'),group:BAL,node:'1881:771'},
    {id:'A04',name:'Send to another account · sending',fn:figScreen('A04'),group:BAL,node:'1881:795'},
    {id:'A05',name:'Send to another account · sent',fn:figScreen('A05'),group:BAL,node:'1881:819'},
    {id:'W01',name:'Your Balance · home',group:BAL,node:'1646:3728'},
    {id:'R07',name:'Bitcoin · asset screen',fn:figScreen('R07'),group:BAL,node:'1646:3306'},
    {id:'R07b',name:'Bitcoin · Withdraw',fn:figScreen('R07b'),group:BAL,node:'1646:3357'},
    {id:'R07c',name:'Bitcoin · Deposit',fn:figScreen('R07c'),group:BAL,node:'1646:3773'},
    {id:'R08',name:'Your gifts · Received',fn:function(){return ledgerWide('R',state.r8f||'All')},group:BAL,node:'1646:3393'}]};
  REG.menu=[
    {id:'M01',name:'Settings',fn:function(){return m01()},group:MENU,node:'2502:824'},{id:'M01b',name:'Settings · updates off · no email on file',fn:function(){return m01('b')},group:MENU,node:'2696:1037'},{id:'M01r',name:'Settings · recipient',fn:function(){return m01('r')},group:MENU,node:'2516:876'},{id:'M02',name:'Privacy',fn:m02,group:MENU,node:''},{id:'M03',name:'Terms of service',fn:m03,group:MENU,node:''},
    {id:'M04n',name:'Report an issue',fn:m04,group:MENU,node:'2504:821',next:'M04b'},{id:'M04g',name:'Report an issue · no gift',fn:figScreen('M04g'),group:MENU,node:'1882:1257'},{id:'M04b',name:'Report sent',fn:m04b,group:MENU,node:'2504:889',next:'R08'},{id:'M06',name:'Delete my details',fn:m06,group:MENU,node:'2504:933',next:'M06b'},{id:'M06b',name:'Details deleted',fn:m06b,group:MENU,node:''},{id:'M05',name:'Sign in',fn:m05,group:MENU,node:'2504:915'},{id:'M05b',name:'Signed out',fn:m05b,group:MENU,node:'3349:1123',next:'M05'}];
  REG.recv.forEach(function(e){if(e.id==='W01')e.fn=figScreen('W01')});
  REG.send.concat(REG.recv,REG.menu).forEach(function(e){if(!e.fn)e.tag='to build'});
  postReg();REG.exp=[];expReg();
  /* ---- per-occasion copy: note text follows Behrad's backend examples (Figma 3267:41164); Holiday + Christmas lines are placeholders, not in Figma ---- */
  var OCCD={because:{eb:'JUST BECAUSE',h:'THINKING\\nOF YOU,\\nJAMIE!',pill:'JUST BECAUSE',noun:'',note:'Thinking of you, Jamie. Hope this one kicks off something big.'},
   birthday:{eb:'FOR YOUR BIRTHDAY',h:'HAPPY\\nBIRTHDAY,\\nJAMIE!',pill:'HAPPY BIRTHDAY!',noun:'birthday ',note:'Happy birthday, Jamie! Hope this one kicks off something big.'},
   graduation:{eb:'FOR YOUR GRADUATION',h:'CONGRATS,\\nGRADUATE\\nJAMIE!',pill:'CONGRATS, GRAD!',noun:'graduation ',note:'Congratulations on graduating, Jamie! Hope this one kicks off something big.'},
   wedding:{eb:'FOR YOUR WEDDING',h:'CONGRATS\\nON YOUR\\nWEDDING!',pill:'HAPPY WEDDING!',noun:'wedding ',note:'Congratulations on your wedding, Jamie! Here\u2019s to the two of you.'},
   holiday:{eb:'FOR THE HOLIDAYS',h:'HAPPY\\nHOLIDAYS,\\nJAMIE!',pill:'HAPPY HOLIDAYS!',noun:'holiday ',note:'Happy holidays, Jamie! Hope this one kicks off something big.'},
   christmas:{eb:'FOR CHRISTMAS',h:'MERRY\\nCHRISTMAS,\\nJAMIE!',pill:'MERRY CHRISTMAS!',noun:'Christmas ',note:'Merry Christmas, Jamie! Hope this one kicks off something big.'}};
  function occD(){return OCCD[state.occ]||OCCD.because}
  function occSub(t){var O=occD();if(state.occ==='birthday'&&0)return t;
   return t.replace(/FOR YOUR BIRTHDAY/g,O.eb).replace(/HAPPY\\nBIRTHDAY,\\nJAMIE!/g,O.h).replace(/HAPPY BIRTHDAY, JAMIE\./g,O.h.replace(/\\n/g,' ').replace(/!$/,'.')).replace(/HAPPY BIRTHDAY!/g,O.pill).replace(/^Happy birthday!$/,O.pill.charAt(0)+O.pill.slice(1).toLowerCase())
    .replace(/Happy birthday, Jamie! Hope this one kicks off something big\./g,O.note).replace(/a birthday gift/g,'a '+O.noun+'gift').replace(/a  gift/g,'a gift').replace(/\b(FROM|NOTE FROM) CHIP\b/g,'$1 UNCLE CHIP').replace(/^Chip$/,'Uncle Chip').replace(/^Chip sent you/,'Uncle Chip sent you')}
  var state_defaults={amt:100,occ:'because',occName:'Just because'};
  state.id='S01b';state.bp='mobile';
  var phone=document.getElementById('phone'),scr=document.getElementById('scr'),stage=document.getElementById('stage'),chrome=document.getElementById('chrome'),listEl=document.getElementById('list'),stCol=document.getElementById('sc');
  var W=390,H=844,SC=1,hist=[];
  var narrowMq=window.matchMedia&&matchMedia('(max-width:820px)');
  function isNarrow(){return !!(narrowMq&&narrowMq.matches)}
  function curEnt(){var L=REG[state.flow],i;for(i=0;i<L.length;i++)if(L[i].id===state.id)return L[i];return L[0]}
  function findEnt(flow,id){var L=REG[flow],i;for(i=0;i<L.length;i++)if(L[i].id===id)return L[i];return null}
  function nextBuilt(){var L=REG[state.flow],i=L.indexOf(curEnt());for(i=i+1;i<L.length;i++)if(L[i].fn)return L[i].id;return null}
  var LES=[['What is bitcoin, really?','4:10','A short, plain explanation of what you are actually holding.'],['Why only 21 million exist','3:45','Why a fixed supply matters, in a few minutes.'],['Keys, not accounts','5:02','How holding bitcoin works, and how to keep it safe.'],['Placeholder title','4:20','Lesson to be added.'],['Placeholder title','3:30','Lesson to be added.'],['Placeholder title','5:10','Lesson to be added.']];
  function closeLov(){var e=document.getElementById('lov');if(e)e.remove()}
  function lessonOv(n){closeLov();var L=LES[n-1]||LES[0],st=document.querySelector('.stage')||document.body,e=document.createElement('div');e.id='lov';
    e.innerHTML='<div class="lv-scrim" data-act="lclose"></div><div class="lv-card" role="dialog" aria-label="Lesson preview"><div class="lv-vid"><div class="lv-play"><svg viewBox="0 0 22 22" width="22" height="22"><path d="M6 3.5v15l13-7.5z" fill="#141210"/></svg></div><div class="lv-t">0:00 / '+L[1]+'</div><div class="lv-bar"><i></i></div></div><div class="lv-k">LESSON '+n+' · '+L[1]+' · PREVIEW</div><div class="lv-h">'+L[0]+'</div><p>'+L[2]+' This is what the recipient will see.</p><button class="lv-x" data-act="lclose">Close preview</button></div>';
    e.addEventListener('click',function(ev){if(ev.target.closest('[data-act="lclose"]'))closeLov()});st.appendChild(e);var r=st.getBoundingClientRect(),t0=Math.max(0,-r.top),vh=Math.min(r.height-t0,window.innerHeight-Math.max(r.top,0));e.style.top=t0+'px';e.style.height=Math.max(300,vh)+'px'}
  function toast(t){var el=document.getElementById('toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(function(){el.classList.remove('on')},2200)}
  function applyBP(){if(isNarrow())state.bp='mobile';var b=BPS[state.bp]||BPS.mobile;K=b.K;CW=b.CW;SW=b.W/K;WIDE=b.W>390;B=(SW-CW)/2;FADE=Math.max(40,Math.min(120,B+28))}
  function fit(){var avail=stCol.clientWidth||390,b=BPS[state.bp]||BPS.mobile,f=isNarrow()?Math.min(1.6,avail/390):Math.min(1,avail/b.W);if(!f||f<.2)f=1;
    SC=K*f;var ph=H*SC;
    scr.style.width=CW+'px';scr.style.transform='scale('+SC+')';chrome.style.transform='scale('+SC+')';chrome.style.width=SW+'px';
    stage.style.width=(SW*SC)+'px';stage.style.height=ph+'px';
    phone.style.left=(B*SC)+'px';phone.style.width=(CW*SC)+'px';phone.style.height=ph+'px';sizeCanvas()}
  function menuBtn(x){return box(x,22,40,40,{attr:'data-act="menu"',bg:CR,r:20,sh:SH2,clip:1,in:box(12,14,16,2,{bg:IN,r:1})+box(12,19,16,2,{bg:IN,r:1})+box(12,24,16,2,{bg:IN,r:1})})}
  var CHEV='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>';
  function buildList(){var L=REG[state.flow],h='',g='';
    L.forEach(function(e){if(e.group!==g){g=e.group;h+=(h?'</ul>':'')+'<div class="sh">'+g+'</div><ul class="sl">'}
      var n=cCount(state.flow,e.id);
      h+='<li><button class="go'+(e.fn?'':' todo')+'" data-id="'+e.id+'"'+(e.id===state.id?' aria-current="true"':'')+'><b>'+e.id+'</b><span>'+e.name+'</span>'+(e.tag?'<em class="tag">'+e.tag+'</em>':'')+'</button>'
        +'<button class="cbtn" data-c="'+e.id+'" aria-label="Comment on '+e.id+'">'+CHEV+(n?'<i>'+n+'</i>':'')+'</button></li>'});
    listEl.innerHTML=h+'</ul>'}
  function syncUI(){
    [].forEach.call(document.querySelectorAll('#flows button'),function(b){b.setAttribute('aria-pressed',b.dataset.f===state.flow)});
    [].forEach.call(document.querySelectorAll('#bps button'),function(b){b.setAttribute('aria-pressed',b.dataset.bp===state.bp)});
    document.getElementById('bpg').style.display=(isNarrow()||state.flow==='exp')?'none':'';
    document.getElementById('cfl').textContent='Comment · '+state.id;
    buildList()}
  function render(){var _e=curEnt();if(_e&&_e.bp){if(!state._bp0)state._bp0=state.bp;if(!isNarrow())state.bp=_e.bp}else if(state._bp0){state.bp=state._bp0;state._bp0=null}applyBP();if(menuOpen)setMenu(false);ledges=[];var ent=curEnt(),s=(ent.fn||ph(ent))();H=s.h;mode=ent.mode||'';HR=ent.hero?ent.hero():null;CVW=HR&&HR.cw?HR.cw:390;CH=mode==='hero'?(HR?HR.y+HR.h:540):H;
  var ACTW=/^(copy|edit|change|delete|resend|skip|later|choose|view|send|continue|open|share|done|cancel|add|set up|text|whatsapp|email|more|paste|scan|max|claim|re-gift|spend|stake|plan|learn|watch|try|stop|report|sign|get|see|yes|use|pay|top up|deposit|withdraw|review|mark|next|\d+[hdmy]\b|24h|7d|1m|1y|5y|opened|sealed|claimed|expired|needs action|all\b|sent|received|self sent|continue lessons)/i,ACTX=/^(send a gift|deposit|withdraw\.|back|learn & unlock|fund this gift|sent gift|gift states|bitcoin\.|your balance|mark as completed|deposit bitcoin|deposit fees|deposit address|sent · \d|opened sep|claimed sep|claimed aug|claimed\b.*\d)$/i;
  function deadFix(){var scr=document.querySelector('.scr');if(!scr)return;scr.querySelectorAll('div').forEach(function(d){if(d.childElementCount||d.closest('[data-act]'))return;var t=(d.textContent||'').trim();if(!t||t.length>34||ACTX.test(t))return;var fs=parseFloat(getComputedStyle(d).fontSize)||0;if(fs>=30)return;var ul=getComputedStyle(d).textDecorationLine==='underline';if(!ACTW.test(t)&&!ul)return;d.setAttribute('data-act','toast');d.setAttribute('data-id',(t.length>24?t.slice(0,22)+'…':t)+' isn’t wired up in this prototype yet.')})}
  var __r0=render;render=function(){__r0();deadFix()};
    cv.style.zIndex=(mode===''||mode==='full')?0:2;if(pile.height!==Math.round(CH*PS))sizePile();
    scr.style.height=H+'px';scr.innerHTML=s.html;var key=state.flow+state.id+state.bp;scr.classList.toggle('noani',key===lastKey);lastKey=key;
    var cap=ent.tag==='capture'||ent.nochrome||(ent.wnc&&WIDE),lx=K>1.28?92:32,ly=K>1.28?26:22;
    chrome.innerHTML=(WIDE&&!cap)?'<div class="t" style="left:'+lx+'px;top:'+(ly+2)+'px;font-weight:700;font-size:24px;color:#141210">gifty</div>'+menuBtn(SW-lx-40):'';
    chrome.style.display=(WIDE&&!cap)?'block':'none';
    syncUI();fit();onScreen();try{window.initDock&&window.initDock()}catch(e){console.error('dock',e)}
    try{var hh='#'+state.flow+'/'+state.id;if(location.hash!==hh)history.replaceState(null,'',hh)}catch(e){}}
  function go(flow,id,push){if(push)hist.push({flow:state.flow,id:state.id});state.flow=flow;state.id=id;render();if(!isNarrow())window.scrollTo(0,0);if(cpop&&!cpop.hidden)setTarget()}
  function goNext(){var ent=curEnt(),t=ent.next||nextBuilt();if(t)go(state.flow,t,1);else toast('That is the last screen in this flow.')}
  function goBack(){var p=hist.pop();if(p)go(p.flow,p.id,0);else{var L=REG[state.flow],i=L.indexOf(curEnt()),j;for(j=i-1;j>=0;j--)if(L[j].fn){go(state.flow,L[j].id,0);return}}}
  function restart(){state.amt=100;state.amtSet=0;state.occ='because';state.occName='Just because';hist=[];var f=REG[state.flow].filter(function(e){return e.fn})[0];go(state.flow,f.id,0)}
  scr.addEventListener('keydown',function(e){if(e.target.id==='amtin'&&e.key==='Enter'){e.preventDefault();e.target.blur()}});
  scr.addEventListener('input',function(e){var el=e.target;if(!el||el.id!=='amtin')return;var d=(el.textContent||'').replace(/\D/g,'').slice(0,5),v=parseInt(d,10)||0;state.amtSet=v>0?1:0;state.amt=v>0?v:100;render();var n=document.getElementById('amtin');if(n){n.focus();var r=document.createRange();r.selectNodeContents(n);r.collapse(false);var s=getSelection();s.removeAllRanges();s.addRange(r)}});
  scr.addEventListener('click',function(e){var a=e.target.closest('[data-act]');if(!a)return;var k=a.dataset.act;
    if(k==='next')goNext();
    else if(k==='back')goBack();
    else if(k==='pclose'){hist=hist.filter(function(q){return !/^P03/.test(q.id)});go('send','S03',0)}
    else if(k==='pick'){state.dock=0;state.asset='btc';state.id='S01b';render()}
    else if(k==='soon')toast((a.dataset.n||'That asset')+' is coming soon. Bitcoin only for now.');
    else if(k==='need')toast('Choose a gift first.');
    else if(k==='amt'){state.amt=+a.dataset.v;state.amtSet=1;render()}else if(k==='needamt')toast('Choose an amount first.')
    else if(k==='occ'){state.occName=a.dataset.v;var m={'Just because':'because','Birthday':'birthday','Graduation':'graduation','Wedding':'wedding','Holiday':'holiday','Christmas':'christmas'}[a.dataset.v];state.occ=m;var cs=document.getElementById('cs'),sl=cs?cs.scrollLeft:0;render();var c2=document.getElementById('cs');if(c2){c2.style.scrollBehavior='auto';c2.scrollLeft=sl;c2.getBoundingClientRect();c2.style.scrollBehavior='smooth';var on=c2.querySelector('[data-v="'+a.dataset.v+'"]');if(on){var tgt=on.offsetLeft+on.offsetWidth/2-c2.clientWidth/2+(on.parentNode.offsetLeft||0);c2.scrollLeft=Math.max(0,tgt)}}setOcc(m,true)}
    else if(k==='toast')toast(a.dataset.id||'');
    else if(k==='goid')go(state.flow,a.dataset.id,1);
    else if(k==='chk'){state.chk=state.chk||{g:1,n:0};var kk2=a.dataset.v;state.chk[kk2]=state.chk[kk2]?0:1;render()}
    else if(k==='rng'){state.rng=a.dataset.id;render()}
    else if(k==='r8f'){state.r8f=a.dataset.id.replace(/_/g,' ');render()}
    else if(k==='s8f'){state.s8f=a.dataset.id.replace(/_/g,' ');render()}
    else if(k==='lesson')lessonOv(+a.dataset.id);
    else if(k==='lsel'){var le=state.les=state.les||[1,1,1,0,0,0];le[+a.dataset.id]=le[+a.dataset.id]?0:1;var yl=window.scrollY;render();window.scrollTo(0,yl)}
    else if(k==='lclose')closeLov();
    else if(k==='toW')go('recv','W01',1);
    else if(k==='toR8')go('recv','R08',1);
    else if(k==='toS8')go('send','S08',1);
    else if(k==='restart')restart();
    else if(k==='tog'){var kk=a.dataset.v,tgt=(kk==='shot'||kk==='ctx')?(state.rep=state.rep||{k:0,sev:1,shot:0,ctx:1,gift:0}):sett();tgt[kk]=tgt[kk]?0:1;var ys=window.scrollY;render();window.scrollTo(0,ys)}
    else if(k==='sec'){state.open=state.open||{};var p=a.dataset.p,v=+a.dataset.v;state.open[p]=state.open[p]===v?-1:v;var ys2=window.scrollY;render();window.scrollTo(0,ys2)}
    else if(k==='signout')go('menu','M05b',1);else if(k==='signin'){toast('This is a prototype, so nothing was signed in.');go('recv','R08',1)}
    else if(k==='chkdel'){state.del=state.del||{ok:0};state.del.ok=state.del.ok?0:1;var yd=window.scrollY;render();window.scrollTo(0,yd)}
    else if(k==='gomenu')go('menu',a.dataset.id,1);
    else if(k==='doc')toast('The full document opens in the real app.');
    else if(k==='rpt'){state.rep=state.rep||{k:0,sev:1,shot:0,ctx:1,gift:0};state.rep[a.dataset.f]=+a.dataset.v;var ys3=window.scrollY;render();window.scrollTo(0,ys3)}
    else if(k==='sendrpt')goNext();
    else if(k==='tosend')go('send','S01b',1);
    else if(k==='copy')toast('Copied. This is a prototype, nothing was sent.');
    e.stopPropagation()});
  document.getElementById('flows').addEventListener('click',function(e){var b=e.target.closest('[data-f]');if(!b)return;hist=[];var f=REG[b.dataset.f].filter(function(x){return x.fn})[0];go(b.dataset.f,f.id,0)});
  document.getElementById('bps').addEventListener('click',function(e){var b=e.target.closest('[data-bp]');if(!b)return;state.bp=b.dataset.bp;var cs=document.getElementById('cs'),sl=cs?cs.scrollLeft:0;render()});
  document.getElementById('restart').addEventListener('click',restart);
  listEl.addEventListener('click',function(e){var b=e.target.closest('[data-id]'),c=e.target.closest('[data-c]');
    if(c){state.id=c.dataset.c;render();openComments(true);return}
    if(b){hist=[];go(state.flow,b.dataset.id,0);if(isNarrow())setDrawer(false)}});
