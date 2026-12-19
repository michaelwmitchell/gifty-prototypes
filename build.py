import re,sys,json,os
import subprocess,sys,os;subprocess.run([sys.executable,os.path.join(os.path.dirname(os.path.abspath(__file__)),'tools','corp_gen.py')],cwd=os.path.dirname(os.path.abspath(__file__)));subprocess.run([sys.executable,os.path.join(os.path.dirname(os.path.abspath(__file__)),'tools','gen.py')])
here=os.path.dirname(os.path.abspath(__file__))
orig=open(''+os.path.join(here,'src/snowglobe-orig.html')+'').read()
s0=orig.index('<script>\n')+len('<script>\n')
s1=orig.rindex('\n</script>')
js=orig[s0:s1]
def sub1(pat,rep,flags=0):
    global js
    n=len(re.findall(pat,js,flags))
    assert n==1,(pat[:60],n)
    js=re.sub(pat,lambda m:rep,js,flags=flags)
sub1(r"\+cta\(778,'Continue','next'\)\+menu\(\)\}\}", "+box(28,706,334,56,{r:28,b:IN,attr:'data-act=\\\"goid\\\" data-id=\\\"P03a\\\"'})+tx(195,723,'Preview your gift',{f:6,s:16,w:334,a:'c',np:1})+cta(778,'Continue','next')+menu()}}")
sub1(r"return box\(cx-24,729,48,48,\{bg:IN,r:24,in:", "return box(cx-24,729,48,48,{bg:IN,r:24,attr:'data-act=\\\"toast\\\" data-id=\\\"'+lbl+' sharing opens in the real app.\\\"',in:")
sub1(r"function prog\(n\)\{var o='';for\(var i=0;i<4;i\+\+\)o\+=box\(28\+88\*i,118,76,4,\{bg:IN,r:2,op:i<n\?1:\.28\}\);return o\}","function prog(n,t){t=t||4;var o='',g=12,w=(CW-56-g*(t-1))/t;for(var i=0;i<t;i++)o+=box(28+(w+g)*i,118,w,4,{bg:IN,r:2,op:i<n?1:.28});return o}")
sub1(r"  var CHK='","  function chkRow(y,k,l){var on=(state.chk||{g:1,n:0})[k];return (on?box(52,y,18,18,{in:CHK}):box(52,y,18,18,{r:5,b:IN}))+tx(80,y,l,{s:12})+box(44,y-6,260,30,{attr:'data-act=\"chk\" data-v=\"'+k+'\"'})}\n  var CHK='")
# state
sub1(r"var state=\{flow:'send',step:0,amt:100,occ:'because',occName:'Just because'\};","var state={flow:'send',id:'S01a',amt:100,occ:'because',occName:'Just because',bp:'mobile'};")
# header chrome: hidden on wide stages (drawn once in the stage chrome instead)
sub1(r"function logo\(\)\{return tx","function logo(){if(WIDE)return '';return tx")
sub1(r"function menu\(\)\{return box\(322,22,40,40,\{bg:CR,r:20,sh:SH2,clip:1,in:","function menu(){if(WIDE)return '';return box(322,22,40,40,{attr:'data-act=\"menu\"',bg:CR,r:20,sh:SH2,clip:1,in:")
# S01b carousel -> shared edge-to-edge carousel
sub1(r"var car=box\(0,312,390,124,\{clip:1,in:.*?\n(?=    return \{h:844,html:logo\(\)\+prog\(1\))","var car=assetCarousel(312,true);\n",re.S)
# S03 occasion chips
sub1(re.escape("""'<div class="cs" id="cs" style="left:28px;top:424px;width:362px;height:52px"><div style="position:relative;left:0;top:0;width:760px;height:52px">'+chips+'</div></div>'"""),"occCarousel(chips)")
# physics hooks that used the old registry
sub1(r"FL\[state\.flow\]\[state\.step\]\[0\]","state.id")
sub1(r"var k=state\.flow\+':'\+state\.step;","var k=state.flow+':'+state.id;")


# remove stale CO-003 badges
import re as _re
_n=len(_re.findall(r"\+box\(\d+,\d+,57,20,\{bg:IN,r:9,in:tx\(7,3,'CO-003',\{f:5,s:9,ls:1\.2,c:'#ffd000'\}\)\}\)",js))
assert _n>=1,_n
js=_re.sub(r"\+box\(\d+,\d+,57,20,\{bg:IN,r:9,in:tx\(7,3,'CO-003',\{f:5,s:9,ls:1\.2,c:'#ffd000'\}\)\}\)","",js)
assert 'CO-003' not in js
# ---- wide layouts: screens use a column width CW instead of the literal 390 ----
a=js.index("function logo(){")
b=js.index("  var IMG={s08:")
seg=js[a:b]
def R(pat,rep,cnt=None):
    global seg
    n=len(re.findall(pat,seg))
    assert n>0,pat
    if cnt is not None: assert n==cnt,(pat,n)
    seg=re.sub(pat,lambda m:rep(m) if callable(rep) else rep,seg)
R(r"box\(318,500,44,44","box(CW-72,500,44,44",1)
R(r"box\(318,578,20,20","box(CW-72,578,20,20",1)
R(r"box\(330,512,20,20","box(CW-60,512,20,20",1)
R(r"share\((\d+),",lambda m:"share(X("+m.group(1)+"),")
R(r"row\(336,","row(CW-54,")
R(r"row\(318,","row(CW-72,")
R(r"tx\(338,","tx(CW-52,")
R(r"tx\(364,","tx(CW-26,")
R(r"tx\(195,","tx(CW/2,")
R(r"left:28px;top:78px;width:336px","left:28px;top:78px;width:'+(CW-54)+'px")
R(r"tx\(336,8","tx(CW-54,8")
R(r"tx\(168,8,title","tx((CW-54)/2,8,title")
R(r"(?<![\d.])334(?![\d.])","(CW-56)")
R(r"(?<![\d.])286(?![\d.])","(CW-104)")
R(r"w:254\b","w:CW-136")
R(r"(?<![\d.])330(?![\d.])","(CW-60)")
R(r"(?<![\d.])320(?![\d.])","(CW-70)")
R(r"w:310\b","w:CW-80")
js=js[:a]+seg+js[b:]
sub1(r"width:390px;height:'\+h\+'px;display:block;pointer-events:none","width:390px;height:'+h+'px;display:block;pointer-events:none")
sub1(r"function imgScr\(k,h,hits\)\{return \{h:h,html:'","function imgScr(k,h,hits){return {h:h,html:'<div style=\"left:'+((CW-390)/2)+'px;top:0;width:390px;height:'+h+'px\">")
sub1(r"\+\(hits\|\|''\)\}\}","+(hits||'')+hit(322,22,40,40,'menu')+'</div>'}}")
# physics: column width
for pat,rep in [(r"pile\.width=390\*PS","pile.width=CVW*PS"),(r"pctx\.clearRect\(0,0,390,CH\)","pctx.clearRect(0,0,CVW,CH)"),
  (r"cv\.width=Math\.round\(390\*SC\*e\)","cv.width=Math.round(CVW*SC*e)"),(r"cv\.style\.width=\(390\*SC\)\+'px'","cv.style.width=(CVW*SC)+'px'"),
  (r"\(390\+240\)","(CW+240)")]:
    sub1(pat,rep)
js=re.sub(r"mkZone\(\{x:0,y:0,w:390,","mkZone({x:0,y:0,w:CW,",js)
js=js.replace("ctx.clearRect(0,0,390,CH)","ctx.clearRect(0,0,CVW,CH)").replace("ctx.drawImage(pile,0,0,390,CH)","ctx.drawImage(pile,0,0,CVW,CH)")
js=js.replace("var CH=844,","var CVW=390,HR=null,CH=844,",1)
js=js.replace("zones.push(mkZone({x:0,y:0,w:CW,h:540,occ:o,sc:1,T:full,dur:7,clip:1,fl:540,maxH:38}))","(function(){var hr=HR||{x:0,y:0,w:CW,h:540};zones.push(mkZone({x:hr.x,y:hr.y,w:hr.w,h:hr.h,occ:o,sc:1,T:full,dur:7,clip:1,r:hr.r||0,fl:hr.y+hr.h,maxH:38}))})()")

# core block replaces old registry/render/handlers
a=js.index("  var FL={send:")
b=js.index("stepsEl.addEventListener('click'"); b=js.index("\n",b)+1
core=open(os.path.join(here,'src/core.js')).read().replace('/*__MENU__*/',open(os.path.join(here,'src/menu.js')).read()).replace('/*__FIG__*/','var FIGDATA={};\n'+open(os.path.join(here,'src/fig.js')).read()+open(os.path.join(here,'src/email.js')).read()+open(os.path.join(here,'src/figdata.js')).read()+open(os.path.join(here,'src/r05new.js')).read()+open(os.path.join(here,'src/screens2.js')).read()+open(os.path.join(here,'src/screens3.js')).read()+open(os.path.join(here,'src/gen.js')).read()+open(os.path.join(here,'src/corp.js')).read()+open(os.path.join(here,'src/wide.js')).read()+open(os.path.join(here,'src/hitfix.js')).read()+open(os.path.join(here,'src/prev.js')).read()+open(os.path.join(here,'src/post.js')).read()+open(os.path.join(here,'src/exp.js')).read()+open(os.path.join(here,'src/expui.js')).read())
js=js[:a]+core+js[b:]
# drawer block
a=js.index("  /* tweak drawer (narrow screens)")
b=js.index("window.addEventListener('resize',fit);"); b=js.index("\n",b)+1
js=js[:a]+open(os.path.join(here,'src/bgs.js')).read()+open(os.path.join(here,'src/drawer.js')).read()+js[b:]
cfg=json.dumps({"commentsUrl":os.environ.get('COMMENTS_URL','https://script.google.com/macros/s/AKfycbwVjwunbWj8Sq6phgiQbZzCFXGOQPK6h8POP6gHxuuj9nRIbQuUTwGMR2ZsIj46ra8R/exec')})
shell=open(os.path.join(here,'src/shell.html')).read()
out=shell.replace('__SCRIPT__','window.GIFTY_PROTOTYPES='+cfg+';\n(function(){\n'+js+'\n})();',1) if False else shell.replace('__SCRIPT__','window.GIFTY_PROTOTYPES='+cfg+';\n'+js,1)
os.makedirs(os.path.join(here,'dist'),exist_ok=True)
open(os.path.join(here,'dist/index.html'),'w').write(out)
os.makedirs(os.path.join(here,'docs'),exist_ok=True)
open(os.path.join(here,'docs/index.html'),'w').write(out)
open('/tmp/app.js','w').write(js)
print(len(out))
