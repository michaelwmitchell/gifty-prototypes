/* R05 / R05b / R05c / R05d rebuilt from Figma (Dec 9): 1646:1913, 1646:2721, 1646:2899, 1646:3518 */
(function(){
 function build(v){
  var A=v==='a',B=v==='b',C=v==='c'||v==='d',
   H={a:3301,b:3341,c:3155,d:3155}[v],
   sub={a:'Lessons done. It\'s yours to claim.',b:'Lessons done. Matured and unsealed.',c:'Matured and unsealed. It’s yours to claim.',d:'Ready to claim, whenever you like.'}[v],
   cy=C?1872:(A?2018:2058), va=cy+299, rd=va+128, nt=rd+108, c1=nt+66, ft=c1+(C?538:538)-(A?0:0);
  if(A){c1=2619;ft=3157}else if(B){c1=2659;ft=3197}else{c1=2473;ft=3011}
  var L='# R05'+v+' h='+H+'\nB 0 0 390 540 c=#5b4a3a\nB 0 0 390 540 g=#14120f/0.3@0,#14120f/0.2@0.4,#14120f/0.9@1\n';
  if(v!=='a'){var pw=v==='d'?130:189,pt=v==='d'?'Ready to claim':'Unsealed  ·  Sep 24, 2027';L+='B 28 224 '+pw+' 26 c=#ffd000 r=999\nX 40 228 '+(pw-22)+' 18 L P6 12 #141210 1.1 0 - | '+pt.replace('  ·  ',' · ')+'\n'}
  L+='X 28 262 274 18 L P5 12 #fbf7ee 1.1 0 - | FOR YOUR BIRTHDAY · FROM UNCLE CHIP\nX 28 284 334 156 L OB 56 #fbf7ee 0 51.5 - | HAPPY\\nBIRTHDAY,\\nJAMIE!\nX 28 448 334 23 L P4 16 #fbf7ee 0 23.2 - | '+sub+'\n'
   +'B 28 482 190 36 r=999 l=#fbf7ee/1.2\nV 42 492 16 16 play #fbf7ee\nX 66 491 125 18 L P5 12 #fbf7ee 0 0 - | Gifty welcome video\n'
   +'B 28 564 334 290 c=#fbf7ee r=24 d=0,12,30,-4,#000000/0.2\nB 46 582 104 140 c=#141210 r=16\nX 56 592 37 18 L P5 12 #fbf7ee 0 0 - | No. 01\nV 70 616 56 56 BTC #f7931a\nX 56 694 44 18 L P6 12 #fbf7ee 0 0 - | Bitcoin\n'
   +'B 220 582 124 24 c=#ffd000 r=999\nX 232 585 102 18 L P6 12 #141210 0 0 - | Happy birthday!\nX 168 614 123 18 L P5 12 #62594f 1.1 0 - | FROM UNCLE CHIP\nX 46 730 139 69 L P7 46 #141210 0 0 - | ≈$100\nX 191 768 27 18 L P6 12 #141210 0 0 - | USD\nX 46 801 80 18 L P4 12 #62594f 0 0 - | 0.00120 BTC\nX 46 819 157 17 L P4 12 #62594f 0 16.8 - | 120,500 sat at today\'s rate\n'
   +'B 28 878 334 56 c=#141210 r=999 d=0,6,16,-2,#000000/0.1\nX 28 894 334 24 C P6 16 #fbf7ee 0 0 - | Claim your ≈$100\n'
   +'B 28 962 334 150 c=#fbf7ee r=24 d=0,10,28,-4,#000000/0.1\nX 52 988 286 18 L P5 12 #62594f 1.1 0 - | A NOTE FROM UNCLE CHIP\nX 52 1012 286 46 L P4 16 #141210 0 23.2 - | Happy birthday, Jamie! Hope this one kicks off something big.\nX 52 1072 79 18 L P6 14 #141210 0 17.5 - | Uncle Chip\n'
   +'X 28 1164 169 18 L P5 12 #141210 1.1 0 - | YOUR GIFT, AT A GLANCE\nX 28 1186 334 74 L OB 40 #141210 0 36.8 - | THE NUMBERS\\nWORTH WATCHING.\nX 28 1272 334 40 L P4 14 #141210 0 20.3 - | What your gift is worth right now. The value moves with the price of Bitcoin.\n'
   +'B 28 1336 334 300 c=#fbf7ee r=24 d=0,12,30,-4,#000000/0.2\nX 50 1358 118 18 L P5 12 #62594f 1.1 0 - | YOUR GIFT VALUE\nX 50 1376 203 66 L P7 44 #141210 0 0 - | ≈$100.00\nX 50 1434 83 18 L P6 12 #2f6b47 0 0 - | ▲ 2.4% today\nX 148 1434 154 17 L P4 12 #62594f 0 16.8 - | 0.00120 BTC · 120,500 sat\nB 335 1474 10 10 c=#141210 r=9999 l=#fbf7ee/2\nX 259 1411 27 18 L P6 12 #141210 0 0 - | USD\n';
  [['24H',50],['7D',98],['1M',146],['1Y',194]].forEach(function(t){var on=t[0]==='1Y';if(on)L+='B 194 1578 44 28 c=#141210 r=999\n';L+='X '+t[1]+' 1585 44 18 C P6 12 '+(on?'#fbf7ee':'#62594f')+' 0 0 - | '+t[0]+'\n'});
  L+='X 50 1612 176 18 L P5 12 #62594f 0 0 - | Data provided by CoinGecko\n';
  if(!C){L+='B 28 1652 334 150 c=#fbf7ee r=24 d=0,6,16,-2,#000000/0.1\nX 50 1674 73 18 L P5 12 #62594f 1.1 0 - | UNLOCKED\nX 50 1694 '+(A?165:210)+' 23 L P6 18 #141210 0 22.5 - | '+(A?'All 3 lessons done':'Matured and unsealed')+'\nB 50 1738 94 6 c=#141210 r=3\nB 150 1738 94 6 c=#141210 r=3\nB 250 1738 94 6 c=#141210 r=3\nX 50 1758 '+(A?181:252)+' 17 L P4 12 #62594f 0 16.8 - | '+(A?'3 of 3 done. It\'s yours to claim.':'Matured Sep 24, 2027. 3 of 3 lessons done.')+'\n';
   L+='X 28 1866 117 18 L P5 12 #141210 1.1 0 - | LEARN & UNLOCK\nX 28 1888 334 74 L OB 40 #141210 0 36.8 - | '+(A?'YOU FINISHED\\nALL THREE!':'LESSONS DONE.\\nGIFT UNSEALED.')+'\n'+(A?'X 28 1974 334 20 L P4 14 #141210 0 20.3 - | Rewatch any of them whenever you like.\n':'X 28 1974 334 60 L P4 14 #141210 0 20.3 - | Your gift reached its maturation date and is now unsealed. Tap {P6 14 #141210}Claim{P4 14 #141210} whenever you’re ready.\n')}
  else L+='X 28 1700 79 18 L P5 12 #141210 1.1 0 - | CRYPTO 101\nX 28 1722 334 74 L OB 40 #141210 0 36.8 - | BUILD YOUR\\nKNOWLEDGE.\nX 28 1808 334 40 L P4 14 #141210 0 20.3 - | From how Bitcoin works to what you can do with yours. Short lessons, watch any, anytime.\n';
  var les=[['What is bitcoin, really?','A plain-English look at what you now own.','4:10'],['Why only 21 million exist','Why a fixed supply matters, in a few minutes.','3:45'],['Keys, not accounts','How holding bitcoin works, and how to keep it safe.','5:02']];
  L+='S '+cy+' 273\n';
  les.forEach(function(q,i){var x=28+i*262;L+='B '+x+' '+cy+' 250 273 c=#fbf7ee r=24 d=0,6,16,-2,#000000/0.1\nB '+(x+12)+' '+(cy+12)+' 230 140 c=#141210 r=16\nB '+(x+47)+' '+(cy+2)+' 160 160 g=#ffd100/0.3@0,#ffd100/0@1 r=9999\nB '+(x+105)+' '+(cy+60)+' 44 44 c=#ffd000 r=9999\nV '+(x+118)+' '+(cy+72)+' 20 20 play #141210\nB '+(x+22)+' '+(cy+22)+' 83 24 c=#fbf7ee r=999\nX '+(x+35)+' '+(cy+27)+' 59 18 L P6 12 #141210 0 0 - | Lesson 0'+(i+1)+'\nX '+(x+208)+' '+(cy+126)+' 27 18 L P4 12 #fbf7ee 0 0 - | '+q[2]+'\nX '+(x+20)+' '+(cy+168)+' 218 21 L P6 16 #141210 0 20.8 - | '+q[0]+'\nX '+(x+20)+' '+(cy+197)+' 218 34 L P4 12 #62594f 0 16.8 - | '+q[1]+'\nX '+(x+16)+' '+(cy+241)+' 224 18 L P5 12 '+(C?'#62594f':'#2f6b47')+' 1.1 0 - | '+(C?'RECOMMENDED':'DONE')+'\n'});
  L+='E\n';
  var vy=cy+299;
  L+='B 28 '+vy+' 334 56 r=999 l=#141210/1.5\nX 28 '+(vy+16)+' 334 24 C P6 16 #141210 0 0 - | View all lessons\n';
  var ry=vy+128;
  L+='X 28 '+ry+' 140 18 L P5 12 #141210 1.1 0 - | WHEN YOU\'RE READY\nX 28 '+(ry+22)+' 334 74 L OB 40 #141210 0 36.8 - | WHAT YOU CAN\\nDO WITH IT.\nB 28 '+(ry+108)+' 334 50 c=#faf0d1 r=10\nB 40 '+(ry+119)+' 28 28 r=9999 l=#141210/1.5\nX 80 '+(ry+116)+' 120 17 L P5 12 #141210 0 16.8 - | '+(A||B?'Unlocked':'It\'s yours')+'\nX 80 '+(ry+133)+' 157 17 L P4 12 #62594f 0 16.8 - | Choose what to do with it.\n';
  var cards=[['Re-gift','Pass it on to someone you care about.',0,0,0,'act_regift',51],['Transfer to exchange','Move it to an exchange you use.',1,0,0,'act_transfer',36],['Claim','Move it into {P6 12 #62594f}your balance{P4 12 #62594f}.',0,1,0,'act_claim',34],['Spend','Use it at partner stores.',1,1,1,'act_spend',34],['Stake','For assets that support it.',0,2,1,'act_stake',34],['Plan','Map out what this gift could mean for you.',1,2,1,'act_plan',34]];
  cards.forEach(function(c){var x=28+c[2]*171,y=c1+c[3]*166,t=c[0];
   L+='B '+x+' '+y+' 163 154 c=#fbf7ee r=22 d=0,6,16,-2,#000000/0.1'+(c[4]?' o=0.6':'')+'\nB '+(x+16)+' '+(y+16)+' 40 40 c=#ffd000 r=12\nV '+(x+25)+' '+(y+25)+' 22 22 '+c[5]+' #141210\n';
   if(c[4])L+='B '+(x+97)+' '+(y+18)+' 50 20 c=#e0dbd0 r=999\nX '+(x+105)+' '+(y+19)+' 36 18 L P6 12 #4d463e 1.1 0 - | Soon\n';
   L+='X '+(x+16)+' '+(y+70)+' 131 '+(t==='Transfer to exchange'?36:18)+' L P6 14 #141210 0 17.5 - | '+t+'\nX '+(x+16)+' '+(y+(t==='Transfer to exchange'?112:96))+' 131 '+c[6]+' L P4 12 #62594f 0 16.8 - | '+c[1]+'\n'});
  L+='X 28 '+ft+' 334 34 C P7 12 #141210 0 17.4 - | New to this? \\n{P4 12 #141210}The Gifty welcome video covers it in two minutes.\nX 28 '+(ft+50)+' 334 17 C P4 12 #14120f 0 16.8 - | Uncle Chip via Gifty · app.giftylabs.io\nX 28 '+(ft+95)+' 334 21 C P6 14 #141210 0 0 - | Delete my details\n';
  var hits=[[28,c1+166,163,154,'next'],[28,c1,163,154,'tosend'],[199,c1+166,163,154,'toast:Spending at partner stores is coming soon.'],[28,c1+332,163,154,'toast:Staking is coming soon.'],[199,c1+332,163,154,'toast:Planning is coming soon.'],[199,c1,163,154,'toast:Transfers to an exchange are coming soon.'],[28,cy,820,273,'goid:R04'],[28,482,190,36,'toast:The welcome video plays in the real app.'],[28,ft+95,334,21,'goid:D02']];
  FIGDATA['R05'+v]={nochrome:1,acts:{'Claim your ≈$100':'next','View all lessons':'toast:All lessons open in the real app.','Delete my details':'goid:D02'},hits:hits,lines:L}}
 build('a');build('b');build('c');build('d');FIGDATA.R05=FIGDATA.R05a;
})();

/* hit-area fixes after Dec 9 refresh (R07 family) */
FIGDATA.R07.hits=[[231,238,119,32,'goid:R06d'],[28,732,159,120,'goid:R07c'],[203,732,159,120,'goid:R07b']];
FIGDATA.R07b.hits=[[286,236,52,26,'toast:Set_to_your_full_available_balance.'],[212,468,57,28,'toast:Pasted_a_sample_address.'],[277,468,53,28,'toast:Scanning_opens_the_camera_in_the_real_app.'],[298,328,40,24,'toast:Switched_between_dollars_and_bitcoin.']];
