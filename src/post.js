/* ===== Dec 13: screens from the "Post-demo screens" sections (Figma 3455:1116 mobile). Lines come from figma-export/b11.txt via gen.py. ===== */
FIGDATA.R06a={nochrome:1,acts:{'Go to your balance':'toW','Re-gift':'toast:Re-gifting opens the Send flow in the real app.','Delete my details':'goid:D02','View all lessons':'goid:R06c'},hits:[[28,2113,334,21,'goid:D02']],lines:'# R06a h=2182'};
FIGDATA.R06c={title:'LESSONS',acts:{},hits:[[0,0,130,90,'back'],[28,281,334,104,'lesson:1'],[28,397,334,104,'lesson:2'],[28,513,334,104,'lesson:3'],[28,677,334,104,'lesson:1'],[28,793,334,104,'lesson:2'],[28,909,334,104,'lesson:3']],lines:'# R06c h=1061\nhdr '};
FIGDATA.S06f={nochrome:1,acts:{},hits:[[24,722,342,56,'goid:S07'],[24,785,342,30,'goid:S06']],lines:'# S06f h=844'};
FIGDATA.S08bf={title:'SENT GIFT',acts:{'Send through Gifty':'goid:S07','Preview your gift':'goid:P03a','Delete my details':'goid:D01','Copy link':'copy','Take back extra funds':'toast:Taking back extra funds opens in the real app.'},lines:'# S08bf h=1081\nhdr'};
FIGDATA.S04t={nochrome:1,acts:{'Send this gift myself':'goid:S05'},hits:[[28,710,330,22,'goid:S04'],[28,752,334,56,'toast:You must agree to Gifty’s Terms of service and Privacy policy to continue'],[119,658,153,36,'goid:P03a']],lines:'# S04t h=986'};
FIGDATA.S03d={nochrome:1,acts:{},hits:[[24,718,342,56,'goid:S03c'],[24,785,342,30,'goid:S03c']],lines:'# S03d h=844'};
function postReg(){
  function put(flow,afterId,e){var L=REG[flow],i;for(i=0;i<L.length;i++)if(L[i].id===afterId){L.splice(i+1,0,e);return}L.push(e)}
  put('send','S03b',{id:'S03d',name:'Claim date picker · calendar sheet',fn:postWide('S03d',{'Set claim date':'goid:S03c','Not now':'goid:S03c','__nn':1}),group:SEND,node:'3469:1417',next:'S03c'});
  put('send','S04',{id:'S04t',name:'Review · Terms not ticked · toast',fn:postWide('S04t',{'Send this gift myself':'goid:S05','Send this gift through Gifty':'toast:You must agree to Gifty’s Terms of service and Privacy policy to continue','Preview your gift':'goid:P03a','__nn':1}),group:SEND,node:'3468:1308'});
  put('send','S06',{id:'S06f',name:'Fund from Your Balance · confirm sheet',fn:(function(){var w=postWide('S06f',{'Fund this gift':'goid:S07','Not now':'goid:S06','__nn':1});return function(){if(WIDE)return w();var b=S06X(0),sh=figScreen('S06f')();return {h:844,html:b.html+sh.html}}})(),group:SEND,node:'3455:1215'});
  put('send','S08b',{id:'S08bf',name:'Sent gift detail · funded, not shared yet',fn:postWide('S08bf',{'Send through Gifty':'goid:S07','Preview your gift':'goid:P03a','Delete my details':'goid:D01','Copy link':'copy','Take back extra funds':'toast:Taking back extra funds opens in the real app.','__nn':1}),group:SEND,node:'3455:1302'});
  put('recv','R06',{id:'R06a',mode:'hero',name:'Claimed · ALT · note + lessons received',fn:postWide('R06a',{'Go to your balance':'toW','Re-gift':'toast:Re-gifting opens the Send flow in the real app.','Delete my details':'goid:D02','View all lessons':'goid:R06c','__nn':1}),nochrome:1,group:BAL,node:'3455:1117'});
  put('recv','R06a',{id:'R06c',name:'All lessons list · from View all lessons',fn:postWide('R06c',{'__nn':1}),group:BAL,node:'3465:1300'});
}
