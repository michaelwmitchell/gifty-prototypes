/* Corporate tablet/desktop: drawn from the Figma wide frames (figma-export/w_*.txt -> FIGGEN keys C01T..W01cD).
   They are exact pixel frames, so they are rendered 1:1 and scaled by 1/K inside the K-scaled shell. */
function wideHits(gk,key,acts){var L=FIGGEN[gk].split('\n'),out=[],i,t,m;
  var PA={'Connect':'next','Fix':'toast:Fixing_people_is_not_designed_yet_(concept)','Top up':'goid:T01','Set up':'toast:Accounting_export_setup_(concept)'};
  var bx=[],xs=[];
  for(i=0;i<L.length;i++){t=L[i].split(' ');
    if(t[0]==='B'&&/ c=#141210/.test(L[i])&&/ r=(\d+\.?\d*)/.test(L[i]))bx.push({x:+t[1],y:+t[2],w:+t[3],h:+t[4]});
    else if(t[0]==='X'){var b=L[i].indexOf(' | ');xs.push({x:+t[1],y:+t[2],w:+t[3],h:+t[4],s:L[i].slice(b+3)})}
    else if(t[0]==='V'&&t[5]==='caret-left')out.push([+t[1]-6,+t[2]-6,110,+t[4]+12,'back'])}
  bx.forEach(function(b){var lab=null;xs.forEach(function(x){if(x.x>=b.x-2&&x.x<=b.x+b.w&&x.y>=b.y-2&&x.y<=b.y+b.h)lab=x.s});
    var a=lab!=null&&acts&&acts[lab]!==undefined?acts[lab]:(PA[lab]||(b.h>=60&&!(acts&&acts.__nn)?'next':null));
    if(lab==='Top up')a=PA['Top up'];if(lab==='Fix')a=PA['Fix'];
    if(a)out.push([b.x,b.y,b.w,b.h,a])});
  if(acts)for(var ak in acts){if(ak==='__nn')continue;xs.forEach(function(x){if(x.s===ak&&acts[ak])out.push([x.x-12,x.y-10,x.w+24,x.h+20,acts[ak]])})}
  if(key==='R06c'||key==='R06a'){var th=[];bx.forEach(function(b){if((key==='R06c'&&Math.abs(b.h-124)<2)||(key==='R06a'&&Math.abs(b.w-292)<2))th.push(b)});th.sort(function(a,b){return a.y-b.y||a.x-b.x});th.forEach(function(b,i){out.push([b.x,b.y,b.w,b.h,'lesson:'+(i%3+1)])})}
  /* yellow pills that are buttons */
  if(key==='W01c'){var D=gk.slice(-1)==='D';out.push(D?[813.2,436.4,140,41.6,'goid:R06d']:[578.5,424.5,140,40,'goid:R06d'],D?[316.4,588.6,647.2,97.2,'goid:R07']:[112,572,610,87,'goid:R07'])}
  if(key==='C05b'){}
  return out}
function figWide(key,gk){var Wp=K>1.27?1280:834,s={K:K,CW:CW,SW:SW,B:B,W:WIDE},D0=FIGDATA[key]||{},r;
  FIGDATA[gk]={title:'',acts:D0.wacts||D0.acts||{},nochrome:1,lines:'',hits:wideHits(gk,key,D0.acts)};
  K=1;CW=390;SW=Wp;B=0;WIDE=false;
  try{r=figScreen(gk)()}finally{K=s.K;CW=s.CW;SW=s.SW;B=s.B;WIDE=s.W}
  return {h:Math.ceil(r.h/s.K),html:'<div style="position:absolute;left:'+(-s.B)+'px;top:0;width:'+Wp+'px;height:'+r.h+'px;transform:scale('+(1/s.K)+');transform-origin:0 0">'+r.html+'</div>'}}
function corpFn(key){var base=figScreen(key);return function(){if(!WIDE)return base();var gk=key+(K>1.27?'D':'T');if(!FIGGEN[gk])return base();return figWide(key,gk)}}

function postWide(key,wacts){FIGDATA[key].wacts=wacts;var base=figScreen(key);return function(){if(!WIDE)return base();var gk=key+(K>1.27?'D':'T');if(!FIGGEN[gk])return base();return figWide(key,gk)}}
