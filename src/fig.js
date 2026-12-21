  /* ================= Figma line-format screens -> HTML, adapted to the column width CW ================= */
  var FIGGEN={};
  var FIGFONT={P3:[300,"'Poppins'"],P4:[400,"'Poppins'"],P5:[500,"'Poppins'"],P6:[600,"'Poppins'"],P7:[700,"'Poppins'"],PI:[400,"'Poppins'"],OB:[700,"'Oswald'"],MM:[500,"'JetBrains Mono'"]};
  function fcol(s){if(!s)return 'transparent';var a=1,i=s.indexOf('/');if(i>0){a=+s.slice(i+1);s=s.slice(0,i)}var n=parseInt(s.slice(1),16);return a<1?'rgba('+(n>>16&255)+','+(n>>8&255)+','+(n&255)+','+a+')':'#'+('000000'+n.toString(16)).slice(-6)}
  function fadapt(x,w){var d=CW-390;if(!d)return [x,w];var L=x,R=390-x-w;
    if(R<=62&&w>=150&&L<=110)return [x,w+d];if(R<=62||(w<=30&&R<=75&&L>=240))return [x+d,w];if(Math.abs(L-R)<=8)return [x+d/2,w];return [x,w]}
  function approx(t){if(/^(S0[1-7]|T0[1-3])/.test(state.id||''))return t;return t.replace(/(^|[^≈\w.,])(\$\d)/g,'$1≈$2')}
  function ftxt(t){var A=AMT[state.amt]||AMT[100];t=occSub(approx(t));return t.replace(/\$100\b/g,'$'+state.amt).replace(/0\.00120?5? BTC/g,A.btc+' BTC').replace(/\\n/g,'<br>')}
  function fkv(tok,k){for(var i=0;i<tok.length;i++)if(tok[i].indexOf(k+'=')===0)return tok[i].slice(k.length+1);return null}
  function ficon(name,x,y,w,h,c){var s='';
    if(/BTC/.test(name))s=BTC;else if(/warning/.test(name))s=IC.warn;else if(/arrow-ri/.test(name))s=IC.arr;else if(/qr/.test(name))s=IC.qr;else if(/check|ok/.test(name))s=IC.ok;else if(/clock|time/.test(name))s=IC.clk;
    else if(/play/.test(name))s='<svg viewBox="0 0 22 22" width="100%" height="100%"><path d="M6 3.5v15l13-7.5z" fill="'+(c||IN)+'"/></svg>';
    else if(name==='lock')s='<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="5" y="10.5" width="14" height="10" rx="2" fill="'+(c||IN)+'"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" fill="none" stroke="'+(c||IN)+'" stroke-width="2.2"/></svg>';
    else if(name==='arrdn')s='<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 4v15M5.5 12.5L12 19l6.5-6.5" fill="none" stroke="'+(c||IN)+'" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    else if(name==='arrup')s='<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 20V5M5.5 11.5L12 5l6.5 6.5" fill="none" stroke="'+(c||IN)+'" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    else if(name==='arrne')s='<svg viewBox="0 0 24 24" width="100%" height="100%"><circle cx="12" cy="12" r="11" fill="none" stroke="'+(c||IN)+'" stroke-width="1.6"/><path d="M8.5 15.5l7-7M9.5 8.5h6v6" fill="none" stroke="'+(c||IN)+'" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    else if(name==='tick')s='<svg viewBox="0 0 20 20" width="100%" height="100%"><path d="M4.5 10.5l3.8 3.8 7.2-8.6" fill="none" stroke="'+(c||IN)+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    else if(name==='caret-left')s='<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M15 5l-7 7 7 7" fill="none" stroke="'+(c||IN)+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    else if(/^ETH/.test(name))s=ETHG;
    else if(/^SOL/.test(name))s='<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M5 6.5h15l-2.5 3H2.5zM5 14.5h15l-2.5 3H2.5zM2.5 10.5h15l2.5 3H5z" fill="#8a5cf0"/></svg>';
    else if(name==='chevd')s='<svg viewBox="0 0 12 12" width="100%" height="100%"><path d="M2.5 4.5L6 8l3.5-3.5" fill="none" stroke="'+(c||IN)+'" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    else if(/close/.test(name))s='<svg viewBox="0 0 20 20" width="100%" height="100%"><path d="M5 5l10 10M15 5L5 15" stroke="'+(c||IN)+'" stroke-width="2" stroke-linecap="round"/></svg>';
    else if(/^lock/.test(name))s='<svg viewBox="0 0 16 16" width="100%" height="100%"><rect x="3.2" y="7" width="9.6" height="7" rx="2" fill="none" stroke="'+(c||IN)+'" stroke-width="1.4"/><path d="M5.3 7V5.2a2.7 2.7 0 015.4 0V7" fill="none" stroke="'+(c||IN)+'" stroke-width="1.4"/></svg>';
    else if(/^act_/.test(name)){var AI={regift:'<rect x="3" y="8" width="16" height="10" rx="2"/><path d="M2.5 5.5h17v2.5h-17zM11 5.5V18M11 5.5C9 2 5.5 3.5 7.5 5.5M11 5.5C13 2 16.5 3.5 14.5 5.5"/>',transfer:'<path d="M4 8h13M13 4l4 4-4 4M18 15H5M9 11l-4 4 4 4"/>',claim:'<path d="M11 3v11M6.5 10l4.5 4.5L15.5 10M4 18h14"/>',spend:'<path d="M5 7h12l-1 11H6zM8 7V6a3 3 0 016 0v1"/>',stake:'<path d="M11 3l8 4-8 4-8-4zM3 11l8 4 8-4M3 15l8 4 8-4"/>',plan:'<path d="M3 5l5-2 6 2 5-2v14l-5 2-6-2-5 2zM8 3v14M14 5v14"/>'};s='<svg viewBox="0 0 22 22" width="100%" height="100%" fill="none" stroke="'+(c||IN)+'" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+(AI[name.slice(4)]||'')+'</svg>'}
    else if(/Mini_card/.test(name))return box(x,y,w,h,{bg:IN,r:12,in:box(8,12,24,24,{in:BTC})});
    else if(/Chart_._line/.test(name))s='<svg viewBox="0 0 290 84" preserveAspectRatio="none" width="100%" height="100%"><polyline points="0,70 40,60 80,66 120,40 160,48 200,25 240,30 290,8" fill="none" stroke="'+(/D$/.test(name)?'#141210':'#d9a800')+'" stroke-width="2.5" stroke-linejoin="round"/>'+(/D$/.test(name)?'<circle cx="288" cy="8" r="5" fill="#141210" stroke="#ffd000" stroke-width="2"/>':'')+'</svg>';
    else if(/Chart_._area/.test(name))s='<svg viewBox="0 0 290 93" preserveAspectRatio="none" width="100%" height="100%"><polygon points="0,70 40,60 80,66 120,40 160,48 200,25 240,30 290,8 290,93 0,93" fill="url(#gg)"/><defs><linearGradient id="gg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd000" stop-opacity=".55"/><stop offset="1" stop-color="#ffd000" stop-opacity="0"/></linearGradient></defs></svg>';
    else if(name==='Vector')return '';
    else s='<svg viewBox="0 0 20 20" width="100%" height="100%"><circle cx="10" cy="10" r="8" fill="none" stroke="'+(c||IN)+'" stroke-width="1.6"/></svg>';
    return box(x,y,w,h,{in:s})}
  /* spec: {id, lines (text), acts:{label:act}, hits:[[x,y,w,h,act]], step:n, title} */
  var RNG={'24H':'▲ 2.4% today','7D':'▲ 5.1% this week','1M':'▲ 8.7% this month','1Y':'▲ 31.2% this year','5Y':'▲ 214% in 5 years','MAX':'▲ 380% all time'};
  function rngFix(L){if(L.indexOf('| 24H')<0)return {l:L,h:[]};var cur=state.rng||'1Y',hits=[],cy=0;
    L=L.replace(/B \d+ [\d.]+ 44 28 c=#141210 r=(?:14|999)\n/,'');
    L=L.replace(/X (\d+) ([\d.]+) 44 (15|18) C P6 (10|12) #[0-9a-f]+ 0 0 - \| (24H|7D|1M|1Y|5Y|MAX)/g,function(m,x,y,hh,fs,t){var on=t===cur;cy=+y-7;hits.push([+x,cy,44,28,'rng:'+t]);return (on?'B '+x+' '+cy+' 44 28 c=#141210 r=999\n':'')+'X '+x+' '+y+' 44 '+hh+' C P6 '+fs+' '+(on?'#fbf7ee':'#62594f')+' 0 0 - | '+t});
    L=L.replace(/X (\d+) ([\d.]+) (?:90 17 L P6 11 #3f7d58|83 18 L P6 12 #2f6b47) 0 0 - \| ▲ 2\.4% today/,function(m,x,y){return 'X '+x+' '+y+' 130 18 L P6 12 #2f6b47 0 0 - | '+RNG[cur]});
    L=L.replace(/X 148 ([\d.]+) 154 17 L P4 12 #62594f 0 16\.8 - \| (0\.\d+ BTC · )/,function(m,y,t){return 'X '+(50+Math.ceil(RNG[cur].length*7.2)+14)+' '+y+' 200 17 L P4 12 #62594f 0 16.8 - | '+t});
    return {l:L,h:hits}}
  function genMerge(key){var D=FIGDATA[key],G=FIGGEN[key];if(!G||!D)return D;var old=(D.lines||'').split('\n'),hd=[],i=0;for(;i<old.length;i++){if(old[i].charAt(0)==='#'||old[i].indexOf('hdr')===0||/^P \d/.test(old[i]))hd.push(old[i]);else break}
    var g=G.split('\n'),h=g[0],o=Object.assign({},D);if(/nohdr/.test(h)){hd=hd.filter(function(q){return q.charAt(0)==='#'});h=h.replace(' nohdr','')}var t=hd.length&&hd[0].charAt(0)==='#'?hd[0].replace(/ h=\d+/,'')+' '+h.slice(2):'# '+key+' '+h.slice(2);o.lines=[t].concat(hd.slice(1),g.slice(1)).join('\n');return o}
  function figScreen(key){return function(){var D0=genMerge(key),rf=rngFix(D0.lines),D=Object.assign({},D0,{lines:rf.l,hits:(D0.hits||[]).concat(rf.h.map(function(q){return q.slice()}))}),lines=D.lines.split('\n'),o='',sy=0,sx=0,sh=0,sstack=null,sver=false,sc=null,h=844,btns=[],texts=[],barN=0,barT=0,cmax=0,hdr=null,i,t,tok,ln;
    for(i=0;i<lines.length;i++){ln=lines[i];if(!ln||ln.charAt(0)==='#'){if(ln.charAt(0)==='#'){var m=/ h=(\d+)/.exec(ln);if(m)h=+m[1]}continue}
      if(ln.charAt(0)==='S'&&ln.charAt(1)===' '){var sp=ln.split(' ');sstack=o;o='';sy=+sp[1];sh=+sp[2];sc=sp[3]==='c'?[+sp[4],+sp[5]]:null;continue}
      if(ln.indexOf('SY ')===0){var sq=ln.split(' ');sstack=o;o='';sx=+sq[1];sy=+sq[2];sver=[+sq[3],+sq[4],+sq[5]];continue}
      if(ln.charAt(0)==='H'&&ln.charAt(1)===' '){var hq=ln.split(' ');var hr=fadapt(+hq[1]-sx,+hq[3]);var ha=hq[5];o+=box(sver?+hq[1]-sx:hr[0],+hq[2]-sy,sver?+hq[3]:hr[1],+hq[4],{attr:'data-act="'+ha.split(':')[0]+'"'+(ha.indexOf(':')>0?' data-id="'+ha.slice(ha.indexOf(':')+1).replace(/_/g,' ')+'"':'')});continue}
      if(ln==='E'&&sver){var ah=fadapt(sx,sver[0]);o=sstack+'<div style="position:absolute;left:'+ah[0]+'px;top:'+sy+'px;width:'+ah[1]+'px;height:'+sver[1]+'px;overflow-y:auto;overflow-x:hidden;scrollbar-width:none;border-radius:'+sver[2]+'px"><div style="position:relative;width:'+ah[1]+'px;height:'+Math.max(sver[1],cmax)+'px">'+o+'</div></div>';sy=0;sx=0;sstack=null;sver=false;continue}
      if(ln==='E'&&sc){o=sstack+'<div class="cs" style="position:absolute;left:'+sc[0]+'px;top:'+sy+'px;width:'+sc[1]+'px;height:'+sh+'px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none"><div style="position:relative;width:760px;height:'+sh+'px"><div style="position:absolute;left:'+(-sc[0])+'px;top:0;width:'+(760+sc[0])+'px;height:'+sh+'px">'+o+'</div></div></div>';sy=0;sstack=null;sc=null;continue}
      if(ln==='E'){var fm=WIDE?fadeMask(FADE):'';o=sstack+'<div class="cs" style="position:absolute;left:'+(-B)+'px;top:'+sy+'px;width:'+SW+'px;height:'+sh+'px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;'+(WIDE?'-webkit-mask-image:'+fm+';mask-image:'+fm+';':'')+'"><div style="position:relative;width:'+(830+2*B)+'px;height:'+sh+'px"><div style="position:absolute;left:'+B+'px;top:0;width:830px;height:'+sh+'px">'+o+'</div></div></div>'+glass(-B,sy,SW,sh);sy=0;sstack=null;continue}
      if(ln==='hdr'||ln.indexOf('hdr ')===0){hdr=ln.slice(4);continue}
      if(ln.charAt(0)==='P'&&ln.charAt(1)===' '){barT++;if(ln.indexOf(' o')<0)barN++;continue}
      var bar=ln.indexOf(' | ')>0?ln.indexOf(' | '):-1,head=bar>0?ln.slice(0,bar):ln,body=bar>0?ln.slice(bar+3):'';tok=head.split(' ');var k=tok[0],x=+tok[1],y=+tok[2]-sy,w=+tok[3],hh=+tok[4],op=fkv(tok,'o'),ad,st='';var fadapt0=fadapt,fadapt1=sver?function(a,b){var r=fadapt0(a,b),cl=fadapt0(sx,sver[0])[0];return [r[0]-cl,r[1]]}:(sy?function(a,b){return [a-sx,b]}:fadapt0);if(sver&&y+hh>cmax)cmax=y+hh;
      if(k==='B'){if(y===118&&hh===4){barT++;if(op==null)barN++;continue}
        ad=fadapt1(x,w);var c=fkv(tok,'c'),g=fkv(tok,'g'),r=fkv(tok,'r'),rr=fkv(tok,'rr'),l=fkv(tok,'l'),d=fkv(tok,'d');
        st='left:'+ad[0]+'px;top:'+y+'px;width:'+ad[1]+'px;height:'+hh+'px;';
        if(c)st+='background:'+fcol(c)+';'+(c==='#5b4a3a'&&y===0&&hh===540?(heroBG()?'background-image:url(&quot;'+heroBG()+'&quot;);background-size:cover;background-position:center;':(state.bgf&&state.bgf!=='off'&&bgBad?heroFB():'')):'');else if(g){var gs=g.split(',').map(function(s){var p=s.split('@');return fcol(p[0])+' '+(+p[1]*100)+'%'});st+='background:linear-gradient(180deg,'+gs.join(',')+');'}else if(tok.indexOf('img')>0)st+=(function(){var e=(typeof curEnt==='function')&&curEnt();return e&&e.id==='S06d'&&typeof heroBG==='function'&&heroBG()?'background:url(&quot;'+heroBG()+'&quot;) center/cover;':'background:#d8cfbb;'})();
        if(r)st+='border-radius:'+(+r>=9999?'50%':r+'px')+';';else if(rr)st+='border-radius:'+rr.split(',').map(function(v){return v+'px'}).join(' ')+';';
        if(l){var lp=l.split('/');st+='border:'+lp[1]+'px '+(lp[2]||'solid')+' '+fcol(lp[0])+';box-sizing:border-box;'}
        if(d){var dp=d.split(',');st+='box-shadow:'+dp[0]+'px '+dp[1]+'px '+dp[2]+'px '+dp[3]+'px '+fcol(dp[4])+';'}
        if(op)st+='opacity:'+op+';';
        o+='<div style="'+st+'"></div>';if(!sy&&r&&hh>=40&&hh<=64&&w>=100)btns.push({x:ad[0],y:y,w:ad[1],h:hh,dark:c==='#141210'})}
      else if(k==='X'){ad=fadapt1(x,w);var al=tok[5],fk=FIGFONT[tok[6]]||FIGFONT.P4,sz=+tok[7],cc=tok[8],ls=+tok[9],lh=+tok[10],u=tok[11]==='u',fr=body.replace(/\{(\w+) ([\d.]+) (#[0-9a-f/.]*)\}/g,function(m2,f,s2,c2){var ff=FIGFONT[f]||FIGFONT.P4;return '</span><span style="font-weight:'+ff[0]+';font-size:'+s2+'px;color:'+fcol(c2)+'">'});
        var multi=body.indexOf('\\n')>=0||hh>(lh||sz*1.3)*1.5,isHead=tok[6]==='OB';
        st='left:'+ad[0]+'px;top:'+y+'px;width:'+ad[1]+'px;font-family:'+fk[1]+',sans-serif;font-weight:'+fk[0]+';font-size:'+sz+'px;color:'+fcol(cc)+';text-align:'+(al==='C'?'center':al==='R'?'right':'left')+';';
        if(ls)st+='letter-spacing:'+ls+'px;';if(lh)st+='line-height:'+lh+'px;';if(u)st+='text-decoration:underline;';if(op)st+='opacity:'+op+';';if(!multi)st+='white-space:nowrap;';
        if(isHead){st+='line-height:'+(lh||sz)+'px;'+(multi?'white-space:normal;':'');o+='<div class="hl" style="'+st+'">'+ftxt(fr)+'</div>'}
        else o+='<div class="t'+(multi?' w':'')+'" style="'+st+(multi?'white-space:normal;':'')+'">'+ftxt(fr)+'</div>';
        texts.push({x:ad[0],y:y,w:ad[1],h:hh,label:body.replace(/\{[^}]*\}/g,'').replace(/\\n/g,' ')})}
      else if(k==='V'){ad=fadapt1(x,w);o+=ficon(tok[5],ad[0],y,ad[1],hh,tok[6])}
    }
    /* tap targets over buttons */
    btns.forEach(function(b){var lab=null;texts.forEach(function(tt){if(tt.y>=b.y-4&&tt.y<=b.y+b.h&&tt.x>=b.x-2&&tt.x+tt.w<=b.x+b.w+2&&tt.h<=30)lab=tt.label});
      var act=(D.acts&&lab!=null&&D.acts[lab]!==undefined)?D.acts[lab]:(b.dark?'next':null);
      if(act)o+=box(b.x,b.y,b.w,b.h,{attr:'data-act="'+act.split(':')[0]+'"'+(act.indexOf(':')>0?' data-id="'+act.split(':')[1]+'"':'')})});
    (D.hits||[]).forEach(function(q){var a=fadapt(q[0],q[2]);o+=box(a[0],q[1],a[1],q[3],{attr:'data-act="'+q[4].split(':')[0]+'"'+(q[4].indexOf(':')>0?' data-id="'+q[4].slice(q[4].indexOf(':')+1).replace(/_/g,' ')+'"':'')})});
    var top=(D.nochrome?'':logo()+menu())+(hdr!=null?hrow(0,D.title||'SEND A GIFT',hdr||' '):'')+(barT?prog(barN,barT):'');
    return {h:h,html:top+o}}}
