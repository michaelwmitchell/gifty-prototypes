/* ===== screens added from the Nov 30 design lock page ===== */
function S06X(d,note){
  var row=function(y,l,v,vy){return tx(52,y+d,l,{f:5,s:10,ls:1.2,c:MU,w:160})+tx(338,vy+d,v,{f:6,s:13,w:160,a:'r'})};
  var pill=function(x,w,label){return box(x,500+d,w,44,{bg:CR,r:22,sh:SH2,led:1,attr:'data-act="copy"'})+tx(x+w/2,515+d,label,{f:6,s:10,ls:1.2,w:w,a:'c',np:1})};
  var nc=note?box(28,244,334,131,{bg:CR,r:26,sh:SH1,led:1})+tx(52,268,'YOUR NOTE',{f:5,s:10,ls:1.2,c:MU,w:160})+tx(52,291,'Your message is on the device where you made this gift. Use <b>Continue on your phone</b> there to bring it here.',{s:15,lh:20,w:286,wrap:1}):'';
  var capY=note?794:640+(d?0:7),capH=58;
  return {h:844+d,html:logo()+hrow(0,'FUND THIS GIFT','')
   +tx(28,128,'WAITING FOR YOUR BITCOIN',{f:5,s:10,ls:1.4,w:334})+tx(28,148,'126,620 sat',{f:6,s:38,lh:46,w:334})
   +tx(28,200,'Send exactly this: 0.00126620 BTC. Bitcoin only.',{s:12,w:334,wrap:1})
   +tx(28,222,'A short send holds the gift email until you top up.',{s:11,lh:17,op:.65,w:334,wrap:1})+nc
   +box(28,244+d,334,116,{bg:CR,r:24,sh:SH1,led:1})+row(268,'GIFT TO JAMIE','120,500 sat',264)+box(52,288+d,286,1,{bg:DV})
   +row(302,'PROCESSING FEE','6,000 sat',298)+box(52,322+d,286,1,{bg:DV})+row(336,'DEPOSIT FEES','120 sat',332)
   +box(28,376+d,334,104,{bg:CR,r:24,sh:SH1,led:1})+tx(52,400+d,'DEPOSIT ADDRESS',{f:5,s:10,ls:1.2,c:MU,w:286})
   +mono(52,422+d,286,['bc1q 8f2k 9x0v 4mzp 7wq3','h5rt e2ly n6cu d8sa jk4t'])
   +pill(28,135,'COPY ADDRESS')+pill(173,135,'COPY AMOUNT')
   +box(318,500+d,44,44,{bg:CR,r:22,sh:SH2,led:1})+box(330,512+d,20,20,{in:IC.qr})
   +box(28,556+d,334,64,{bg:'#efe9dc',r:24,led:1,attr:'data-act="goid" data-id="S07"'})+tx(52,574+d,'Pay from your balance',{f:6,s:13,w:254,np:1})+tx(52,592+d,'126,520 sat + 10 sat fee. Settles in seconds.',{s:11,c:MU,w:254,np:1})+box(318,578+d,20,20,{in:IC.arr})
   +box(28,capY-(d?0:0),334,capH,{bg:'#efe9dc',r:22,clip:1,led:1,in:box(24,19,20,20,{in:IC.warn})+tx(56,12,'Bitcoin only, exact amount. A send below the minimum shown here never converts.',{s:11,lh:17,c:MU,w:254,wrap:1})})
   +cta(716+d,'Pay with a Bitcoin app','goid" data-id="S06s').replace('font-size:16px','font-size:15px')+menu()}}
FIGDATA.S06s={nochrome:1,acts:{},hits:[[24,510,342,89,'goid:S07'],[24,613,342,73,'goid:S07'],[24,700,342,73,'goid:S06'],[24,785,342,26,'goid:S06']],lines:`# S06s h=844
B 0 0 390 844 c=#14120f o=0.55
B 0 375 390 520 c=#fbf7ee r=28
B 173 387 44 5 c=#d9d2bf r=3
X 24 412 342 30 L P6 22 #141210 0 0 - | Pay with a Bitcoin app
X 24 456 342 40 L P4 14 #6e6459 0 20 - | Pick how you want to pay the exact amount. Your Gifty balance leads when it covers the gift.
B 24 510 342 89 c=#141210 r=22
X 42 524 287 23 L P6 15 #fbf7ee 0 0 - | Pay from your balance
X 42 549 270 36 L P4 12 #fbf7ee 0 17 - o=0.85 | 126,520 sat plus a 10 sat transfer fee. Settles in seconds.
X 335 536 20 30 C P6 22 #fbf7ee 0 0 - | ›
B 24 613 342 73 c=#fbf7ee r=22 l=#d9d2bf/1
X 43 628 285 23 L P6 15 #141210 0 0 - | Open a Bitcoin app on this phone
X 43 653 285 18 L P4 12 #6e6459 0 0 - | Opens with the amount filled in. Phones only.
X 335 633 20 30 C P6 22 #141210 0 0 - | ›
B 24 700 342 73 c=#fbf7ee r=22 l=#d9d2bf/1
X 43 715 285 23 L P6 15 #141210 0 0 - | Copy address or show QR
X 43 740 285 18 L P4 12 #6e6459 0 0 - | For any Bitcoin app or an exchange.
X 335 720 20 30 C P6 22 #141210 0 0 - | ›
X 24 787 342 21 C P5 15 #6e6459 0 0 - | Cancel`};
FIGDATA.S06v={title:'FUND THIS GIFT',acts:{'Use it':'goid:S06','No thanks':'goid:S06'},lines:`# S06v h=844
hdr
X 28 128 334 100 L OB 50 #141210 0 48 - | WAITING FOR\\nYOUR BITCOIN
B 28 244 334 193 c=#fbf7ee r=26 d=0,10,28,-4,#000000/0.1
X 48 260 294 17 L P5 11 #6e6459 1.2 0 - | UPDATES ON THIS GIFT?
X 48 285 294 42 L P4 15 #141210 0 21 - | Use michael@michaelwmitchell.com, verified by Internet Identity.
B 48 335 294 58 c=#141210 r=29
X 48 352 294 24 C P6 17 #fbf7ee 0 0 - | Use it
X 48 401 294 20 C P5 14 #141210 0 0 - | No thanks
B 28 453 334 116 c=#fbf7ee r=26 d=0,10,28,-4,#000000/0.1
X 48 469 294 17 L P5 11 #6e6459 1.2 0 - | SEND EXACTLY
X 48 494 294 33 L P6 24 #141210 0 0 - | 126,620 sat
X 48 535 294 18 L P4 13 #6e6459 0 0 - | Deposit address and QR below, as on S06.`};
function DELS(who,who2){return {nochrome:1,acts:{'Delete my details':'goid:'+(who==='SENT'?'S08':'R08'),'Keep':'back'},lines:`# D h=844
B 0 0 390 844 c=`+(who==='SENT'?'#fbefd2':'#e4eaf8')+` r=28
X 24 72 342 17 L P5 11 #6e6459 1.2 0 - | `+who+` GIFT
X 24 102 342 36 L P6 24 #141210 0 0 - | Delete my details?
X 24 157 342 63 L P4 15 #141210 0 21 - | This removes your name and your note from this gift. `+who2+` won't see the note any more either. The gift and its bitcoin aren't affected.
B 24 236 342 55 c=#000000 r=28
X 24 252 342 23 C P6 16 #ffffff 0 0 - | Delete my details
B 24 307 342 58 r=29 l=#000000/1.5
X 24 324 342 23 C P6 16 #000000 0 0 - | Keep`}}
FIGDATA.D01=DELS('SENT','Jamie');FIGDATA.D02=DELS('RECEIVED','Chip');
