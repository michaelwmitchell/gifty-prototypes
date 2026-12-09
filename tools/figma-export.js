// Paste into mcp use_figma (fileKey Cla5sOfJ9jGsNdGu6mYOeR) after editing IDS = {screenId: figmaNodeId}.
// Returns '@@ID' blocks of prototype line-format text. Save the result into figma-export/<anything>.txt,
// then run: python3 tools/gen.py && python3 build.py
const IDS={S02c:'1646:507'};
const page=figma.root.children.find(p=>p.id==='1645:344');await figma.setCurrentPageAsync(page);
const hx=c=>'#'+[c.r,c.g,c.b].map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('');
const f1=n=>{const v=Math.round(n*10)/10;return String(v)};
function solid(fills){if(!fills||fills===figma.mixed)return null;for(const f of fills){if(f.visible===false)continue;if(f.type==='SOLID'){const a=(f.opacity==null?1:f.opacity);return hx(f.color)+(a<1?'/'+f1(a):'')}return f.type}return null}
function fcode(fn){const fam=fn.family,st=fn.style;if(fam==='Oswald')return 'OB';if(/JetBrains/.test(fam))return 'MM';if(/Italic/i.test(st))return 'PI';if(/Light/i.test(st))return 'P3';if(/Medium/i.test(st))return 'P5';if(/Semi/i.test(st))return 'P6';if(/Bold/i.test(st))return 'P7';return 'P4'}
function iconName(n){const s=n.name;if(/BTC/i.test(s))return 'BTC';let m=/Icon · (claim|regift|transfer|spend|stake|plan)/.exec(s);if(m)return 'act_'+m[1];if(/Icon · play|Icon\/Media\/play|^Play$/.test(s))return 'play';if(/Mini card/i.test(s))return 'Mini_card';if(/Icon\//.test(s))return s.split('/').pop().replace(/\s+/g,'_');return s.replace(/[\s·]+/g,'_')}
const isIcon=n=>/^(BTC Icon|SOL icon|Icon · |Icon\/|Mini card|Status icon)/.test(n.name)&&n.width<=70;
function conv(root){const fb=root.absoluteBoundingBox;const out=[];const R=v=>Math.round(v*10)/10;
 function box(n,x,y,w,h){const fl=solid(n.fills),st=(n.strokes&&n.strokes.length&&n.strokes[0].visible!==false&&n.strokes[0].type==='SOLID')?hx(n.strokes[0].color)+'/'+f1(n.strokeWeight):null;
  const sh=(n.effects||[]).find(e=>e.type==='DROP_SHADOW'&&e.visible!==false);
  if(!fl&&!st&&!sh)return;
  let s='B '+R(x)+' '+R(y)+' '+R(w)+' '+R(h);
  if(fl&&fl[0]==='#')s+=' c='+fl;else if(fl==='IMAGE')s+=' img';else if(fl&&/GRADIENT/.test(fl)){const g=(n.fills.find(f=>f.visible!==false&&/GRADIENT/.test(f.type))).gradientStops.map(q=>hx(q.color)+(q.color.a<1?'/'+f1(q.color.a):'')+'@'+f1(q.position)).join(',');s+=' g='+g}
  const cr=n.cornerRadius;if(typeof cr==='number'&&cr>0)s+=' r='+(cr>=999?(Math.abs(w-h)<1?9999:999):cr);else if(cr===figma.mixed)s+=' rr='+[n.topLeftRadius,n.topRightRadius,n.bottomRightRadius,n.bottomLeftRadius].join(',');else if(n.type==='ELLIPSE')s+=' r=9999';
  if(st)s+=' l='+st;if(sh)s+=' d='+[sh.offset.x,sh.offset.y,sh.radius,sh.spread||0,hx(sh.color)+'/'+f1(sh.color.a)].join(',');
  if(n.opacity<1)s+=' o='+f1(n.opacity);out.push(s)}
 function text(n,x,y,w,h){let ch=n.characters;if(!ch)return;const segs=n.getStyledTextSegments(['fontName','fontSize','fills','textDecoration','textCase','letterSpacing','lineHeight']);
  const s0=segs[0];const fs=s0.fontSize,al={LEFT:'L',CENTER:'C',RIGHT:'R'}[n.textAlignHorizontal]||'L';
  let ls=s0.letterSpacing,lsp=ls?(ls.unit==='PERCENT'?ls.value/100*fs:ls.value):0;let lh=s0.lineHeight,lhp=0;if(lh&&lh.unit==='PIXELS')lhp=lh.value;else if(lh&&lh.unit==='PERCENT')lhp=lh.value/100*fs;
  const col=solid(s0.fills)||'#141210';let body='';segs.forEach((g,i)=>{let t=g.characters;if(g.textCase==='UPPER')t=t.toUpperCase();t=t.replace(/\n/g,'\\n');if(i>0){body+='{'+fcode(g.fontName)+' '+g.fontSize+' '+(solid(g.fills)||'#141210')+'}'}body+=t});
  const hug=n.textAutoResize==='WIDTH_AND_HEIGHT';const ww=hug?Math.ceil(w)+2:w;const xx=hug&&al==='C'?x-1:(hug&&al==='R'?x-2:x);
  out.push('X '+R(xx)+' '+R(y)+' '+R(ww)+' '+R(h)+' '+al+' '+fcode(s0.fontName)+' '+fs+' '+col+' '+f1(lsp)+' '+f1(lhp)+' '+(s0.textDecoration==='UNDERLINE'?'u':'-')+(n.opacity<1?' o='+f1(n.opacity):'')+' | '+body)}
 function walk(p){for(const c of p.children||[]){if(c.visible===false)continue;const b=c.absoluteBoundingBox;if(!b)continue;const x=b.x-fb.x,y=b.y-fb.y,w=b.width,h=b.height;
   if(/^Menu/.test(c.name)||c.name==='Header row'||/^Progress/i.test(c.name))continue;
   if(c.type==='TEXT'){if(c.characters==='gifty'&&y<40)continue;text(c,x,y,w,h);continue}
   if(c.type==='RECTANGLE'&&h<=4&&y>108&&y<124&&w<130)continue;
   if(c.type==='VECTOR'||c.type==='BOOLEAN_OPERATION'||c.type==='LINE'||c.type==='STAR'||c.type==='POLYGON'){continue}
   if(isIcon(c)){const v=c.findAll?c.findAll(q=>q.type==='VECTOR'):[];const vc=v.length?(solid(v[0].fills)||solid(v[0].strokes)||'#141210'):'#141210';out.push('V '+R(x)+' '+R(y)+' '+R(w)+' '+R(h)+' '+iconName(c)+' '+(vc[0]==='#'?vc:'#141210'));continue}
   if(c.type==='GROUP'){walk(c);continue}
   if(['FRAME','RECTANGLE','ELLIPSE','INSTANCE','COMPONENT'].includes(c.type)){box(c,x,y,w,h);if(c.children)walk(c)}}}
 walk(root);return '# h='+Math.round(root.height)+'\n'+out.join('\n')}
let o='';for(const k in IDS){const n=await figma.getNodeByIdAsync(IDS[k]);if(!n){o+='@@'+k+'\nNULL\n';continue}o+='@@'+k+'\n'+conv(n)+'\n'}
return o
