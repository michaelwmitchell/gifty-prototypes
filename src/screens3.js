/* ===== batch 2: S07e + simple full-screen states ===== */
function SIMP(o){var y=157,L='# T h=844\nB 0 0 390 844 c='+(o.bg||'#fbefd2')+' r=28\nX 24 72 342 17 L P5 11 #6e6459 1.2 0 - | '+o.eb+'\nX 24 102 342 36 L P6 24 #141210 0 0 - | '+o.t+'\n';
 (o.p||[]).forEach(function(p){var n=Math.ceil(p.length/46),h=n*21;L+='X 24 '+y+' 342 '+h+' L P4 15 #141210 0 21 - | '+p+'\n';y+=h+16});
 (o.b||[]).forEach(function(b,i){var h=i?58:55;L+=i?'B 24 '+y+' 342 '+h+' r=29 l=#000000/1.5\nX 24 '+(y+17)+' 342 23 C P6 16 #000000 0 0 - | '+b+'\n':'B 24 '+y+' 342 '+h+' c=#000000 r=28\nX 24 '+(y+16)+' 342 23 C P6 16 #ffffff 0 0 - | '+b+'\n';y+=h+16});
 return {nochrome:1,acts:o.acts,lines:L}}
FIGDATA.T01=SIMP({eb:'YOUR GIFT FOR JAMIE',t:'Top up',p:['Your gift is [amount] short. Top it up by [date], or it closes and you can take back what you paid.','{P6 15 #141210}Pay from your balance{P4 15 #141210}: settles in seconds. Or deposit Bitcoin above the minimum shown.'],b:['Pay from your balance','Deposit Bitcoin'],acts:{'Pay from your balance':'goid:S07e','Deposit Bitcoin':'goid:S06'}});
FIGDATA.T02=SIMP({eb:'YOUR GIFT FOR JAMIE',t:'Fund your gift now',p:['If it isn’t funded by [date], this gift closes.','Nobody can open it until it is fully funded. Once it is, the gift stays open for 90 days.'],b:['Pay from your balance','Show deposit address'],acts:{'Pay from your balance':'goid:S07e','Show deposit address':'goid:S06'}});
FIGDATA.T03=SIMP({eb:'YOUR GIFT FOR JAMIE',t:'Closed',p:['This gift wasn’t funded in full by the deadline, so it closed. A late payment can’t reopen it.'],b:['Take back what’s in the gift','Start a new gift'],acts:{'Take back what’s in the gift':'toast:Your bitcoin is back in your balance.','Start a new gift':'goid:S01a'}});
FIGDATA.T04=SIMP({eb:'YOUR GIFTS',t:'Too many gifts waiting',p:['Fund one of your waiting gifts, or let one close, before you start another.'],b:['View my gifts','Close'],acts:{'View my gifts':'goid:S08','Close':'back'}});
FIGDATA.T05=SIMP({bg:'#e4eaf8',eb:'GIFTY EMAILS',t:'Stop Gifty emails?',p:['One tap stops reminders and any later ‘Send by Gifty’ email to this address, from any sender.'],b:['Stop emails'],acts:{'Stop emails':'toast:Emails stopped.'}});
FIGDATA.S07e={acts:{'Save my email':'toast:Email saved. Check your inbox to confirm.','View your gifts':'goid:S08'},lines:`# S07e h=884
V 0 0 1 1 ok #fbf7ee
X 28 88 334 17 L P5 11 #141210 1.2 0 - | SENT · WAITING FOR THE NETWORK
X 28 121 334 50 L OB 50 #141210 0 48 - | ON ITS WAY.
X 28 183 334 63 L P4 15 #141210 0 21 - | We’re wrapping your gift and sending it to Jamie. This can take about an hour, so feel free to close this page.
B 28 262 334 218 c=#fbf7ee r=26 d=0,10,28,-4,#000000/0.1
V 52 288 20 20 ok #4a7c59
X 84 288 254 21 L P6 14 #141210 0 0 - | Seen on the network
X 84 309 254 17 L P4 11 #6e6459 0 0 - | 126,620 sat from your balance, 2 min ago
B 52 334 286 1 c=#e3dccb
V 52 352 20 20 clock #141210
X 84 352 254 21 L P6 14 #141210 0 0 - | Confirming and converting
X 84 373 254 17 L P4 11 #6e6459 0 0 - | Confirming · 1 of 4
B 52 398 286 1 c=#e3dccb
B 52 416 20 20 r=10 l=#a09888/1.5
X 84 416 254 21 L P6 14 #141210 0 0 - | Gift email sent to Jamie
X 84 437 254 17 L P4 11 #6e6459 0 0 - | Sent the moment it lands.
B 28 496 334 191 c=#fbf7ee r=26 d=0,10,28,-4,#000000/0.1
X 48 512 294 34 L P5 11 #6e6459 1.2 0 - | WANT AN EMAIL WHEN IT’S FUNDED AND OPENED? (OPTIONAL)
B 48 554 294 49 c=#ffffff r=14 l=#d9d2bf/1
X 63 567 264 23 L P4 15 #a09888 0 0 - | you@example.com
B 48 611 294 60 r=30 l=#141210/1.5
X 49 629 292 24 C P6 16 #141210 0 0 - | Save my email
X 28 703 334 54 L P4 12 #141210 0 18 - | Used only for updates about your gifts. Verify it with Internet Identity to also get warnings before a gift closes.
B 28 773 334 58 c=#141210 r=29
X 28 790 334 24 C P6 16 #fbf7ee 0 0 - | View your gifts`};
