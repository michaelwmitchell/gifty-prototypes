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
  (function(){var m=/^#(send|recv|menu)\/(\w+)/.exec(location.hash||'');if(m&&findEnt(m[1],m[2])){state.flow=m[1];state.id=m[2]}else{state.flow='send';state.id='S01a'}})();
  setDrawer(!isNarrow());

  /* comments: saved on this device, and posted to a Google Sheet when GIFTY_PROTOTYPES.commentsUrl is set (see apps-script/) */
  var cpop=document.getElementById('cpop'),cfab=document.getElementById('cfab'),cst=document.getElementById('cst'),CK='gifty_comments_v1',CFG=window.GIFTY_PROTOTYPES||{},memC=[];
  function cLoad(){try{return JSON.parse(localStorage.getItem(CK)||'[]')}catch(e){return memC}}
  function cSave(a){memC=a;try{localStorage.setItem(CK,JSON.stringify(a))}catch(e){}}
  function cCount(flow,id){return cLoad().filter(function(r){return r.flow===flow&&r.screenId===id}).length}
  function setTarget(){var e=curEnt();document.getElementById('cph').textContent='Comment on '+e.id+' · '+e.name;cst.textContent=''}
  function openComments(force){var o=force?true:cpop.hidden;cpop.hidden=!o;cfab.setAttribute('aria-expanded',o);
    if(o){setTarget();var n=document.getElementById('cn');try{if(!n.value)n.value=localStorage.getItem('gifty_cname')||''}catch(e){}setTimeout(function(){document.getElementById('cc').focus()},60)}}
  cfab.addEventListener('click',function(){openComments(false)});
  function trySync(show){var url=CFG.commentsUrl,a=cLoad(),todo=a.filter(function(r){return !r.sent});
    if(!todo.length){if(show)cst.textContent='Saved.';return}
    if(!url){if(show)cst.textContent='Saved on this device. Sheet sync is not set up yet.';return}
    var left=todo.length;
    todo.forEach(function(r){fetch(url,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(r)}).then(function(){r.sent=true;cSave(a);left--;if(show&&left===0)cst.textContent='Saved and sent to the Sheet.'}).catch(function(){if(show)cst.textContent='Saved on this device. Could not reach the Sheet.'})})}
  document.getElementById('cs-send').addEventListener('click',function(){var ent=curEnt(),txt=document.getElementById('cc').value.trim();
    if(!txt){cst.textContent='Write a comment first.';return}
    var nm=document.getElementById('cn').value.trim();try{localStorage.setItem('gifty_cname',nm)}catch(e){}
    var row={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),ts:new Date().toISOString(),flow:state.flow,screenId:ent.id,screenName:ent.name,figmaNode:ent.node||'',breakpoint:state.bp,occasion:state.occName,amount:state.amt,name:nm,type:document.getElementById('ct').value,comment:txt,page:location.href.split('#')[0],sent:false};
    var a=cLoad();a.push(row);cSave(a);document.getElementById('cc').value='';buildList();trySync(true)});
  document.getElementById('csync').addEventListener('click',function(){trySync(true)});
  function csvAll(){var cols=['ts','flow','screenId','screenName','figmaNode','breakpoint','occasion','amount','name','type','comment','page'],a=cLoad();
    return [cols.join(',')].concat(a.map(function(r){return cols.map(function(c){return '"'+String(r[c]==null?'':r[c]).replace(/"/g,'""')+'"'}).join(',')})).join('\n')}
  document.getElementById('cexp').addEventListener('click',function(){var t=csvAll();
    function fb(){var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(e){}ta.remove();toast('Comments copied as CSV.')}
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){toast('Comments copied as CSV.')},fb);else fb()});

  /* asset dock: swipe or drag sideways to move through the assets */
  (function(){var st=document.getElementById('stage'),x0=null,moved=0,dk=null;
    st.addEventListener('pointerdown',function(e){dk=e.target.closest('[data-dock]');if(dk){x0=e.clientX;moved=0}});
    window.addEventListener('pointermove',function(e){if(dk&&x0!=null)moved=e.clientX-x0});
    window.addEventListener('pointerup',function(){if(dk&&x0!=null&&Math.abs(moved)>24){var n=Math.max(1,Math.round(Math.abs(moved)/(60*SC)));state.dock=((state.dock||0)+(moved<0?n:-n)+60)%6;state._dd=Date.now();var ys=window.scrollY;render();window.scrollTo(0,ys)}dk=null;x0=null});
    st.addEventListener('click',function(e){if(Date.now()-(state._dd||0)<350&&e.target.closest('[data-dock]')){e.stopPropagation();e.preventDefault()}},true)})();
