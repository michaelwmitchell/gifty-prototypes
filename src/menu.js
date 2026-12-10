  /* ================= menu popover + menu pages (new screens, built here) ================= */
  var MENUITEMS=[{t:'Your gifts',f:'recv',id:'R08'},{t:'Your balance',f:'recv',id:'W01'},{t:'Send a gift',f:'send',id:'S01a',div:1},
    {t:'Settings',f:'menu',id:'M01',div:1},{t:'Privacy',f:'menu',id:'M02'},{t:'Terms of service',f:'menu',id:'M03'},{t:'Report an issue',f:'menu',id:'M04n',div:1},{t:'Sign out',f:'menu',id:'M05'}];
  var menuOpen=false;
  function menuHTML(){return MENUITEMS.map(function(m){return '<button type="button" class="mi" data-mf="'+m.f+'" data-mid="'+m.id+'">'+m.t+'</button>'+(m.div?'<i class="md"></i>':'')}).join('')}
  function placeMenu(){var el=document.getElementById('mpop');if(!el)return;var ent=curEnt(),cap=ent.tag==='capture',lx=K>1.28?92:32,mr;
    if(WIDE&&!cap)mr=SW-lx;else mr=B+(WIDE?(CW-390)/2:0)+362;
    el.style.transform='scale('+SC+')';el.style.top=(70*SC)+'px';el.style.right=(SW*SC-mr*SC)+'px'}
  function menuIcon(){var X='<svg viewBox="0 0 40 40" width="100%" height="100%" style="position:absolute;left:0;top:0"><path d="M14 14l12 12M26 14L14 26" stroke="#141210" stroke-width="2" stroke-linecap="round"/></svg>';document.querySelectorAll('[data-act="menu"]').forEach(function(h){if(h.dataset.orig===undefined)h.dataset.orig=h.innerHTML;h.innerHTML=menuOpen?X:h.dataset.orig})}
  function setMenu(on){menuOpen=!!on;try{menuIcon()}catch(e){}var el=document.getElementById('mpop');if(!el)return;el.hidden=!menuOpen;if(menuOpen){el.innerHTML=menuHTML();placeMenu()}}
  document.getElementById('stage').addEventListener('click',function(e){
    var b=e.target.closest('.mi');if(b){setMenu(false);hist.push({flow:state.flow,id:state.id});go(b.dataset.mf,b.dataset.mid,0);return}
    var h=e.target.closest('[data-act="menu"]');if(h){setMenu(!menuOpen);e.stopPropagation();return}
    if(menuOpen&&!e.target.closest('#mpop'))setMenu(false)},true);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&menuOpen)setMenu(false)});
  function mhead(t,sub){return logo()+menu()+hrow(0,' ',' ')+'<div class="hl" style="left:28px;top:'+(sub?118:120)+'px;width:'+(CW-56)+'px;font-size:50px;line-height:52px">'+t+'</div>'}
  function para(x,y,w,t,o){return tx(x,y,t,{s:(o&&o.s)||13,c:(o&&o.c)||MD,w:w,wrap:1,lh:(o&&o.lh)||20})}
  function est(t,w,s,lh){return Math.ceil(t.length*s*.56/w)*lh}
  function toggle(x,y,on,k){return box(x,y,44,26,{bg:on?IN:'#d9d2bf',r:13,attr:'data-act="tog" data-v="'+k+'"',in:box(on?20:2,2,22,22,{bg:CR,r:11})})}
  function chev(x,y){return tx(x,y,'›',{f:6,s:22,c:MU,np:1})}
  var CARD=function(y,h,inner){return box(28,y,CW-56,h,{bg:CR,r:24,sh:SH1})+inner};
  function sett(){var s=state.set=state.set||{g:1,r:1,rd:1,n:0,anim:1,dol:1};return s}
  /* ---------- Settings (long page, grouped cards) ---------- */
  function m01(v){var s0=sett(),s=v==='b'?{g:0,n:0,dol:s0.dol,anim:s0.anim,_x:1}:s0,y=196,o='',W=CW-104;
    function group(label,rows){var pit=rows.map(function(w){return w.p||(w.t==='tog'?68:60)}),tot=pit.reduce(function(a,b){return a+b},0),h=24+18+tot+6,r='',yy=y+22+24,acc=0;r+=tx(52,y+20,label,{f:5,s:10,ls:1.2,c:MU});
      rows.forEach(function(w,i){var ry=yy+acc;acc+=pit[i];
        if(w.t==='tog')r+=tx(52,ry+2,w.l,{f:6,s:14,w:W-60})+tx(52,ry+24,w.sub,{s:11,c:MU,w:W-60,wrap:1,lh:15})+toggle(CW-96,ry+8,s[w.k],s._x&&w.k!=='dol'&&w.k!=='anim'?'x':w.k);
        else if(w.t==='val')r+=tx(52,ry+2,w.l,{f:6,s:14})+tx(52,ry+24,w.v,{s:12,c:MU,w:W-60})+(w.act?tx(CW-52,ry+10,w.act,{f:6,s:13,w:w.aw||100,a:'r',c:w.dis?'#8a8077':IN,attr:'data-act="toast" data-id="'+w.l+' opens in the real app."'}):'');
        else r+=tx(52,ry+10,w.l,{f:6,s:14,c:w.danger?'#b3261e':IN,w:W-40})+chev(CW-62,ry+4).replace('np:1','')+box(28,ry-8,CW-56,52,{attr:w.go?'data-act="gomenu" data-id="'+w.go+'"':'data-act="toast" data-id="'+w.l+' opens in the real app."'});
        if(i<rows.length-1)r+=box(52,ry+pit[i]-10,W,1,{bg:DV})});
      o+=CARD(y,h,r);y+=h+16}
    if(v==='r')group('ACCOUNT',[{t:'val',l:'Your email',v:'jamie.okafor@gmail.com · Where your gift was sent',act:'Change',dis:1,p:72},{t:'val',l:'Sign-in',v:'Google, on this device',act:''}]);
    else group('ACCOUNT',[{t:'val',l:'Name Jamie sees',v:'Uncle Chip',act:'Edit'},v==='b'?{t:'val',l:'Email for gift updates',v:'No email on file',act:'Add your email',aw:150}:{t:'val',l:'Email for gift updates',v:'jamie.okafor@gmail.com',act:'Change'},{t:'val',l:'Sign-in',v:'Google, on this device',act:''}]);
    if(v==='r')group('NOTIFICATIONS',[{t:'link',l:'Stop reminder emails'},{t:'tog',k:'n',l:'News from Gifty',sub:'Occasional product news. Off unless you turn it on.'}]);
    else group('NOTIFICATIONS',[{t:'tog',k:'g',l:'Gift updates by email',sub:v==='b'?'Off. Gifty keeps no email address, so nothing is sent.':'When a gift is funded, opened or claimed.',p:v==='b'?76:0},{t:'tog',k:'n',l:'News from Gifty',sub:'Occasional product news. Off unless you turn it on.'}]);
    group('SECURITY',[{t:'val',l:'Protect your gift',v:'Recovery set up on 2 ways in',act:'Review'}]);
    group('PREFERENCES',[{t:'tog',k:'dol',l:'Show amounts in dollars first',sub:'Bitcoin amounts stay on every receipt.'},{t:'tog',k:'anim',l:'Celebration animations',sub:'The snow globe. Turn off to keep things still.'},{t:'val',l:'Display currency',v:'US dollars (USD)',act:''}]);
    group('YOUR DATA',[{t:'link',l:'Delete my details',danger:1,go:'M06'}]);
    group('HELP AND LEGAL',[{t:'link',l:'Report an issue',go:'M04n'},{t:'link',l:'Privacy',go:'M02'},{t:'link',l:'Terms of service',go:'M03'}]);
    o+=box(28,y,CW-56,56,{bg:'transparent',r:28,b:IN,attr:'data-act="signout"'})+tx(CW/2,y+17,'Sign out',{f:6,s:16,w:CW-56,a:'c',np:1});
    return {h:y+56+60,html:mhead('SETTINGS')+o}}
  /* ---------- Privacy and Terms: accordion docs ---------- */
  var PRIV={intro:'We use your details to deliver gifts and keep your account working. We don’t sell them, and we don’t use your gift message for marketing.',updated:'Draft · Nov 2026 · Pending legal review',
   secs:[
   ['What we collect','When you send a gift: your name, the recipient’s name and email address, the amount, the occasion, your message, and (if you add one) your own email address for gift updates. When you open a gift: your email address and the way you sign in. You sign in with Internet Identity, so we never see your passkey or password. When you report an issue: the gift reference, the time and the app version.'],
   ['How we use it','To deliver gifts and the emails that go with them, to show you your gifts and balance, to answer your reports, to keep Gifty from being used to harm others, and to understand how the product is doing in totals, not about you. We don’t use your gift message for marketing.'],
   ['Who can see what','The person you send to sees your name, the occasion and your message. You see the gifts you’ve sent and their status, never the recipient’s balance. Bitcoin amounts for each gift account are visible on the public ledger, the way any bitcoin transaction is. Only the Gifty team members who need it to run the service can see account records.'],
   ['Who we share it with','Companies that help us run Gifty: an email provider (Resend) that sends gift emails and keeps their content for about 30 days and backups for 7, stored in the US; the Internet Computer network that runs Gifty’s protocol; a public DNS service your browser asks to pick the right sign-in button; and a public price service for the bitcoin price. We share only what each one needs to do its job.'],
   ['How long we keep it','A gift you start but don’t fund closes after 30 days, and its message is deleted. A funded gift waits for the recipient until its return date. Account records stay while your account is open. Email providers and backups keep copies for the periods above.'],
   ['Your choices','Change your email for gift updates, or turn those emails off, at any time in settings. Turn news from Gifty on or off. Choose delete my details in settings and it’s done right away. If you haven’t opened a gift yet, email support@giftylabs.io from the address the gift was sent to and we’ll delete after confirming it’s you.'],
   ['Email from Gifty','Gift emails come from gifts.giftylabs.io. Updates about your gifts stop when you turn them off in settings. News from Gifty is separate, comes from its own address, and has an unsubscribe link in every message.'],
   ['Security','We work to protect your details with access limits, secure connections and regular reviews. No service can promise perfect security, so we tell you quickly if something affects your details.'],
   ['Children','Gifty is for people 18 and older. If you think a child has used it, tell us and we’ll look into it.'],
   ['Changes and contact','If we change this policy in a way that matters, we’ll tell you in the app and by email before it applies. Questions or requests: support@giftylabs.io.']]};
  var TERMS={intro:'Gifty lets you give bitcoin by email, priced in dollars. Please check the details before you send. These are draft terms.',updated:'Draft · Nov 2026 · Pending legal review',
   secs:[
   ['What Gifty is','Gifty is an app for giving bitcoin to someone by email, with an optional message, lessons and a claim date. You choose an amount in dollars; the recipient receives bitcoin. Gifty is not a bank, and it isn’t investment advice.'],
   ['Who can use it','You must be 18 or older and able to enter into a contract, and you can’t use Gifty where it isn’t permitted or if you’re on a sanctions list. We may limit availability in some places.'],
   ['Your account and signing in','You sign in with Internet Identity. You are responsible for keeping your ways in and your recovery set up. If you lose every way in, we may not be able to restore access.'],
   ['Sending a gift','You pick the amount and the recipient, check the review screen, and fund the gift. The dollar amount is converted to bitcoin at the price shown when you fund it. Check the recipient’s email address: once a gift is claimed it can’t be taken back. If a gift isn’t funded in 30 days it closes.'],
   ['Receiving a gift','A recipient signs in, completes any lessons the sender chose, and claims the gift once its claim date has passed. A gift must be opened before its return date; after that it returns to the sender and can no longer be opened.'],
   ['Fees','Processing and network fees are shown on the review screen before you send. Fees can change, and the amounts shown there are what apply to that gift.'],
   ['Bitcoin and price changes','Bitcoin’s price can rise or fall between sending and claiming. Gifty doesn’t guarantee any value or return, and a gift’s dollar value is not fixed.'],
   ['What you can’t do','Don’t use Gifty to break the law, defraud or harass anyone, send messages that are unlawful or abusive, or interfere with the service. We can pause or end access if you do.'],
   ['Messages and media','You’re responsible for what you write or upload to a gift. Keep it to things you have the right to share.'],
   ['Availability and changes','We may update, pause or change Gifty, including pausing the protocol for safety or maintenance. We’ll tell you about changes that matter.'],
   ['Our responsibility','Gifty is provided as available. To the extent the law allows, we’re not responsible for losses caused by things outside our control, such as network problems, a mistyped address, or price changes. Nothing here limits rights the law gives you.'],
   ['Disagreements and contact','Governing law and how disputes are handled will be set out here once counsel finalises them. Questions: support@giftylabs.io.']]};
  function docPage(pid,title,D,btn){var ev=function(t,w,s,lh){return Math.ceil(t.length*s*.49/w)*lh};var dy=title.indexOf('<br>')>0?46:0,o='',W=CW-104;
    var ih=ev(D.intro,W,14,20.3);
    o+=CARD(186+dy,ih+66,tx(52,206+dy,'THE SHORT VERSION',{f:5,s:12,ls:1.1,c:MU})+para(52,232+dy,W,D.intro,{s:14,c:IN,lh:20.3}));
    var y=186+dy+ih+66+16,inner='',cy=y+36;
    D.secs.forEach(function(sc,i){var h=ev(sc[1],W,14,20.3);
      inner+=tx(52,cy,(i+1)+'.  '+sc[0],{f:6,s:14,w:W,np:1})+para(52,cy+26,W,sc[1],{s:14,c:MU,lh:20.3});
      cy+=26+h+16;
      if(i<D.secs.length-1){inner+=box(52,cy,W,1,{bg:DV});cy+=17}});
    o+=CARD(y,cy-y+16,inner);y=cy+16+16;
    o+=tx(CW/2,y,D.updated,{s:12,c:IN,w:CW-56,a:'c',np:1});
    return {h:y+17+40,html:mhead(title,title.length>14)+o}}
  function m02(){return docPage('m02','PRIVACY',PRIV,'Read the full Privacy Policy')}
  function m03(){return docPage('m03','TERMS OF<br>SERVICE',TERMS,'Read the full Terms of Service')}
  /* ---------- Report an issue ---------- */
  var RPT=['Something broke','A gift problem','A payment or fee','An idea','Something else'],SEV=['I can’t continue','It’s annoying','Just letting you know'];
  function m04(){var r=state.rep=state.rep||{k:0,sev:1,shot:0,ctx:1,reply:1,gift:1},o='',y=232;
    o+=para(28,y,CW-56,'Tell us what happened and we’ll look into it. Gift problems get looked at first.',{s:14});y+=56;
    o+=tx(28,y,'WHAT KIND OF ISSUE?',{f:5,s:12,ls:1.1,c:MU});y+=30;
    var cx=28;RPT.forEach(function(t,i){var w=t.length*8.2+32;if(cx+w>CW-28){cx=28;y+=42}o+=box(cx,y,w,34,{bg:i===r.k?IN:CR,r:17,sh:i===r.k?null:SH2,attr:'data-act="rpt" data-f="k" data-v="'+i+'"'})+tx(cx+w/2,y+8,t,{f:5,s:14,c:i===r.k?CR:MD,w:w,a:'c',np:1});cx+=w+8});y+=50;
    o+=tx(28,y,'HOW BAD IS IT?',{f:5,s:12,ls:1.1,c:MU});y+=30;cx=28;
    SEV.forEach(function(t,i){var w=t.length*8.2+32;if(cx+w>CW-28){cx=28;y+=42}o+=box(cx,y,w,34,{bg:i===r.sev?IN:CR,r:17,sh:i===r.sev?null:SH2,attr:'data-act="rpt" data-f="sev" data-v="'+i+'"'})+tx(cx+w/2,y+8,t,{f:5,s:14,c:i===r.sev?CR:MD,w:w,a:'c',np:1});cx+=w+8});y+=50;
    o+=CARD(y,179,tx(52,y+20,'WHAT HAPPENED',{f:5,s:12,ls:1.1,c:MU})+box(52,y+46,CW-104,96,{bg:'#efe9dc',r:14})+'<div class="t w" contenteditable="true" spellcheck="false" style="left:68px;top:'+(y+58)+'px;width:'+(CW-136)+'px;font-size:14px;line-height:20.3px;height:80px;overflow:hidden;color:'+MU+'">What were you trying to do, and what did you see instead?</div>'+tx(CW-52-100,y+142,'0 / 1000',{s:12,c:MU,w:100,a:'r',np:1}));y+=179+16;
    o+=CARD(y,172,tx(52,y+20,'WHICH GIFT IS THIS ABOUT?',{f:5,s:12,ls:1.1,c:MU})+box(52,y+46,CW-104,57,{bg:'#efe9dc',r:14,attr:'data-act="rpt" data-f="gift" data-v="'+(r.gift?0:1)+'"'})+tx(68,y+65.5,r.gift?'Jamie · ≈$100 · Gifty ref GFT-4821':'Not about a specific gift',{f:5,s:14,c:MD,w:CW-150,np:1})+chev(CW-72,y+62)+tx(52,y+113,'Attach a screenshot',{f:5,s:14})+toggle(CW-96,y+119.5,r.shot,'shot')+tx(52,y+135,'Cover anything private first.',{s:12,c:MU}));y+=172+16;
    o+=CARD(y,r.ctx?212:104,tx(52,y+20,'WHAT WE SEND WITH IT',{f:5,s:12,ls:1.1,c:MU})+tx(52,y+50,'Include technical details',{f:5,s:14})+toggle(CW-96,y+46,r.ctx,'ctx')+(r.ctx?para(52,y+84,CW-104,'The gift reference, the time, the app version, your device and browser, and the screen you were on. Never your gift link, your message or your sign-in details.',{s:12,lh:16.8})+box(52,y+164,CW-104,1,{bg:DV})+tx(52,y+175,'Reply to jamie.okafor@gmail.com',{s:12,c:MU,w:CW-104}):''));y+=(r.ctx?212:104)+16;
    o+=cta(y,'Send report','sendrpt');
    return {h:y+56+60,html:mhead('REPORT AN<br>ISSUE')+o}}
  function m04b(){var d=0;
    if(WIDE){var k=K,X=wg(32,220),W=wg(770,840),h=wg(70,73),P=32,G=function(t,y,fs,o){o=o||{};o.s=fs/k;o.lh=(o.lh||fs*1.4)/k;o.w=(W-2*P)/k;o.wrap=1;return tx((X+P)/k-B,y/k,t,o)};
      var c1y=wg(272,286),c1h=wg(190,184),c2y=wg(482,490),c2h=wg(122,127);
      var card=function(y,hh,inner){return box(X/k-B,y/k,W/k,hh/k,{bg:CR,r:24/k,sh:SH1})+inner};
      return {h:853,html:logo()+menu()+hrow(0,' ',' ').replace('left:28px;top:78px','left:'+(X/k-B)+'px;top:78px')+whl(X,wg(151,163),W,wg(62.5,65),'THANKS. WE GOT IT.')
      +para(X/k-B,wg(229,243)/k,W/k,'Your report is with the Gifty team. We’ll reply by email, usually within one business day.',{s:16/k,c:IN,lh:23/k})
      +card(c1y,c1h,G('YOUR REPORT',wg(296,310),wg(14,16),{f:5,ls:1.1,c:MU})+G('GFT-R-20418',wg(325,342),wg(27.5,28.6),{f:6,lh:wg(41,43)})+G('Gift problem · Jamie · ≈$100',wg(376,395),wg(18,14),{c:MU})+G('Keep this number if you write to support@giftylabs.io.',wg(412,426),wg(18,14),{c:MU}))
      +card(c2y,c2h,G('WHAT HAPPENS NEXT',wg(506,514),wg(14,16),{f:5,ls:1.1,c:MU})+G('We look at it, reply by email, and you can follow it under settings, your reports. Add more detail by replying to our email.',wg(535,546),wg(20,14),{c:MU}))
      +wbtn(X,W,wg(624,637),h,'Back to your gifts',1,'data-act="toR8"')}}
    d=0;return {h:853,html:logo()+menu()+hrow(0,' ',' ')+'<div class="hl" style="left:28px;top:124px;width:'+(CW-56)+'px;font-size:50px;line-height:.92;white-space:normal">THANKS. WE GOT IT.</div>'
    +para(28,232+d,CW-56,'Your report is with the Gifty team. We’ll reply by email, usually within one business day.',{s:14,c:IN,lh:20.3})
    +CARD(288+d,166,tx(52,308+d,'YOUR REPORT',{f:5,s:12,ls:1.1,c:MU})+tx(52,334+d,'GFT-R-20418',{f:6,s:22})+tx(52,375+d,'Gift problem · Jamie · ≈$100',{s:12,c:MU})+para(52,400+d,CW-104,'Keep this number if you write to support@giftylabs.io.',{s:12,c:MU,lh:16.8}))
    +CARD(470+d,120,tx(52,490+d,'WHAT HAPPENS NEXT',{f:5,s:12,ls:1.1,c:MU})+para(52,516+d,CW-104,'We look at it, reply by email, and you can follow it under settings, your reports. Add more detail by replying to our email.',{s:12,c:MU,lh:16.8}))
    +box(28,606+d,CW-56,56,{bg:IN,r:28,attr:'data-act="toR8"'})+tx(CW/2,622+d,'Back to your gifts',{f:6,s:16,c:CR,w:CW-56,a:'c',np:1})}}
  function m06(){var d=state.del=state.del||{ok:0};
    var ACT=d.ok?'data-act="next"':'data-act="toast" data-id="Tick the box to continue."',BG=d.ok?'#a3331e':'#d9d2bf',INT='This removes your name, your email for gift updates and your report history from Gifty. It happens right away and can’t be undone.',BODY='Gifts you have sent stay with the people you sent them to. Gifts waiting for you stay yours until their return date, but we can no longer email you about them. Signing in again later starts a fresh account.';
    if(WIDE){var X=wg(32,220),W=wg(770,840),k=K,cb=wg(25,26),ch=wg(145,120),cy=wg(295,309),ky=wg(464,453),by=wg(513,503),cn=wg(603,595.8),h=wg(70,72.8);
      return {h:844,html:logo()+menu()+hrow(0,' ',' ').replace('left:28px;top:78px','left:'+(X/k-B)+'px;top:78px')+whl(X,wg(151,163),W,wg(62.5,65),'DELETE MY DETAILS')
      +para(X/k-B,wg(229,243)/k,W/k,INT,{s:16/k,c:IN,lh:23/k})
      +box(X/k-B,cy/k,W/k,ch/k,{bg:CR,r:24/k,sh:SH2})+tx((X+32)/k-B,(cy+wg(24,24))/k,'WHAT HAPPENS',{f:5,s:wg(14,16)/k,ls:1.1,c:MU,w:(W-64)/k})+para((X+32)/k-B,(cy+wg(53,56))/k,(W-64)/k,BODY,{s:wg(20,14)/k,lh:wg(22,20)/k})
      +box(X/k-B,ky/k,cb/k,cb/k,{bg:d.ok?IN:'transparent',r:cb*0.3/k,b:IN,attr:'data-act="chkdel"'})+(d.ok?tx((X+cb/2-8)/k-B,(ky+cb/2-11)/k,'✓',{f:6,s:14/k,c:CR,a:'c',w:16/k,np:1}):'')+tx((X+wg(41,42))/k-B,(ky+2.5)/k,'I understand this can’t be undone.',{f:5,s:16/k,w:(W-50)/k,np:1,attr:'data-act="chkdel"'})
      +wbtn(X,W,by,h,'Delete my details',1,ACT).replace('background:#141210','background:'+BG)
      +tx((X+W/2)/k-B,cn/k,'Cancel',{f:5,s:16/k,c:MU,w:W/k,a:'c',attr:'data-act="gomenu" data-id="M01"'})}}
    return {h:844,html:mhead('DELETE MY<br>DETAILS')
    +para(28,232,CW-56,INT,{s:14,c:IN})
    +CARD(308,151,tx(52,328,'WHAT HAPPENS',{f:5,s:12,ls:1.1,c:MU})+para(52,354,CW-104,BODY,{s:12,lh:18}))
    +box(28,479,20,20,{bg:d.ok?IN:'transparent',r:6,b:IN,attr:'data-act="chkdel"'})+(d.ok?tx(28,481,'✓',{f:6,s:14,c:CR,a:'c',w:20,np:1}):'')+tx(60,480,'I understand this can’t be undone.',{f:5,s:14,w:CW-90,np:1,attr:'data-act="chkdel"'})
    +box(28,519,CW-56,56,{bg:BG,r:28,attr:ACT})+tx(CW/2,535,'Delete my details',{f:6,s:16,c:CR,w:CW-56,a:'c',np:1})
    +tx(CW/2,591,'Cancel',{f:5,s:14,c:MU,w:CW-56,a:'c',attr:'data-act="gomenu" data-id="M01"'})}}
  function m06b(){return {h:844,html:logo()+menu()+hrow(0,' ',' ')+'<div class="hl" style="left:28px;top:118px;width:'+(CW-56)+'px;font-size:50px;line-height:52px">DONE.<br>YOUR DETAILS<br>ARE GONE.</div>'
    +para(28,278,CW-56,'We’ve removed your name, your email for gift updates and your report history. You’ll get a confirmation email at jamie.okafor@gmail.com, the last one we send.',{s:14})
    +cta(378,'Back to Gifty','tosend')}}
  function wg(t,d){return K>1.27?d:t}
  function wbtn(X,W,y,h,t,dark,act){var k=K;X=X-B*k;return box(X/k,y/k,W/k,h/k,dark?{bg:IN,r:h/k/2,attr:act}:{bg:'transparent',r:h/k/2,b:IN,bw:1.5,attr:act})+tx((X+W/2)/k,y/k+(h/k-24)/2,t,{f:6,s:16,c:dark?CR:IN,w:W/k,a:'c',np:1})}
  function whl(X,Y,W,fs,t){return '<div class="hl" style="left:'+(X/K-B)+'px;top:'+Y/K+'px;width:'+W/K+'px;font-size:'+fs/K+'px;line-height:.92;white-space:normal">'+t+'</div>'}
  function m05(){var act1='data-act="signin"';
    if(WIDE){var X=wg(32,220),W=wg(770,840),k=K,h=wg(70,73);
      return {h:844,html:logo()+menu()+hrow(0,' ',' ').replace('left:28px;top:78px','left:'+(X/k-B)+'px;top:78px')+whl(X,wg(151,163),W,wg(62.5,65),'SIGN IN TO GIFTY')
      +para(X/k-B,wg(229,243)/k,W/k,'Use the same way you signed in when you opened your first gift.',{s:16/k,c:IN,lh:22/k})
      +wbtn(X,W,wg(272,286),h,'Continue with Google',1,act1)+wbtn(X,W,wg(362,379),h,'Continue with Internet Identity',0,act1)
      +tx((X+W/2)/k-B,wg(452,472)/k,'New to Gifty? You’ll get one when someone sends you a gift, or you can send one yourself.',{s:14/k,lh:20/k,c:IN,w:W/k,a:'c',wrap:1})
      +tx((X+W/2)/k-B,wg(492,515)/k,'Don’t have an account? Send a gift',{f:6,s:16/k,w:W/k,a:'c',attr:'data-act="tosend"',np:1})}}
    var b=function(y,t,dark){return box(28,y,CW-56,56,dark?{bg:IN,r:28,attr:act1}:{bg:'transparent',r:28,b:IN,bw:1.5,attr:act1})+tx(CW/2,y+16,t,{f:6,s:16,c:dark?CR:IN,w:CW-56,a:'c',np:1})};
    return {h:844,html:logo()+menu()+hrow(0,' ',' ')+'<div class="hl" style="left:28px;top:124px;width:'+(CW-56)+'px;font-size:50px;line-height:.92;white-space:normal">SIGN IN TO GIFTY</div>'
    +para(28,232,CW-56,'Use the same way you signed in when you opened your first gift.',{s:14,c:IN,lh:20.3})
    +b(288,'Continue with Google',1)+b(360,'Continue with Internet Identity')
    +tx(CW/2,432,'New to Gifty? You’ll get one when someone sends you a gift, or you can send one yourself.',{s:12,lh:16.8,c:IN,w:CW-56,a:'c',wrap:1})
    +tx(CW/2,482,'Don’t have an account? Send a gift',{f:6,s:14,w:CW-56,a:'c',attr:'data-act="tosend"',np:1})}}
  function m05b(){var A1='data-act="gomenu" data-id="M05"',A2='data-act="tosend"',T='You’ve been signed out on this device. Your gifts and balance are still here when you sign back in.';
    if(WIDE){var X=wg(32,220),W=wg(770,840),k=K,h=wg(70,73);
      return {h:844,html:logo()+menu()+whl(X,wg(151,163),W,wg(62.5,65),'YOU’RE SIGNED OUT.')
      +para(X/k-B,wg(229,243)/k,W/k,T,{s:16/k,c:IN,lh:23/k})
      +wbtn(X,W,wg(295,286),h,'Sign in',1,A1)+wbtn(X,W,wg(385,379),h,'Send a gift',0,A2)}}
    var b=function(y,t,dark,act){return box(28,y,CW-56,56,dark?{bg:IN,r:28,attr:act}:{bg:'transparent',r:28,b:IN,bw:1.5,attr:act})+tx(CW/2,y+16,t,{f:6,s:16,c:dark?CR:IN,w:CW-56,a:'c',np:1})};
    return {h:844,html:logo()+menu()+'<div class="hl" style="left:28px;top:124px;width:'+(CW-56)+'px;font-size:50px;line-height:.92;white-space:normal">YOU’RE SIGNED OUT.</div>'
    +para(28,232,CW-56,T,{s:14,c:IN,lh:20.3})
    +b(308,'Sign in',1,A1)+b(380,'Send a gift',0,A2)}}
  function w01(){var row=function(y,n,sub,amt,act){return box(28,y,CW-56,76,{bg:CR,r:20,sh:SH2,attr:act})+box(44,y+16,44,44,{in:BTC})+tx(100,y+16,n,{f:6,s:15,np:1})+tx(100,y+40,sub,{s:11,c:MU,np:1})+tx(CW-44,y+22,amt,{f:6,s:15,w:140,a:'r',np:1})};
    return {h:844,html:logo()+menu()+hrow(0,' ',' ')+'<div class="hl" style="left:28px;top:120px;width:'+(CW-56)+'px;font-size:50px;line-height:52px">YOUR<br>BALANCE</div>'
    +box(28,246,CW-56,150,{bg:CR,r:26,sh:SH1})+tx(52,268,'TOTAL',{f:5,s:10,ls:1.2,c:MU})+tx(52,288,'$'+(state.bal||100).toFixed(2),{f:6,s:40,lh:48})+tx(52,346,'0.00120 BTC · 120,000 sat',{s:12,c:MU})
    +tx(28,420,'ASSETS',{f:5,s:10,ls:1.2})+row(444,'Bitcoin','0.00120 BTC','$'+(state.bal||100).toFixed(2),'data-act="soon" data-n="Bitcoin details"')
    +box(28,716,(CW-68)/2,56,{bg:IN,r:28,sh:SH2,attr:'data-act="soon" data-n="Deposit"'})+tx(28+(CW-68)/4,733,'Deposit',{f:6,s:16,c:CR,w:(CW-68)/2,a:'c',np:1})
    +box(40+(CW-68)/2,716,(CW-68)/2,56,{bg:CR,r:28,sh:SH2,attr:'data-act="soon" data-n="Withdraw"'})+tx(40+(CW-68)/2*1.5,733,'Withdraw',{f:6,s:16,w:(CW-68)/2,a:'c',np:1})}}
