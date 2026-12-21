/* hit-area fixes after Dec 9 refresh (run after all screens are defined) */
(function(){[['S07',849],['S07n',829]].forEach(function(a){var d=FIGDATA[a[0]];if(!d)return;var m='toast:Opens a ready-to-post note. No names or amounts.';d.hits=[[48,a[1],93,45,m],[149,a[1],93,45,m],[249,a[1],93,45,'toast:Opens your share options.']]})})();

FIGDATA.W01.hits=[[231,206,119,32,'goid:R06d'],[44,326,302,76,'goid:R07']];
/* W01c: corporate branded message variant of W01. Banner at y185, everything else drops 124px (Figma 1653:246). */
FIGDATA.W01c=(function(){var g=FIGGEN.W01.split('\n'),o=['# W01c h=990','BANNER'];
 g.forEach(function(l){if(l.charAt(0)==='#')return;var m=l.match(/^(B|X|V) ([\d.]+) ([\d.]+)(.*)$/);if(!m){o.push(l);return}var y=+m[3];if(y>=188)y+=124;o.push(m[1]+' '+m[2]+' '+y+m[4])});
 var ban='B 28 185 334 96 c=#141210 r=20\nX 48 202 240 18 L P5 12 #fbf7ee 1.1 0 - | A GIFT FROM {{COMPANY_NAME}}\nX 48 224 230 54 L P6 20 #fbf7ee 0 24 - | Thank you for a great year, {{first_name}}.\nB 290 207 52 52 c=#ffd000 r=9999\nX 290 224 52 18 C P6 12 #141210 0 0 - | Logo';
 var lines=o.join('\n').replace('BANNER',ban).replace('# W01c h=990','# W01c h=990 nohdr');
 return {title:' ',acts:{},hits:[[231,330,119,32,'goid:R06d'],[44,450,302,76,'goid:R07']],lines:lines}})();

/* T01-T05, L01, L02: bottom sheets over the screen they open from (Figma 1646:1594 etc). */
(function(){
 var GB=['X 28 24 59 36 L P7 24 #141210 0 0 - | gifty','B 322 22 40 40 c=#fbf7ee r=9999 d=0,6,16,-2,#000000/0.1','B 334 36 16 2 c=#141210 r=999','B 334 41 16 2 c=#141210 r=999','B 334 46 16 2 c=#141210 r=999',
 'X 28 96 254 46 L OB 50 #141210 0 46 - | YOUR GIFTS.','X 28 152 201 18 L P5 12 #141210 1.1 0 - | 4 SENT · ≈$525 · 0.00632 BTC','B 28 180 334 512 c=#f1ebdf r=24 d=0,10,28,0,#000000/0.1',
 'B 44 196 302 40 c=#efe9dc r=999','B 47 199 148 34 c=#141210 r=999','X 47 207 148 18 C P6 12 #fbf7ee 0 0 - | Sent · 4','X 195 207 148 18 C P5 12 #62594f 0 0 - | Received · 4',
 'B 44 248 39 28 c=#141210 r=999','X 56 253 17 18 L P5 12 #fbf7ee 0 0 - | All','B 88 248 75 28 c=#efe9dc r=999','X 100 253 53 18 L P5 12 #141210 0 0 - | Self sent','B 163 248 73 28 c=#efe9dc r=999','X 175 253 51 18 L P5 12 #141210 0 0 - | Opened','B 238 248 66 28 c=#efe9dc r=999','X 250 253 44 18 L P5 12 #141210 0 0 - | Sealed',
 'X 44 290 143 18 L P5 12 #141210 1.1 0 - | SORT · NEWEST FIRST','V 191 294.1 9.9 9.9 chevd #141210',
 'B 44 318 302 84 c=#ffffff r=16 d=0,1,2,0,#14120f/0.1','B 58 332 52 52 c=#f1ebdf r=15','V 71 345 26 26 BTC #f7931a','X 130 330 98 18 L P6 14 #141210 0 17.5 - | Jamie · ≈$100','X 130 350 150 17 L P4 12 #62594f 0 16.8 - | Birthday · Opened Sep 10','B 266 329 67 20 c=#141210 r=11','X 275 330 51 18 L P6 12 #fbf7ee 0 0 - | Opened','B 130 382 46 6 c=#2f6b47 r=999','B 182 382 46 6 c=#2f6b47 r=999','B 234 382 46 6 c=#e4dccb r=999','X 305 377 34 17 L P4 12 #62594f 0 16.8 - | 2 of 3',
 'B 44 408 302 84 c=#ffffff r=16 d=0,1,2,0,#14120f/0.1','B 58 422 52 52 c=#f1ebdf r=15','V 71 435 26 26 BTC #f7931a','X 130 420 89 18 L P6 14 #141210 0 17.5 - | Sam · ≈$250','X 130 440 170 17 L P4 12 #62594f 0 16.8 - | Claimable from Jun 12, 2036','B 270 419 60 20 c=#efe9dc r=11','X 279 420 44 18 L P6 12 #62594f 0 0 - | Sealed','B 130 472 46 6 c=#e4dccb r=999','B 182 472 46 6 c=#e4dccb r=999','B 234 472 46 6 c=#e4dccb r=999','X 304 467 35 17 L P4 12 #62594f 0 16.8 - | 0 of 3',
 'B 44 498 302 84 c=#ffffff r=16 d=0,1,2,0,#14120f/0.1','B 58 512 52 52 c=#f1ebdf r=15','V 71 525 26 26 BTC #f7931a','X 130 510 83 18 L P6 14 #141210 0 17.5 - | Mom · ≈$75','X 130 530 180 17 L P4 12 #62594f 0 16.8 - | Just because · Claimed Aug 2','B 258 509 73 20 c=#fbf7ee r=11 l=#2f6b47/1','X 268 510 55 18 L P6 12 #3f7d58 0 0 - | Claimed','B 130 562 46 6 c=#2f6b47 r=999','B 182 562 46 6 c=#2f6b47 r=999','B 234 562 46 6 c=#2f6b47 r=999','X 305 557 35 17 L P4 12 #62594f 0 16.8 - | 3 of 3','V 228 508 22 22 arrne #141210',
 'B 44 588 302 96 c=#ffffff r=16 d=0,1,2,0,#14120f/0.1','B 58 602 52 52 c=#f1ebdf r=15','V 71 615 26 26 BTC #f7931a','X 130 600 84 18 L P6 14 #141210 0 17.5 - | Alex · ≈$100','X 130 620 197 17 L P4 12 #62594f 0 16.8 - | Holidays · Not opened in 90 days','B 264 599 63 20 c=#e0dbd0 r=11','X 273 600 47 18 L P6 12 #62594f 0 0 - | Expired','B 130 642 82 28 c=#141210 r=999 d=0,8,18,-4,#14120f/0.2','X 145 647 52 18 C P6 12 #fbf7ee 0 0 - | Recover',
 'B 28 728 334 56 c=#141210 r=999 d=0,8,18,-4,#14120f/0.2','X 28 744 334 24 C P6 16 #fbf7ee 0 0 - | Send another gift'].join('\n');
 var LB=['X 28 24 59 36 L P7 24 #141210 0 0 - | gifty','B 322 22 40 40 c=#fbf7ee r=9999 d=0,6,16,-2,#000000/0.1','B 334 36 16 2 c=#141210 r=999','B 334 41 16 2 c=#141210 r=999','B 334 46 16 2 c=#141210 r=999',
 'V 28 80 24 24 caret-left #141210','X 56 84 39 18 L P5 12 #141210 1.1 0 - | BACK','X 116 84 160 18 C P7 12 #141210 1.4 0 - | LEARN & UNLOCK','X 204 84 160 18 R P5 12 #141210 1.1 0 - | 1 OF 3',
 'B 28 118 106 4 c=#141210 r=999','B 142 118 106 4 c=#141210 r=999 o=0.3','B 256 118 106 4 c=#141210 r=999 o=0.3',
 'B 28 148 334 200 c=#141210 r=24 d=0,10,28,-4,#000000/0.1','B 167 222 56 56 c=#fbf7ee r=9999','V 184 239 22 22 play #141210','B 52 312 286 3 c=#5c544d r=999','B 52 312 286 3 c=#fbf7ee r=999','X 52 292 120 17 L P4 12 #fbf7ee 0 16.8 - o=0.7 | 4:10 / 4:10',
 'X 28 364 334 18 L P5 12 #141210 1.1 0 - o=0.6 | LESSON 1 · 4:10 · PICKED BY UNCLE CHIP','X 28 384 334 62 L OB 34 #141210 0 31.3 - | WHAT IS BITCOIN,\\nREALLY?',
 'X 28 464 334 80 L P4 14 #141210 0 20.3 - o=0.8 | A short, plain explanation of what you are actually holding: a scarce digital bearer asset with no company behind it. Four minutes, no jargon.',
 'B 28 720 334 56 c=#141210 r=999 d=0,6,16,-2,#000000/0.1','X 28 737 334 21 C P6 16 #fbf7ee 0 20.8 - | Mark as completed','X 28 788 334 17 C P4 12 #141210 0 16.8 - | Nice. You can skip around and rewatch any time now.'].join('\n');
 function sheet(base,o){var H=o.h||844,L='# '+o.id+' h='+H+' nohdr\n'+(base?base+'\nB 0 0 390 '+H+' c=#000000/0.4\n':'')+'B 0 '+o.top+' 390 '+(H-o.top)+' c=#fbf7ee rr=28,28,0,0 d=0,8,32,0,#000000/0.3\nB 173 '+(o.top+12)+' 44 5 c=#141210 r=999\n'
  +'X 24 '+(o.top+40)+' 342 18 L P5 12 #62594f 0 0 - | '+o.eb+'\nX 24 '+(o.top+74)+' 342 33 L P6 22 #141210 0 0 - | '+o.t+'\n';
  o.p.forEach(function(p){L+='X 24 '+p[0]+' 342 '+p[1]+' L P4 14 #141210 0 20.3 - | '+p[2]+'\n'});
  o.b.forEach(function(b,i){L+=(b[2]?'B 24 '+b[0]+' 342 56 c=#141210 r=999\nX 24 '+(b[0]+16)+' 342 24 C P6 16 #fbf7ee 0 0 - | ':'B 24 '+b[0]+' 342 56 r=999 l=#141210/1.5\nX 24 '+(b[0]+16)+' 342 24 C P6 16 #141210 0 0 - | ')+b[1]+'\n'});
  if(o.n)L+='X 24 '+o.n[0]+' 342 17 L P4 12 #62594f 0 16.8 - | '+o.n[1]+'\n';
  var old=FIGDATA[o.id]||{};return {title:' ',nochrome:1,acts:old.acts||{},hits:old.hits,lines:L}}
 var A='YOUR GIFT FOR JAMIE';
 FIGDATA.T01=sheet('',{id:'T01',top:425,eb:A,t:'Top up',p:[[548,60,'Your gift is 0.00020 BTC short. Top it up by Jan 15, or it closes and you can take back what you paid.'],[624,40,'Pay from your balance: settles in seconds. Or deposit Bitcoin above the minimum shown.']],b:[[680,'Pay from your balance',1],[752,'Deposit Bitcoin']]});
 FIGDATA.T02=sheet('',{id:'T02',top:465,eb:A,t:'Fund your gift now',p:[[588,20,'If it isn’t funded by Jan 15, this gift closes.'],[624,40,'Nobody can open it until it is fully funded. Once it is, the gift stays open for 90 days.']],b:[[680,'Pay from your balance',1],[752,'Show deposit address']]});
 FIGDATA.T03=sheet('',{id:'T03',top:501,eb:A,t:'Closed',p:[[624,40,'This gift wasn’t funded in full by the deadline, so it closed. A late payment can’t reopen it.']],b:[[680,'Take back what’s in the gift',1],[752,'Start a new gift']]});
 FIGDATA.T04=sheet('',{id:'T04',top:501,eb:'YOUR GIFTS',t:'Too many gifts waiting',p:[[624,40,'Fund one of your waiting gifts, or let one close, before you start another.']],b:[[680,'View my gifts',1],[752,'Close']]});
 FIGDATA.T05=sheet('',{id:'T05',top:573,eb:'GIFTY EMAILS',t:'Stop Gifty emails?',p:[[696,40,'One tap stops reminders and any later ‘Send by Gifty’ email to this address, from any sender.']],b:[[752,'Stop emails',1]]});
 FIGDATA.L01=sheet('',{id:'L01',top:537,eb:'LESSON 1 · CHECK',t:'Quick check',p:[[660,40,'Question 1 of 3: [question text from the lesson catalogue]'],[716,20,'(a) [answer]   (b) [answer]   (c) [answer]']],b:[[752,'Mark as completed',1]]});
 FIGDATA.L02=sheet('',{id:'L02',top:504,eb:'LESSON 1 · CHECK',t:'Quick check',p:[[627,40,'Question 1 of 3: [question text from the lesson catalogue]'],[683,20,'(a) [answer]   (b) [answer]   (c) [answer]']],b:[[719,'Try again',1]],n:[791,'Not quite. Have another look at the lesson, then try again.']});

 var RB=['B 0 0 390 540 img','B 0 0 390 540 g=#14120f/0.3@0,#14120f/0.2@0.4,#14120f/0.9@1','X 28 262 274 18 L P5 12 #fbf7ee 1.1 0 - | FOR YOUR BIRTHDAY · FROM UNCLE CHIP','X 28 284 334 156 L OB 56 #fbf7ee 0 51.5 - | HAPPY\\nBIRTHDAY,\\nJAMIE!','X 28 448 334 24 L P4 16 #fbf7ee 0 0 - | 0.001205 BTC is now in {P6 16 #fbf7ee}your balance{P4 16 #fbf7ee}.',
 'B 28 224 83 26 c=#ffd000 r=999','X 40 228 61 18 L P6 12 #141210 1.1 0 - | Claimed','B 28 560 334 148 c=#fbf7ee r=24 d=0,10,28,-4,#000000/0.1','X 52 586 286 18 L P5 12 #62594f 1.1 0 - | BALANCE TO DATE','X 52 608 171 60 L P7 40 #141210 0 0 - | ≈$112.00','X 52 666 275 17 L P4 12 #62594f 0 16.8 - | 0.001205 BTC · Up ≈$12 since Uncle Chip sent it',
 'B 28 728 334 56 c=#141210 r=999 d=0,6,16,-2,#000000/0.1','X 28 745 334 21 C P6 16 #fbf7ee 0 20.8 - | Go to your balance','B 28 796 334 56 r=999 l=#141210/1.5','X 28 813 334 21 C P6 16 #141210 0 20.8 - | Re-gift','X 28 880 334 21 C P6 14 #141210 0 0 - | Delete my details'].join('\n');
 FIGDATA.D01=sheet('',{id:'D01',top:481,eb:'SENT GIFT',t:'Delete my details?',p:[[604,60,'This removes your name and your note from this gift. Jamie won’t see the note any more either. The gift and its bitcoin aren’t affected.']],b:[[680,'Delete my details',1],[752,'Keep']]});
 FIGDATA.D02=sheet('',{id:'D02',h:932,top:569,eb:'RECEIVED GIFT',t:'Delete my details?',p:[[692,60,'This removes your name and your note from this gift. Uncle Chip won’t see the note any more either. The gift and its bitcoin aren’t affected.']],b:[[768,'Delete my details',1],[840,'Keep']]});
})();
