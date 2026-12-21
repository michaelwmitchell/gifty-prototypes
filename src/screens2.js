/* ===== screens added from the Nov 30 design lock page ===== */
function S06X(d,note){
  var m14=function(x,y,w,lines){return '<div class="t" style="left:'+x+'px;top:'+y+'px;width:'+w+'px;font-family:\'JetBrains Mono\',monospace;font-weight:500;font-size:14px;line-height:24px;color:'+IN+'">'+lines.join('<br>')+'</div>'};
  var row=function(y,l,v){return tx(48,y+d,l,{f:4,s:14,c:MU,w:190})+tx(CW-48,y+d,v,{f:6,s:14,w:160,a:'r'})};
  var pill=function(x,w,label){return box(x,526+d,w,44,{bg:CR,r:22,sh:SH2,led:1,attr:'data-act="copy"'})+tx(x+w/2,541+d,label,{f:6,s:12,ls:1.1,w:w,a:'c',np:1})};
  var pw=(CW-120)/2;var nc=note?box(28,244,CW-56,131,{bg:CR,r:26,sh:SH1,led:1})+tx(52,268,'YOUR NOTE',{f:5,s:10,ls:1.2,c:MU,w:160})+tx(52,291,'Your message is on the device where you made this gift. Use <b>Continue on your phone</b> there to bring it here.',{s:15,lh:20,w:CW-104,wrap:1}):'';
  var capY=674+d,capH=58;
  return {h:864+d,html:logo()+hrow(0,'FUND THIS GIFT','')
   +tx(28,128,'WAITING FOR YOUR BITCOIN',{f:5,s:12,ls:1.1,w:CW-56})+tx(28,152,'126,620',{f:6,s:40,lh:48,w:CW-56})+tx(178,186,'sat',{f:6,s:12,w:60})
   +tx(28,203,'Send exactly this: 0.00126620 BTC. Bitcoin only.',{s:12,w:CW-56,wrap:1})
   +tx(28,225,'A short send holds the gift email until you top up.',{s:12,lh:17,c:MU,w:CW-56,wrap:1})+nc
   +box(28,250+d,CW-56,136,{bg:CR,r:24,sh:SH1,led:1})+row(272,'Gift to Jamie','120,500 sat')+box(48,301+d,CW-96,1,{bg:DV})
   +row(308,'Processing fee','6,000 sat')+box(48,337+d,CW-96,1,{bg:DV})+row(344,'Deposit fees','120 sat')
   +box(28,402+d,CW-56,108,{bg:CR,r:24,sh:SH1,led:1})+tx(52,426+d,'DEPOSIT ADDRESS',{f:5,s:12,ls:1.1,c:MU,w:CW-104})
   +m14(52,446+d,CW-104,['bc1q 8f2k 9x0v 4mzp 7wq3','h5rt e2ly n6cu d8sa jk4t'])
   +pill(28,pw,'COPY ADDRESS')+pill(38+pw,pw,'COPY AMOUNT')
   +box(CW-72,526+d,44,44,{bg:CR,r:22,sh:SH2,led:1})+box(CW-60,538+d,20,20,{in:IC.qr})
   +box(28,582+d,CW-56,64,{bg:'#efe9dc',r:24,led:1,attr:'data-act="goid" data-id="S06f"'})+tx(52,600+d,'Fund from your balance',{f:6,s:14,w:CW-136,np:1})+tx(52,619+d,'126,520 sat + 10 sat fee. Settles in seconds.',{s:12,c:MU,w:CW-136,np:1})+box(CW-72,604+d,24,24,{in:IC.arr})
   +box(28,capY,CW-56,capH,{bg:'#efe9dc',r:22,clip:1,led:1,in:box(24,19,20,20,{in:IC.warn})+tx(56,12,'Bitcoin only, exact amount. A send below the minimum shown here never converts.',{s:12,lh:17,c:MU,w:CW-136,wrap:1})})
   +cta(744+d,'Fund with a Bitcoin app','goid" data-id="S06s').replace('font-size:16px','font-size:15px')+menu()}}
FIGDATA.S06s={nochrome:1,acts:{},hits:[[24,510,342,89,'goid:S06f'],[24,613,342,73,'goid:S07'],[24,700,342,73,'goid:S06'],[24,785,342,26,'goid:S06']],lines:`# S06s h=844
B 0 0 390 844 c=#14120f o=0.55
B 0 375 390 520 c=#fbf7ee r=28
B 173 387 44 5 c=#d9d2bf r=3
X 24 412 342 30 L P6 22 #141210 0 0 - | Pay with a Bitcoin app
X 24 456 342 40 L P4 14 #62594f 0 20 - | Pick how you want to pay the exact amount. Your Gifty balance leads when it covers the gift.
B 24 510 342 89 c=#141210 r=22
X 42 524 287 23 L P6 15 #fbf7ee 0 0 - | Pay from your balance
X 42 549 270 36 L P4 12 #fbf7ee 0 17 - o=0.85 | 126,520 sat plus a 10 sat transfer fee. Settles in seconds.
X 335 536 20 30 C P6 22 #fbf7ee 0 0 - | ›
B 24 613 342 73 c=#fbf7ee r=22 l=#d9d2bf/1
X 43 628 285 23 L P6 15 #141210 0 0 - | Open a Bitcoin app on this phone
X 43 653 285 18 L P4 12 #62594f 0 0 - | Opens with the amount filled in. Phones only.
X 335 633 20 30 C P6 22 #141210 0 0 - | ›
B 24 700 342 73 c=#fbf7ee r=22 l=#d9d2bf/1
X 43 715 285 23 L P6 15 #141210 0 0 - | Copy address or show QR
X 43 740 285 18 L P4 12 #62594f 0 0 - | For any Bitcoin app or an exchange.
X 335 720 20 30 C P6 22 #141210 0 0 - | ›
X 24 787 342 21 C P5 15 #62594f 0 0 - | Cancel`};
FIGDATA.S06v={title:'FUND THIS GIFT',acts:{'Use it':'goid:S06','No thanks':'goid:S06'},lines:`# S06v h=844
hdr
X 28 128 334 100 L OB 50 #141210 0 48 - | WAITING FOR\\nYOUR BITCOIN
B 28 244 334 193 c=#fbf7ee r=26 d=0,10,28,-4,#000000/0.1
X 48 260 294 17 L P5 11 #62594f 1.2 0 - | UPDATES ON THIS GIFT?
X 48 285 294 42 L P4 15 #141210 0 21 - | Use michael@michaelwmitchell.com, verified by Internet Identity.
B 48 335 294 58 c=#141210 r=29
X 48 352 294 24 C P6 17 #fbf7ee 0 0 - | Use it
X 48 401 294 20 C P5 14 #141210 0 0 - | No thanks
B 28 453 334 116 c=#fbf7ee r=26 d=0,10,28,-4,#000000/0.1
X 48 469 294 17 L P5 11 #62594f 1.2 0 - | SEND EXACTLY
X 48 494 294 33 L P6 24 #141210 0 0 - | 126,620 sat
X 48 535 294 18 L P4 13 #62594f 0 0 - | Deposit address and QR below, as on S06.`};
function DELS(who,who2){return {nochrome:1,acts:{'Delete my details':'goid:'+(who==='SENT'?'S08':'R08'),'Keep':'back'},lines:`# D h=844
B 0 0 390 844 c=`+(who==='SENT'?'#fbefd2':'#e4eaf8')+` r=28
X 24 72 342 17 L P5 11 #62594f 1.2 0 - | `+who+` GIFT
X 24 102 342 36 L P6 24 #141210 0 0 - | Delete my details?
X 24 157 342 63 L P4 15 #141210 0 21 - | This removes your name and your note from this gift. `+who2+` won't see the note any more either. The gift and its bitcoin aren't affected.
B 24 236 342 55 c=#000000 r=28
X 24 252 342 23 C P6 16 #ffffff 0 0 - | Delete my details
B 24 307 342 58 r=29 l=#000000/1.5
X 24 324 342 23 C P6 16 #000000 0 0 - | Keep`}}
FIGDATA.D01=DELS('SENT','Jamie');FIGDATA.D02=DELS('RECEIVED','Chip');
