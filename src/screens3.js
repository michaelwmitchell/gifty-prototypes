/* ===== batch 2: S07e + simple full-screen states ===== */
function SIMP(o){var y=157,L='# T h=844\nB 0 0 390 844 c='+(o.bg||'#fbefd2')+' r=28\nX 24 72 342 17 L P5 11 #62594f 1.2 0 - | '+o.eb+'\nX 24 102 342 36 L P6 24 #141210 0 0 - | '+o.t+'\n';
 (o.p||[]).forEach(function(p){var n=Math.ceil(p.length/46),h=n*21;L+='X 24 '+y+' 342 '+h+' L P4 15 #141210 0 21 - | '+p+'\n';y+=h+16});
 (o.b||[]).forEach(function(b,i){var h=i?58:55;L+=i?'B 24 '+y+' 342 '+h+' r=29 l=#000000/1.5\nX 24 '+(y+17)+' 342 23 C P6 16 #000000 0 0 - | '+b+'\n':'B 24 '+y+' 342 '+h+' c=#000000 r=28\nX 24 '+(y+16)+' 342 23 C P6 16 #ffffff 0 0 - | '+b+'\n';y+=h+16});
 return {nochrome:1,acts:o.acts,lines:L}}
FIGDATA.T01=SIMP({eb:'YOUR GIFT FOR JAMIE',t:'Top up',p:['Your gift is [amount] short. Top it up by [date], or it closes and you can take back what you paid.','{P6 15 #141210}Pay from your balance{P4 15 #141210}: settles in seconds. Or deposit Bitcoin above the minimum shown.'],b:['Pay from your balance','Deposit Bitcoin'],acts:{'Pay from your balance':'goid:S07','Deposit Bitcoin':'goid:S06'}});
FIGDATA.T02=SIMP({eb:'YOUR GIFT FOR JAMIE',t:'Fund your gift now',p:['If it isn’t funded by [date], this gift closes.','Nobody can open it until it is fully funded. Once it is, the gift stays open for 90 days.'],b:['Pay from your balance','Show deposit address'],acts:{'Pay from your balance':'goid:S07','Show deposit address':'goid:S06'}});
FIGDATA.T03=SIMP({eb:'YOUR GIFT FOR JAMIE',t:'Closed',p:['This gift wasn’t funded in full by the deadline, so it closed. A late payment can’t reopen it.'],b:['Take back what’s in the gift','Start a new gift'],acts:{'Take back what’s in the gift':'toast:Your bitcoin is back in your balance.','Start a new gift':'goid:S01a'}});
FIGDATA.T04=SIMP({eb:'YOUR GIFTS',t:'Too many gifts waiting',p:['Fund one of your waiting gifts, or let one close, before you start another.'],b:['View my gifts','Close'],acts:{'View my gifts':'goid:S08','Close':'back'}});
FIGDATA.T05=SIMP({bg:'#e4eaf8',eb:'GIFTY EMAILS',t:'Stop Gifty emails?',p:['One tap stops reminders and any later ‘Send by Gifty’ email to this address, from any sender.'],b:['Stop emails'],acts:{'Stop emails':'toast:Emails stopped.'}});
FIGDATA.S07e={acts:{'Save my email':'toast:Email saved. Check your inbox to confirm.','View your gifts':'goid:S08'},lines:`# S07e h=884
V 0 0 1 1 ok #fbf7ee
X 28 88 334 17 L P5 11 #141210 1.2 0 - | SENT · WAITING FOR THE NETWORK
X 28 121 334 50 L OB 50 #141210 0 48 - | ON ITS WAY.
X 28 183 334 63 L P4 15 #141210 0 21 - | We’re wrapping your gift and sending it to Jamie. This can take about an hour, so feel free to close this page.
B 28 262 334 218 c=#fbf7ee r=26 d=0,10,28,-4,#000000/0.1
V 52 288 20 20 ok #2f6b47
X 84 288 254 21 L P6 14 #141210 0 0 - | Seen on the network
X 84 309 254 17 L P4 11 #62594f 0 0 - | 126,620 sat from your balance, 2 min ago
B 52 334 286 1 c=#e3dccb
V 52 352 20 20 clock #141210
X 84 352 254 21 L P6 14 #141210 0 0 - | Confirming and converting
X 84 373 254 17 L P4 11 #62594f 0 0 - | Confirming · 1 of 4
B 52 398 286 1 c=#e3dccb
B 52 416 20 20 r=10 l=#a09888/1.5
X 84 416 254 21 L P6 14 #141210 0 0 - | Gift email sent to Jamie
X 84 437 254 17 L P4 11 #62594f 0 0 - | Sent the moment it lands.
B 28 496 334 191 c=#fbf7ee r=26 d=0,10,28,-4,#000000/0.1
X 48 512 294 34 L P5 11 #62594f 1.2 0 - | WANT AN EMAIL WHEN IT’S FUNDED AND OPENED? (OPTIONAL)
B 48 554 294 49 c=#ffffff r=14 l=#d9d2bf/1
X 63 567 264 23 L P4 15 #a09888 0 0 - | you@example.com
B 48 611 294 60 r=30 l=#141210/1.5
X 49 629 292 24 C P6 16 #141210 0 0 - | Save my email
X 28 703 334 54 L P4 12 #141210 0 18 - | Used only for updates about your gifts. Verify it with Internet Identity to also get warnings before a gift closes.
B 28 773 334 58 c=#141210 r=29
X 28 790 334 24 C P6 16 #fbf7ee 0 0 - | View your gifts`};
/* bounced / can't be delivered / lesson check / empty received */
FIGDATA.S08x={title:'SENT GIFT',acts:FIGDATA.S08b.acts,hits:FIGDATA.S08b.hits,lines:FIGDATA.S08b.lines.replace('# S08b','# S08x').replace('| DELIVERED','| DELIVERY').replace('By email, Sep 29','Bounced · Sep 29')};
FIGDATA.S08y={title:'SENT GIFT',acts:{},lines:`# S08y h=852
hdr
X 28 112 334 100 L OB 50 #141210 0 48 - | CAN’T BE\\nDELIVERED.
X 28 228 334 42 L P4 15 #141210 0 21 - | This gift can’t be delivered, so it can’t be opened.
X 28 282 334 22 L P4 15 #62594f 0 0 - | You can take back what’s in it after {date}.
B 28 332 334 126 c=#fbf7ee r=26 d=0,6,16,-2,#000000/0.1
X 50 356 100 15 L P5 10 #62594f 1.4 0 - | SENT
X 240 353 100 21 R P6 14 #141210 0 0 - | Sep 29
X 50 389 100 15 L P5 10 #62594f 1.4 0 - | AMOUNT
X 190 386 150 21 R P6 14 #141210 0 0 - | 120,500 sat
X 50 422 140 15 L P5 10 #62594f 1.4 0 - | TAKE BACK AFTER
X 240 419 100 21 R P6 14 #141210 0 0 - | {date}`};
FIGDATA.L01=SIMP({bg:'#e4eaf8',eb:'LESSON 1 · CHECK',t:'Quick check',p:['Question 1 of 3: [question text from the lesson catalogue]','(a) [answer]   (b) [answer]   (c) [answer]'],b:['Mark as completed'],acts:{'Mark as completed':'back'}});
FIGDATA.R08b={title:' ',acts:{},hits:[[47,199,148,34,'toS8'],[28,716,334,56,'tosend']],lines:`# R08b h=844
X 28 96 334 48 L OB 50 #141210 0 48 - | YOUR GIFTS.
X 28 152 334 15 L P5 10 #141210 1.4 0 - | 0 RECEIVED
B 28 180 334 440 c=#f1ebdf r=24 d=0,10,28,0,#000000/0.14
B 44 196 302 40 c=#efe9dc r=20
B 195 199 148 34 c=#141210 r=17
X 47 207 148 18 C P5 12 #62594f 0 0 - | Sent · 4
X 195 207 148 18 C P6 12 #fbf7ee 0 0 - | Received · 0
X 52 296 286 24 L P5 17 #141210 0 0 - | No gifts received yet.
X 52 325 286 42 L P4 15 #141210 0 21 - | When someone sends you a gift and you open it, it shows up here.
B 28 716 334 56 c=#141210 r=28 d=0,8,9,0,#14120f/0.22
X 28 732 334 24 C P6 16 #fbf7ee 0 0 - | Send another gift`};
/* send to another account, unavailable, report issue, settings email */
FIGDATA.A01={acts:{'Send':'toast:Sent. Nothing moves in this prototype.'},lines:`# A01 h=844
X 28 88 334 17 L P5 11 #141210 1.2 0 - | YOUR BALANCE
X 28 118 334 150 L OB 50 #141210 0 48 - | SEND TO\\nANOTHER\\nACCOUNT.
X 28 278 334 42 L P4 15 #141210 0 21 - | Send your balance as ckBTC to another Internet Computer account, such as Oisy.
B 28 332 334 110 c=#fbf7ee r=26 d=0,10,28,-4,#000000/0.1
X 48 351 294 17 L P5 11 #62594f 1.2 0 - | ACCOUNT
B 48 376 294 49 c=#ffffff r=14 l=#d9d2bf/1
X 63 389 264 23 L P4 15 #a09888 0 0 - | Paste an account
B 28 458 334 112 c=#fbf7ee r=26 d=0,10,28,-4,#000000/0.1
X 48 477 294 17 L P5 11 #62594f 1.2 0 - | AMOUNT
X 48 504 294 24 L P6 18 #141210 0 0 - | All of it · 255,390 sat
X 48 538 294 18 L P4 13 #62594f 0 0 - | $112.00
B 28 586 334 94 c=#fbf7ee r=26 d=0,10,28,-4,#000000/0.1
X 48 608 150 15 L P5 10 #62594f 1.2 0 - | FEE
X 190 604 150 21 R P6 14 #141210 0 0 - | 10 sat
B 48 633 294 1 c=#e3dccb
X 48 646 150 15 L P5 10 #62594f 1.2 0 - | TOTAL TAKEN
X 190 642 150 21 R P6 14 #141210 0 0 - | 255,400 sat
B 28 696 334 58 c=#141210 r=29
X 28 713 334 24 C P6 17 #fbf7ee 0 0 - | Send
X 28 768 334 54 L P4 13 #141210 0 18 - | No minimum. It stays ckBTC and doesn’t go to a Bitcoin address. Check the account: sends can’t be reversed.`};
FIGDATA.U01={acts:{'Try again':'goid:S01a','Need help? Report an issue':'gomenu:M04n'},hits:[[28,326,334,26,'gomenu:M04n']],lines:`# U01 h=844
X 28 88 334 100 L OB 50 #141210 0 48 - | GIFTY IS\\nUNAVAILABLE.
X 28 205 334 63 L P4 15 #141210 0 21 - | Gifty isn’t responding right now. Please try again in a few minutes. If it keeps happening, report an issue.
B 28 283 334 58 r=29 l=#141210/1.5
X 28 300 334 24 C P6 16 #141210 0 0 - | Try again
X 28 360 334 20 C P4 13 #141210 0 0 - | Need help? Report an issue
H 28 283 334 58 goid:S01a`};
FIGDATA.U01.hits=[[28,283,334,58,'goid:S01a'],[28,355,334,30,'gomenu:M04n']];
FIGDATA.M04n={acts:{'Email support@giftylabs.io':'toast:Opens your email app.','Copy address':'toast:Address copied.'},hits:[[20,60,110,28,'back']],lines:`# M04n h=844
X 28 66 100 17 L P5 11 #141210 1.2 0 - | ‹  BACK
X 28 88 334 100 L OB 50 #141210 0 48 - | REPORT AN\\nISSUE.
X 28 205 334 63 L P4 15 #141210 0 21 - | Tell us what went wrong and we’ll look into it. We’ll never ask for a recovery phrase or passcode, so don’t send one.
B 28 283 334 150 c=#fbf7ee r=26 d=0,10,28,-4,#000000/0.1
X 48 300 294 15 L P5 10 #62594f 1.2 0 - | WE’LL ADD, SO WE CAN FIND IT
X 48 326 294 20 L P4 13 #141210 0 0 - | Gift reference · {{gift_id}}
X 48 353 294 20 L P4 13 #141210 0 0 - | Screen · {{screen_name}}
X 48 380 294 20 L P4 13 #141210 0 0 - | Time · {{time}}
X 48 407 294 20 L P4 13 #141210 0 0 - | App version · {{app_version}}
B 28 458 334 58 c=#141210 r=29
X 28 475 334 24 C P6 16 #fbf7ee 0 0 - | Email support@giftylabs.io
B 28 532 334 58 r=29 l=#141210/1.5
X 28 549 334 24 C P6 16 #141210 0 0 - | Copy address`};
FIGDATA.M01e={acts:{'Verify with Internet Identity':'toast:Verified. Warnings before a gift closes are on.'},lines:`# M01e h=844
X 28 88 334 17 L P5 11 #141210 1.2 0 - | YOUR GIFTS · SETTINGS
X 28 118 334 52 L OB 50 #141210 0 48 - | YOUR EMAIL.
B 28 183 334 170 c=#fbf7ee r=26 d=0,10,28,-4,#000000/0.1
X 48 200 294 17 L P5 11 #62594f 1.2 0 - | EMAIL FOR GIFT UPDATES
X 48 224 294 24 L P6 17 #141210 0 0 - | michael@michaelwmitchell.com
B 48 258 80 24 c=#efe0c4 r=12
X 48 262 80 15 C P6 11 #6b4b1f 0 0 - | Not verified
X 48 292 294 42 L P4 13 #62594f 0 18 - | Warnings before a gift closes or when it’s short of the full amount only go to a verified address.
B 28 368 334 58 c=#141210 r=29
X 28 385 334 24 C P6 16 #fbf7ee 0 0 - | Verify with Internet Identity
B 28 442 334 83 c=#fbf7ee r=26 d=0,10,28,-4,#000000/0.1
X 48 463 220 21 L P6 15 #141210 0 0 - | Email me about my gifts
X 48 495 260 18 L P4 12 #62594f 0 0 - | Funded, opened and reminder emails.
B 292 461 44 26 c=#141210 r=13
B 312 464 20 20 c=#fbf7ee r=10`};
function AA(o){var e=o.err?40:0,L='# A h='+(844+e+(o.h||0))+'\nX 28 88 334 17 L P5 11 #141210 1.2 0 - | YOUR BALANCE\nX 28 118 334 150 L OB 50 #141210 0 48 - | SEND TO\\nANOTHER\\nACCOUNT.\nX 28 278 334 '+(o.intro.length>80?63:42)+' L P4 15 #141210 0 21 - | '+o.intro+'\n';
 var y=o.intro.length>80?361:332;
 L+='B 28 '+y+' 334 '+(110+e)+' c=#fbf7ee r=26 d=0,10,28,-4,#000000/0.1\nX 48 '+(y+19)+' 294 17 L P5 11 #6e6459 1.2 0 - | ACCOUNT\nB 48 '+(y+44)+' 294 49 c=#ffffff r=14 l=#d9d2bf/1\nX 63 '+(y+57)+' 264 23 L P4 15 '+(o.val?'#6e6459':'#a09888')+' 0 0 - | '+(o.val||'Paste an account')+'\n';
 if(o.err)L+='X 48 '+(y+104)+' 294 36 L P4 13 #b3261e 0 18 - | '+o.err+'\n';
 y+=126+e;L+='B 28 '+y+' 334 112 c=#fbf7ee r=26 d=0,10,28,-4,#000000/0.1\nX 48 '+(y+19)+' 294 17 L P5 11 #6e6459 1.2 0 - | AMOUNT\nX 48 '+(y+46)+' 294 24 L P6 18 #141210 0 0 - | '+o.amt+'\nX 48 '+(y+80)+' 294 18 L P4 13 #6e6459 0 0 - | '+o.sub+'\n';
 y+=128;L+='B 28 '+y+' 334 94 c=#fbf7ee r=26 d=0,10,28,-4,#000000/0.1\nX 48 '+(y+22)+' 150 15 L P5 10 #6e6459 1.2 0 - | FEE\nX 190 '+(y+18)+' 150 21 R P6 14 #141210 0 0 - | 10 sat\nB 48 '+(y+47)+' 294 1 c=#e3dccb\nX 48 '+(y+60)+' 150 15 L P5 10 #6e6459 1.2 0 - | '+o.l2+'\nX 190 '+(y+56)+' 150 21 R P6 14 #141210 0 0 - | '+o.v2+'\n';
 y+=110;L+='B 28 '+y+' 334 58 c='+(o.dis?'#a8830a':'#141210')+' r=29\nX 28 '+(y+17)+' 334 24 C P6 17 '+(o.dis?'#ffd000':'#fbf7ee')+' 0 0 - | Send\nX 28 '+(y+72)+' 334 54 L P4 13 #141210 0 18 - | No minimum. It stays ckBTC and doesn’t go to a Bitcoin address. Check the account: sends can’t be reversed.';
 return {acts:o.acts||{},lines:L}}
FIGDATA.A02=AA({intro:'Send your balance as ckBTC to another Internet Computer account, such as Oisy.',val:'not-an-account',err:'That isn’t a valid account. Check it and try again.',amt:'All of it · 255,390 sat',sub:'$112.00',l2:'TOTAL TAKEN',v2:'255,400 sat',dis:1});
FIGDATA.A03=AA({intro:'Your balance is the same as or less than the fee, so there’s nothing to send. Add more Bitcoin to your balance first.',amt:'Nothing to send',sub:'Your balance is 8 sat',l2:'BALANCE',v2:'8 sat',dis:1});
FIGDATA.A01.acts={'Send':'goid:A04'};
FIGDATA.A04={acts:{},hits:[[0,0,390,844,'goid:A05']],lines:`# A04 h=844
X 28 88 334 17 L P5 11 #141210 1.2 0 - | YOUR BALANCE
X 28 118 334 52 L OB 50 #141210 0 48 - | SENDING.
X 28 180 334 42 L P4 15 #141210 0 21 - | Sending 255,390 sat to the account. This takes a few seconds. Please keep this page open.`};
FIGDATA.A05={acts:{'Back to your balance':'goid:R08'},lines:`# A05 h=844
X 28 88 334 17 L P5 11 #141210 1.2 0 - | YOUR BALANCE
X 28 118 334 52 L OB 50 #141210 0 48 - | SENT.
X 28 180 334 42 L P4 15 #141210 0 21 - | 255,390 sat is on its way to the account. Fee 10 sat. Total taken 255,400 sat.
B 28 241 334 58 c=#141210 r=29
X 28 258 334 24 C P6 16 #fbf7ee 0 0 - | Back to your balance`};
FIGDATA.S02v={title:'SEND A GIFT',acts:{'Sign in with Internet Identity':'goid:S03','Continue':'goid:S03'},lines:`# S02v h=844
hdr STEP 02 / 04
P 28
P 116
P 204 o
P 292 o
X 28 146 334 100 L OB 50 #141210 0 48 - | WANT UPDATES\\nON THIS GIFT?
X 28 256 334 42 L P4 15 #141210 0 21 - | Optional. We’ll email you when it’s funded and opened.
B 28 314 334 143 c=#fbf7ee r=26 d=0,10,28,-4,#000000/0.1
X 48 332 294 15 L P5 10 #62594f 1.2 0 - | FROM INTERNET IDENTITY
X 48 355 294 24 L P6 16 #141210 0 0 - | Sign in to use your email
B 48 391 294 58 c=#141210 r=29
X 48 408 294 24 C P6 16 #fbf7ee 0 0 - | Sign in with Internet Identity
X 28 480 334 20 C P4 12 #62594f 0 0 - | or type one
B 28 512 334 118 c=#fbf7ee r=26 d=0,10,28,-4,#000000/0.1
X 48 530 294 15 L P5 10 #62594f 1.2 0 - | YOUR EMAIL
B 48 554 294 49 c=#ffffff r=14 l=#d9d2bf/1
X 63 567 264 23 L P4 15 #a09888 0 0 - | you@example.com
B 28 646 334 58 c=#141210 r=29
X 28 663 334 24 C P6 17 #fbf7ee 0 0 - | Continue`};
FIGDATA.S06n={nochrome:1,acts:{'Pay from your balance':'goid:S07'},hits:[[24,510,342,89,'goid:S07'],[24,785,342,26,'goid:S06']],lines:`# S06n h=844
B 0 0 390 844 c=#14120f o=0.55
B 0 410 390 440 c=#fbf7ee r=28
B 173 422 44 5 c=#d9d2bf r=3
X 24 447 342 30 L P6 22 #141210 0 0 - | Pay your gift
X 24 491 342 63 L P4 14 #62594f 0 20 - | This gift is about to close. A Bitcoin deposit could take too long to confirm, so only {P6 14 #141210}your balance{P4 14 #6e6459} is offered. It settles in seconds.
B 24 568 342 89 c=#141210 r=22
X 42 582 287 23 L P6 15 #fbf7ee 0 0 - | Pay from your balance
X 42 607 270 36 L P4 12 #fbf7ee 0 17 - o=0.85 | 126,520 sat plus a 10 sat transfer fee. Settles in seconds.
X 335 594 20 30 C P6 22 #fbf7ee 0 0 - | ›
X 24 787 342 21 C P5 15 #62594f 0 0 - | Cancel`};
FIGDATA.S06n.hits=[[24,568,342,89,'goid:S07'],[24,785,342,26,'goid:S06']];
FIGDATA.L02=SIMP({bg:'#e4eaf8',eb:'LESSON 1 · CHECK',t:'Quick check',p:['Question 1 of 3: [question text from the lesson catalogue]','(a) [answer]   (b) [answer]   (c) [answer]'],b:['Try again'],acts:{'Try again':'goid:L01'}});
FIGDATA.L02.lines+='X 24 335 342 42 L P4 15 #141210 0 21 - | Not quite. Have another look at the lesson, then try again.\n';
FIGDATA.S08z={title:'SENT GIFT',acts:{'Take back what’s in the gift':'toast:Your bitcoin is back in your balance.'},lines:FIGDATA.S08y.lines.replace('# S08y','# S08z').replace('You can take back what’s in it after {date}.\n','').replace(/X 28 282 334 22 L P4 15 #62594f 0 0 - \| .*\n/,'').replace('{date}','Available now')+'\nB 28 440 334 58 c=#141210 r=29\nX 28 457 334 24 C P6 16 #fbf7ee 0 0 - | Take back what’s in the gift'};
FIGDATA.S08z.lines=FIGDATA.S08z.lines.replace('| TAKE BACK AFTER','| TAKE BACK').replace('| {date}','| Available now');
FIGDATA.S06cs={nochrome:1,acts:{'Copy link':'toast:Link copied. Nothing was sent in this prototype.','Text':'goid:S07','WhatsApp':'goid:S07','Email':'goid:S07'},hits:[[24,590,342,60,'toast:Link copied. Nothing was sent in this prototype.'],[40,500,80,80,'goid:S07'],[155,500,80,80,'goid:S07'],[270,500,80,80,'goid:S07'],[0,0,390,300,'back']],lines:`# S06cs h=844
B 0 0 390 980 c=#14120f o=0.55
B 0 487 390 493 c=#fbf7ee r=28
B 173 499 44 5 c=#d9d2bf r=3
X 24 524 342 30 L P6 20 #141210 0 0 - | Send it to Jamie
X 24 566 342 42 L P4 14 #62594f 0 20 - | Pick an app. The gift image and link are already in your message.
B 48 634 56 56 c=#141210 r=28
X 48 646 56 30 C P6 18 #ffd000 0 0 - | T
X 28 696 96 20 C P5 14 #141210 0 0 - | Text
B 167 634 56 56 c=#141210 r=28
X 167 646 56 30 C P6 18 #ffd000 0 0 - | W
X 147 696 96 20 C P5 14 #141210 0 0 - | WhatsApp
B 286 634 56 56 c=#141210 r=28
X 286 646 56 30 C P6 18 #ffd000 0 0 - | @
X 266 696 96 20 C P5 14 #141210 0 0 - | Email
B 24 728 342 58 r=29 l=#141210/1.5
X 24 745 342 24 C P6 16 #141210 0 0 - | Copy link
X 24 800 342 20 C P4 12 #62594f 0 0 - | Gifty hasn’t emailed Jamie. You choose who gets it.`};
FIGDATA.S06cs.hits=[[24,728,342,58,'toast:Link copied. Nothing was sent in this prototype.'],[48,634,56,80,'goid:S07'],[167,634,56,80,'goid:S07'],[286,634,56,80,'goid:S07']];
/* ---- S07 on its way (Figma 1646:1401 / no email 3296:1063) and S07b overlay (2670:2) ---- */
function S07L(noMail){var d=noMail?-20:0,L='# S07 h='+(1062+d)+'\n',Y=function(y){return +(y+d).toFixed(1)};
 L+='X 28 96 334 100 L OB 50 #141210 0 48 - | ON ITS\\nWAY.\n';
 L+='X 28 208 334 '+(noMail?63:84)+' L P4 15 #141210 0 21 - | We’re wrapping your gift and sending it to Jamie. This can take about an hour, so feel free to close this page.'+(noMail?'':' We’ll email you when it lands, and again when Jamie opens it.')+'\n';
 L+='B 28 '+Y(310)+' 334 72 c=#fbf7ee r=24 d=0,6,16,-2,#000000/0.1\nB 44 '+Y(322)+' 40 48 c=#141210 r=12\nV 52 '+Y(334)+' 24 24 BTC #f7931a\nX 96 '+Y(328)+' 160 15 L P5 10 #62594f 1.2 0 - | YOUR GIFT IS\nX 96 '+Y(346)+' 230 21 L P6 14 #141210 0 0 - | Bitcoin · $100 · 0.00120 BTC\n';
 L+='B 28 '+Y(398)+' 334 217 c=#fbf7ee r=26 d=0,10,28,-4,#000000/0.1\n';
 L+='V 52 '+Y(424)+' 22 22 ok #2f6b47\nX 84 '+Y(423)+' 254 21 L P6 14 #141210 0 0 - | Seen on the network\nX 84 '+Y(443)+' 254 17 L P4 11 #62594f 0 0 - | 126,620 sat from your balance, 2 min ago\nB 52 '+Y(469)+' 286 1 c=#e3dccb\n';
 L+='V 52 '+Y(488)+' 22 22 clock #141210\nX 84 '+Y(487)+' 254 21 L P6 14 #141210 0 0 - | Confirming and converting\nX 84 '+Y(507)+' 254 17 L P4 11 #62594f 0 0 - | Confirming · 1 of 4\nB 52 '+Y(533)+' 286 1 c=#e3dccb\n';
 L+='B 52 '+Y(552)+' 20 20 r=10 l=#a09888/1.5\nX 84 '+Y(551)+' 254 21 L P6 14 #141210 0 0 - | Gift email sent to Jamie\nX 84 '+Y(571)+' 254 17 L P4 11 #62594f 0 0 - | Sent the moment it lands.\n';
 L+='B 28 '+Y(631)+' 334 283 c=#fbf7ee r=26 d=0,10,28,-4,#000000/0.1\nX 48 '+Y(653)+' 294 15 L P5 10 #141210 1.2 0 - | SHARE THE MOMENT\nB 48 '+Y(681)+' 294 156 c=#141210 r=20\nX 68 '+Y(693)+' 100 28 L P7 20 #ffd000 -0.5 0 - | gifty\nX 68 '+Y(722)+' 260 44 L OB 30 #fbf7ee 0 0 - | I JUST GIFTED BITCOIN.\nX 68 '+Y(766)+' 260 40 L P4 12 #fbf7ee 0 18 - | All it took was an email address.\\napp.giftylabs.io\n';
 [[48,94,'Post to X'],[149,92,'Instagram'],[250,92,'More']].forEach(function(b){L+='B '+b[0]+' '+Y(851)+' '+b[1]+' 40 r=20 l=#141210/1.5\nX '+b[0]+' '+Y(861)+' '+b[1]+' 20 C P6 12 #141210 0 0 - | '+b[2]+'\n'});
 L+='B 28 '+Y(934)+' 334 56 c=#141210 r=28 d=0,6,16,-2,#000000/0.1\nX 28 '+Y(950)+' 334 24 C P6 16 #fbf7ee 0 0 - | View your gifts';
 return {acts:{'View your gifts':'goid:S08'},hits:[[48,Y(851),94,40,'toast:Opens a ready-to-post note. No names or amounts.'],[149,Y(851),92,40,'toast:Opens a ready-to-post note. No names or amounts.'],[250,Y(851),92,40,'toast:Opens your share options.']],lines:L}}
FIGDATA.S07=S07L(0);FIGDATA.S07n=S07L(1);
FIGDATA.S07bs={nochrome:1,acts:{'Use my verified address':'goid:S07','Send me updates':'goid:S07'},hits:[[24,972,342,34,'goid:S07n']],lines:`# S07bs h=1034
B 0 563 390 471 c=#fbf7ee rr=28,28,0,0 d=0,-10,30,0,#000000/0.18
B 171 575 48 5 c=#141210 r=3
X 24 603 342 15 L P5 10 #62594f 0.6 0 - | YOUR GIFT FOR JAMIE
X 24 630 342 32 L P6 22 #141210 0 0 - | Want to follow your gift?
X 24 676 342 63 L P4 15 #141210 0 21 - | You probably want to know the status of your gift. Please give us your email. You can opt out later in settings.
B 24 749 342 56 c=#141210 r=28
X 24 767 342 24 C P6 16 #fbf7ee 0 0 - | Use my verified address
X 24 819 342 17 C P4 12 #62594f 0 0 - | Or type an email
B 24 850 342 46 c=#f1ebde r=14
X 40 862 300 22 L P4 15 #62594f 0 0 - | Your email
B 24 910 342 56 r=28 l=#141210/1.5
X 24 928 342 24 C P6 16 #141210 0 0 - | Send me updates
X 24 980 342 20 C P6 14 #141210 0 0 - | Not now`};
/* ---- Your gifts, tablet + desktop: same ledger as mobile, two-column grid, four gifts per screen (Figma 1660:7440 / 1660:7609) ---- */
function ledgerWide(kind,f){var S=kind==='S',x0=(CW-616)/2,IN2='#141210',MU2='#62594f',
 rowsS=[{n:'Jamie · ≈$100',s:'Birthday · opened Sep 10',st:'OPENED',L:2,t:['All','Opened']},{n:'Sam · ≈$250',s:'Claimable from Jun 12, 2036',st:'SEALED',L:0,t:['All','Sealed']},{n:'Mom · ≈$75',s:'Just because · claimed Aug 2',st:'CLAIMED',L:3,self:1,t:['All','Claimed','Self sent']},{n:'Alex · ≈$100',s:'Holidays · not opened in 90 days',st:'EXPIRED',L:-1,t:['All','Expired','Needs action']}],
 rowsR=[{n:'Priya · ≈$250',s:'Wedding · all lessons done',st:'OPENED',L:3,b:'CLAIM',t:['All','Opened','Needs action']},{n:'Dad · ≈$75',s:'Graduation · opened Sep 22',st:'OPENED',L:1,b:'CONTINUE LESSONS',t:['All','Opened','Needs action']},{n:'Maya · ≈$500',s:'Claimable from Jun 12, 2036',st:'SEALED',L:2,t:['All','Sealed']},{n:'Chip · ≈$100',s:'Birthday · claimed Sep 10',st:'CLAIMED',L:3,t:['All','Claimed']}],
 rows=(S?rowsS:rowsR),vis=rows.filter(function(r){return r.t.indexOf(f)>=0}),
 chips=S?['All','Self sent','Opened','Sealed','Claimed','Expired','Needs action']:['All','Opened','Sealed','Claimed','Expired','Needs action'],
 o='<div class="hl" style="left:'+x0+'px;top:96px;font-size:50px;line-height:48px;width:600px;white-space:nowrap">YOUR GIFTS.</div>'
 +tx(x0,152,S?'4 SENT  ·  ≈$525  ·  0.00632 BTC':'4 RECEIVED  ·  ≈$925  ·  0.01114 BTC',{f:5,s:10,ls:1.4,w:400}),
 nrow=Math.max(1,Math.ceil(vis.length/2)),ch=138+nrow*96+(vis.length?0:20),by=180+ch+24;
 o+=box(x0,180,616,ch,{bg:'#f1ebdf',r:24,sh:'0 10px 28px rgba(0,0,0,.14)'});
 o+=box(x0+19,196,578,40,{bg:'#efe9dc',r:20});
 var tw=287;o+=box(x0+22+(S?0:tw),199,tw,34,{bg:IN2,r:17});
 o+=tx(x0+22+tw/2,207,'Sent · 4',{f:S?6:5,s:12,c:S?CR:'#6e6459',w:tw,a:'c',np:1})+tx(x0+22+tw*1.5,207,'Received · 4',{f:S?5:6,s:12,c:S?'#6e6459':CR,w:tw,a:'c',np:1});
 o+=box(x0+22,199,tw,34,{attr:S?'':'data-act="toS8"'})+box(x0+22+tw,199,tw,34,{attr:S?'data-act="toR8"':''});
 var cx=x0+19;chips.forEach(function(c){var on=c===f,w=Math.round(c.length*6.3+24);o+=box(cx,248,w,28,{bg:on?IN2:'#efe9dc',r:14,attr:'data-act="'+(S?'s8f':'r8f')+'" data-id="'+c+'"'})+tx(cx+w/2,255,c,{f:5,s:11,c:on?CR:IN2,w:w,a:'c',np:1});cx+=w+8});
 o+=tx(x0+19,290,'SORT  ·  NEWEST FIRST',{f:5,s:10,ls:1.4,w:200})+'<div style="left:'+(x0+151)+'px;top:290px;width:12px;height:12px;font-size:10px;line-height:12px">⌄</div>';
 if(!vis.length)o+=tx(x0+308,330,'Nothing here yet.',{s:12,c:MU2,w:578,a:'c'});
 vis.forEach(function(r,i){var cw=283,x=x0+19+(i%2)*(cw+12),y=318+Math.floor(i/2)*96,pc=r.st==='OPENED'?[IN2,CR,null]:r.st==='SEALED'?['#efe9dc',MU2,null]:r.st==='CLAIMED'?[CR,'#2f6b47','#2f6b47']:['#e0dbd0',MU2,null],pw=r.st.length*7+22,px2=x+cw-14-pw,go=r.L<0?'':(r.b==='CLAIM'?'goid" data-id="R06':(r.b?'goid" data-id="R04':'goid" data-id="'+(S?'S08b':'R05')));
  o+=box(x,y,cw,84,{bg:'#fff',r:16,sh:'0 8px 10px -2px rgba(20,18,15,.14)',attr:go?'data-act="'+go+'"':''});
  o+=box(x+14,y+16,44,44,{bg:'#f1ebdf',r:13,in:box(9,9,26,26,{in:BTC})});
  o+=tx(x+70,y+12,r.n,{f:6,s:14,w:140})+tx(x+70,y+32,r.s,{s:11,c:MU2,w:cw-84});
  o+=box(px2,y+12,pw,22,{bg:pc[0],r:11,b:pc[2]||undefined})+tx(px2+pw/2,y+17,r.st,{f:6,s:9,c:pc[1],ls:1,w:pw,a:'c',np:1});
  if(r.self)o+=box(px2-30,y+12,22,22,{r:11,b:IN2})+tx(px2-19,y+16,'↗',{f:6,s:10,w:22,a:'c',np:1});
  if(r.L<0)o+=box(x+70,y+56,96,22,{bg:IN2,r:11,attr:'data-act="toast" data-id="Recovering an expired gift opens in the real app."'})+tx(x+118,y+60,'RECOVER',{f:6,s:9,c:CR,ls:1,w:96,a:'c',np:1});
  else if(r.b){var bw=r.b==='CLAIM'?96:140;o+=box(x+70,y+56,bw,22,{bg:r.b==='CLAIM'?IN2:'transparent',r:11,b:r.b==='CLAIM'?undefined:IN2,attr:'data-act="goid" data-id="'+(r.b==='CLAIM'?'R06':'R04')+'"'})+tx(x+70+bw/2,y+60,r.b,{f:6,s:9,c:r.b==='CLAIM'?CR:IN2,ls:1,w:bw,a:'c',np:1});for(var j=0;j<3;j++)o+=box(x+70+bw+14+j*20,y+64,14,6,{bg:j<r.L?'#2f6b47':'#e4dccb',r:3})}
  else{for(var k=0;k<3;k++)o+=box(x+70+k*52,y+64,46,6,{bg:k<r.L?'#2f6b47':'#e4dccb',r:3});o+=tx(x+cw-14,y+59,r.L+' of 3',{s:10,c:MU2,w:44,a:'r'})}});
 o+=box(x0,by,616,56,{bg:IN2,r:28,sh:'0 8px 9px rgba(20,18,15,.22)',attr:'data-act="tosend"'})+tx(x0+308,by+16,'Send another gift',{f:6,s:16,c:CR,w:616,a:'c',np:1});
 return {h:Math.max(844,by+56+60),html:logo()+menu()+o}}
