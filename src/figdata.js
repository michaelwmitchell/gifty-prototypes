function NOTETXT(t){if(t.indexOf('Unlocked.')===0)return 'Unlocked\\n{P4 12 #141210}Choose what to do with it.';var m=/^(Unlocks .*?)(, after.*|when you finish.*)?$/.exec(t);if(t.indexOf('yours')>0)return 'It\u2019s yours\\n{P4 12 #141210}Choose what to do with it.';if(t.indexOf('when you finish')>0)return 'Locked\\n{P4 12 #141210}Unlocks when you finish your 3 lessons';var a=t.split(', after');return a[0]+(a[1]?'\\n{P4 12 #141210}after'+a[1]:'')}
function NOTEICON(y,t){return (t.indexOf('yours')>0||t.indexOf('Unlocked.')===0)?'V 48 '+(y+8)+' 16 16 check #141210\n':'B 51 '+(y+14)+' 10 9 r=2 c=#141210\nB 52.5 '+(y+8)+' 7 8 r=3.5 l=#141210/1.4\n'}
FIGDATA.S02b={title:'SEND A GIFT',acts:{},hits:[[44,848,260,30,'chk:g'],[44,876,260,30,'chk:n']],lines:`# S02b h=1128
hdr STEP 02 / 04
P 28
P 116
P 204 o
P 292 o
X 28 146 330 96 L OB 48 #141210 0 48 - | WHO IS THE\\nLUCKY PERSON?
X 28 258 330 21 L P4 14 #141210 0 0 - | They don't need a Bitcoin app, just an email.
B 28 400 334 248 c=#fbf7ee r=24 d=0,10,28,-4,#000000/0.1
X 52 426 286 15 L P5 10 #62594f 1.2 0 - | RECIPIENT NAME
B 52 446 286 46 c=#f1ebde r=14
X 68 457 260 24 L P4 16 #141210 0 0 - | Jamie
X 52 508 286 15 L P5 10 #62594f 1.2 0 - | RECIPIENT EMAIL
B 52 528 286 46 c=#f1ebde r=14 l=#a3331e/1.5
X 68 539 260 24 L P4 16 #141210 0 0 - | jamie@acme-corp.com
X 52 588 286 34 L P4 11 #a3331e 0 0 - | Gifty can't verify this address. Try another email address for Jamie.
B 28 1000 334 56 c=#efe9dc r=28
X 28 1017 334 24 C P6 16 #141210 0 0 - | Continue
B 28 312 334 72 c=#fbf7ee r=24 d=0,6,16,-2,#000000/0.1
B 44 324 40 48 c=#141210 r=12
V 52 336 24 24 BTC #f7931a
X 96 330 76 15 L P5 10 #62594f 1.2 0 - | YOUR GIFT IS
X 96 348 187 21 L P6 14 #141210 0 0 - | Bitcoin · $100 · 0.00120 BTC
B 28 663.9 334 304 c=#fbf7ee r=24 d=0,10,28,-4,#000000/0.1
X 52 690 286 15 L P5 10 #62594f 1.2 0 - | YOUR NAME
B 52 710 286 46 c=#f1ebde r=14
X 68 721 260 24 L P4 16 #141210 0 0 - | Chip
X 52 772 286 15 L P5 10 #62594f 1.2 0 - | YOUR EMAIL
B 52 792 286 46 c=#f1ebde r=14 l=#2f6b47/1.5
X 68 803 260 24 L P4 16 #141210 0 0 - | chip@gmail.com
X 285 774 53 14 L P5 9 #62594f 1.2 0 - | OPTIONAL
B 52 854 18 18 c=#141210 r=5
X 80 854 146 18 L P4 12 #141210 0 0 - | Email me about my gifts
B 52 882 18 18 r=5 l=#141210/1.5
X 80 882 150 18 L P4 12 #141210 0 0 - | Send me news from Gifty
X 52 912 286 34 L P4 11 #62594f 0 0 - | Used for all your gifts until you change or clear it. Never shown to a recipient.`};
FIGDATA.S02c={title:'SEND A GIFT',acts:{'Yes, this address is right':'next','Edit address':'back'},lines:`# S02c h=844
hdr STEP 02 / 04
P 28
P 116
P 204 o
P 292 o
X 28 146 330 96 L OB 50 #141210 0 48 - | CONFIRM THIS\\nADDRESS.
X 28 258 330 42 L P4 14 #141210 0 0 - | Make sure you're sending this to the right person.
B 28 714 334 56 c=#141210 r=28 d=0,6,16,-2,#000000/0.1
X 28 731 334 24 C P6 16 #fbf7ee 0 0 - | Yes, this address is right
B 28 334 334 260 c=#fbf7ee r=24 d=0,10,28,-4,#000000/0.1
X 52 360 286 15 L P5 10 #62594f 1.2 0 - | SENDING TO
X 52 382 286 32 L P6 21 #141210 0 32 - | jamie.okafor@gmail.com
B 52 430 286 1 c=#e4dccb
X 52 440 120 21 L P4 14 #62594f 0 0 - | For
X 218 440 120 21 R P6 14 #141210 0 0 - | Jamie
X 52 480 140 21 L P4 14 #62594f 0 0 - | Signs in with
X 218 480 120 21 R P6 14 #141210 0 0 - | Google
B 52 470 286 1 c=#e4dccb
B 52 510 286 1 c=#e4dccb
X 52 530 286 34 L P4 11 #141210 0 17 - o=0.6 | If this address is wrong and nobody opens the gift, you can get it back after 90 days.
B 28 646 334 56 r=28 l=#141210/1.5
X 28 663 334 24 C P6 16 #141210 0 0 - | Edit address`};
FIGDATA.S03b={title:'SEND A GIFT',acts:{'Continue to review':'next'},lines:`# S03b h=844
hdr STEP 03 / 04
P 28
P 116
P 204
P 292 o
X 28 146 334 96 L OB 50 #141210 0 48 - | LEARN &\\nUNLOCK.
X 28 258 334 42 L P4 14 #141210 0 21 - | Add lessons to the gift. Jamie completes each one before claiming.
X 28 324 160 15 L P5 10 #141210 1.4 0 - | LESSONS
X 202 324 160 15 R P5 10 #141210 1.4 0 - o=0.6 | 3 OF 6 SELECTED
X 28 588 160 15 L P5 10 #141210 1.4 0 - | CLAIM DATE
X 202 588 160 15 R P5 10 #141210 1.4 0 - o=0.6 | OPTIONAL
B 28 612 334 44 c=#efe9dc r=22
B 30 614 165 40 c=#fbf7ee r=20 d=0,6,16,-2,#000000/0.1
X 30 625 165 20 C P6 13 #141210 0 0 - | Open right away
X 197 625 163 20 C P6 13 #62594f 0 0 - | Set a claim date
B 28 716 334 56 c=#141210 r=28 d=0,6,16,-2,#000000/0.1
X 28 733 334 24 C P6 16 #fbf7ee 0 0 - | Continue to review
X 28 552 334 17 L P4 11 #141210 0 17 - o=0.6 | Your dashboard shows each lesson as Jamie completes it.
B 28 348 334 196 c=#fbf7ee r=24 d=0,10,28,-4,#000000/0.1
B 52 376 20 20 c=#2f6b47 r=9999
X 84 372 168 14 L P5 9 #62594f 1 0 - | LESSON 1
X 84 386 168 18 L P6 12 #141210 0 0 - | What is bitcoin, really?
B 52 424 20 20 c=#2f6b47 r=9999
X 84 420 168 14 L P5 9 #62594f 1 0 - | LESSON 2
X 84 434 168 18 L P6 12 #141210 0 0 - | Why only 21 million exist
B 52 472 20 20 c=#2f6b47 r=9999
X 84 468 168 14 L P5 9 #62594f 1 0 - | LESSON 3
X 84 482 168 18 L P6 12 #141210 0 0 - | Keys, not accounts
B 52 412 286 1 c=#e4dccb
B 52 460 286 1 c=#e4dccb
B 52 508 286 1 c=#e4dccb
B 274 368 64 36 c=#1a1a1a r=6
X 278 388 56 15 R P4 10 #ffffff 0 0 - | 4:10
B 274 416 64 36 c=#1a1a1a r=6
X 278 436 56 15 R P4 10 #ffffff 0 0 - | 3:45
B 274 464 64 36 c=#1a1a1a r=6
X 278 484 56 15 R P4 10 #ffffff 0 0 - | 5:02`};
FIGDATA.S03c={title:'SEND A GIFT',acts:{'Continue to review':'next'},lines:FIGDATA.S03b.lines.split('\n').filter(function(l){return l.indexOf('# ')!==0&&l.indexOf('hdr')!==0&&l.indexOf(' 28 5')<0&&l.indexOf('X 28 588')<0&&l.indexOf('X 202 588')<0&&l.indexOf(' 28 612 ')<0&&l.indexOf(' 30 614 ')<0&&l.indexOf(' 30 625 ')<0&&l.indexOf(' 197 625 ')<0&&l.indexOf(' 28 716 ')<0&&l.indexOf('X 28 733')<0&&!/^[BXV] (52|84|274|278|301) (5[1-9]\d|6[0-3]\d|412\b)/.test(l)||/ 52 412 /.test(l)}).join('\n').replace(/^/,'# S03c h=950\nhdr STEP 03 / 04\n')+`
X 28 580 160 15 L P5 10 #141210 1.4 0 - | CLAIM DATE
X 202 580 160 15 R P5 10 #141210 1.4 0 - o=0.6 | OPTIONAL
B 28 604 334 44 c=#efe9dc r=22
B 197 606 163 40 c=#fbf7ee r=20 d=0,6,16,-2,#000000/0.1
X 30 617 165 20 C P6 13 #62594f 0 0 - | Open right away
X 197 617 163 20 C P6 13 #141210 0 0 - | Set a claim date
X 28 552 334 17 L P4 11 #141210 0 17 - o=0.6 | Your dashboard shows each lesson as Jamie completes it.
B 28 702 334 44 c=#fbf7ee r=17 d=0,6,16,-2,#000000/0.1
X 46 714 202 21 L P5 14 #141210 0 0 - | Claimable from Sep 24, 2027
X 295 715 49 18 L P4 12 #62594f 0 0 u | Change
X 28 658 334 34 L P4 11 #141210 0 17 - o=0.6 | Your gift will be sealed until a maturation date you select. Jamie can watch it while it matures.
X 28 758 334 17 L P4 11 #141210 0 17 - o=0.6 | Jamie has 90 days from funding to open it.
B 28 822 334 56 c=#141210 r=28 d=0,6,16,-2,#000000/0.1
X 28 839 334 24 C P6 16 #fbf7ee 0 0 - | Continue to review`};
FIGDATA.S08b={title:'SENT GIFT',acts:{'Resend email':'toast:Resent. This is a prototype, nothing was sent.','Delete my details':'goid:D01'},lines:`# S08b h=852
hdr
B 28 700 334 56 r=28 l=#141210/1.5
X 28 716 334 24 C P6 16 #141210 0 0 - | Resend email
B 152 120 58 22 c=#efe9dc r=11
X 162 124 38 14 L P6 9 #62594f 1 0 - | SEALED
X 152 146 183 59 L OB 40 #141210 0 0 - | SAM · $250
X 152 200 159 20 L P4 13 #141210 0 0 - | Graduation · sent Sep 29
B 28 248 334 197 c=#fbf7ee r=24 d=0,6,16,-2,#000000/0.1
X 50 273 100 15 L P5 10 #62594f 1.4 0 - | TO
X 240 270 100 21 R P6 14 #141210 0 0 - | Sam
X 50 306 100 15 L P5 10 #62594f 1.4 0 - | DELIVERED
X 190 303 150 21 R P6 14 #141210 0 0 - | By email, Sep 29
X 50 339 100 15 L P5 10 #62594f 1.4 0 - | OPENED
X 240 336 100 21 R P6 14 #141210 0 0 - | Not yet
X 50 372 100 15 L P5 10 #62594f 1.4 0 - | LESSONS
X 240 369 100 21 R P6 14 #141210 0 0 - | 0 of 3 done
X 50 405 140 15 L P5 10 #62594f 1.4 0 - | CLAIMABLE FROM
X 240 402 100 21 R P6 14 #141210 0 0 - | Jun 12, 2036
B 28 112 104 104 c=#f1ebdf r=29
V 54 138 52 52 BTC #f7931a
B 28 461 334 101 c=#fbf7ee r=24
X 48 477 294 17 L P4 11 #625a52 1.2 0 - | YOUR NOTE
X 48 500 294 46 L P4 15 #141210 0 0 - | Congratulations, Sam! So proud of you. Spend it, save it or learn from it.
B 28 578 334 60 c=#fbf7ee r=24
X 48 589.5 215 17 L P4 11 #625a52 1.2 0 - | GIFT LINK
X 48 608.5 215 18 L P4 12 #625a52 0 0 - | View only. Sam signs in to open it.
X 275 597.5 67 21 L P6 14 #141210 0 0 - | Copy link
B 28 768 334 56 r=28 l=#141210/1.5
X 28 784 334 24 C P6 16 #141210 0 0 - | Delete my details`,hits:[[262,578,100,60,'copy']]};
(function(){var rows=[['Funding pending','Deposit resumes on load. Your dashboard shows the same progress.','FUNDING PENDING','#efe9dc','#8a8077',0],['Claiming','Recipient started the claim; balance not settled yet. Nothing for you to do.','CLAIMING','#141210','#fbf7ee',0],['Abandoned','Signed in, never funded. Closes at 30 days if it stays unfunded.','ABANDONED','#e0dbd0','#8a8077',0],['Dust','Below the minter’s 100 sat check fee. Never converts, cannot be recovered.','DUST','#e0dbd0','#8a8077',0],['Under-declared','Gift email is held until you top up. Claiming waits for the top-up.','UNDER-DECLARED','#fbf7ee','#a3331e','#a3331e'],['Residual','Extra funds arrived beyond the declared amount. Recover them.','RESIDUAL','#fbf7ee','#a3331e','#a3331e'],['Recovered','Your gift has been recovered. Your funds are back in your own account.','RECOVERED','#fbf7ee','#2f6b47','#2f6b47'],['Self sent','Shared from your phone. No Gifty emails or reminders to Jamie.','SELF SENT','#fbf7ee','#a3331e','#a3331e'],['Not shared yet','Funded, link not sent yet. Share it from the gift detail.','NOT SHARED','#fbf7ee','#a3331e','#a3331e'],['Delivered','Delivered to Jamie’s address. This shows here only; no email is sent.','DELIVERED','#fbf7ee','#a3331e','#a3331e'],['Bounced','Gifty’s email didn’t reach Jamie. The gift is unchanged. You get one email about it.','BOUNCED','#fbf7ee','#a3331e','#a3331e']];
 var L='# S09b h=1164\nhdr\nX 28 124 334 88 L OB 44 #141210 0 44 - | EVERY STATE\\nA GIFT CAN BE.\nX 28 224 334 20 L P4 13 #141210 0 0 - o=0.6 | Each one needs a card on the dashboard.\n';
 rows.forEach(function(r,i){var y=268+i*80,pw=Math.round(r[2].length*6.4+20);L+='B 28 '+y+' 334 72 c=#fbf7ee r=24 d=0,6,16,-2,#000000/0.1\nX 52 '+(y+14)+' 150 21 L P6 14 #141210 0 0 - | '+r[0]+'\nX 52 '+(y+34)+' 200 45 L P4 11 #8a8077 0 15 - | '+r[1]+'\nB '+(338-pw)+' '+(y+13)+' '+pw+' 22 c='+r[3]+' r=11'+(r[5]?' l='+r[5]+'/1':'')+'\nX '+(348-pw)+' '+(y+17)+' '+(pw-20)+' 14 C P6 9 '+r[4]+' 1 0 - | '+r[2]+'\n'});
 FIGDATA.S09b={title:'GIFT STATES',acts:{},lines:L}})();
FIGDATA.S05B={title:'FUND THIS GIFT',acts:{'Continue':'next'},lines:`# S05B h=844
hdr
X 28 128 334 96 L OB 50 #141210 0 48 - | SEND YOUR\\nGIFT.
B 28 260 334 224 c=#fbf7ee r=24 d=0,10,28,-4,#000000/0.1
B 52 288 28 28 c=#141210 r=14
X 52 293 28 20 C P6 13 #fbf7ee 0 0 - | 1
X 92 290 246 21 L P6 14 #141210 0 0 - | Create an Internet Identity
X 92 312 246 68 L P4 12 #62594f 0 17 - | Your device's passkey (Face ID, fingerprint or PIN) makes one in seconds. It's how you'll access your gift dashboard later.
B 52 388 28 28 c=#141210 r=14
X 52 393 28 20 C P6 13 #fbf7ee 0 0 - | 2
X 92 390 246 21 L P6 14 #141210 0 0 - | Pay from any Bitcoin app
X 92 412 246 51 L P4 12 #62594f 0 17 - | We'll show an address and the exact amount. Send it from a Bitcoin app on this phone or scan from another device.
B 28 716 334 56 c=#141210 r=28 d=0,6,16,-2,#000000/0.1
X 28 733 334 24 C P6 16 #fbf7ee 0 0 - | Continue`};
FIGDATA.S06B={title:'FUND THIS GIFT',acts:{'Pay with a Bitcoin app':'next','COPY ADDRESS':'toast:Address copied. Nothing was sent in this prototype.','COPY AMOUNT':'toast:Amount copied. Nothing was sent in this prototype.'},hits:[[28,556,334,64,'toast:Paying from your balance comes with accounts, after the prototype.']],lines:`# S06B h=844
hdr
X 28 128 334 15 L P5 10 #141210 1.4 0 - | WAITING FOR YOUR BITCOIN
X 28 148 334 46 L P6 38 #141210 0 46 - | 126,620 sat
X 28 200 334 18 L P4 12 #141210 0 0 - | Send exactly this: 0.00126620 BTC. Bitcoin only.
X 28 222 334 17 L P4 11 #141210 0 17 - o=0.6 | Your gift link is ready to share once this lands.
B 28 244 334 116 c=#fbf7ee r=24 d=0,10,28,-4,#000000/0.1
X 52 268 160 15 L P5 10 #62594f 1.2 0 - | GIFT TO JAMIE
X 178 264 160 20 R P6 13 #141210 0 0 - | 120,500 sat
B 52 288 286 1 c=#e4dccb
X 52 302 160 15 L P5 10 #62594f 1.2 0 - | PROCESSING FEE
X 178 298 160 20 R P6 13 #141210 0 0 - | 6,000 sat
B 52 322 286 1 c=#e4dccb
X 52 336 160 15 L P5 10 #62594f 1.2 0 - | DEPOSIT FEES
X 178 332 160 20 R P6 13 #141210 0 0 - | 120 sat
B 28 376 334 104 c=#fbf7ee r=24 d=0,10,28,-4,#000000/0.1
X 52 400 286 15 L P5 10 #62594f 1.2 0 - | DEPOSIT ADDRESS
X 52 422 286 44 L MM 13 #141210 0 22 - | bc1q 8f2k 9x0v 4mzp 7wq3\\nh5rt e2ly n6cu d8sa jk4t
B 28 500 135 44 c=#fbf7ee r=22 d=0,6,16,-2,#000000/0.1
X 28 515 135 15 C P6 10 #141210 1.2 0 - | COPY ADDRESS
B 173 500 135 44 c=#fbf7ee r=22 d=0,6,16,-2,#000000/0.1
X 173 515 135 15 C P6 10 #141210 1.2 0 - | COPY AMOUNT
B 318 500 44 44 c=#fbf7ee r=22 d=0,6,16,-2,#000000/0.1
V 330 512 20 20 qr-code #141210
B 28 556 334 64 c=#efe9dc r=24
X 52 574 254 20 L P6 13 #141210 0 0 - | Pay from your balance
X 52 592 254 17 L P4 11 #62594f 0 0 - | 126,520 sat + 10 sat fee. Settles in seconds.
V 318 578 20 20 arrow-right #141210
B 28 640 334 72 c=#efe9dc r=24
V 52 658 20 20 warning-circle #141210
X 84 652 254 34 L P4 11 #62594f 0 17 - | Bitcoin only, exact amount. A send below the minimum shown here never converts.
B 28 716 334 56 c=#141210 r=28 d=0,6,16,-2,#000000/0.1
X 28 733 334 23 C P6 15 #fbf7ee 0 0 - | Pay with a Bitcoin app`};
FIGDATA.S06c={acts:{'Text':'goid:S07','WhatsApp':'goid:S07','Email':'goid:S07','More':'toast:Opens your phone share sheet.','Copy link':'toast:Link copied. Nothing was sent in this prototype.'},lines:`# S06c h=980
X 28 96 334 48 L OB 50 #141210 0 48 - | IT’S FUNDED.
X 28 156 334 42 L P4 14 #141210 0 21 - | Now it’s yours to deliver. Choose how to send it to Jamie.
B 28 232 334 72 c=#fbf7ee r=24 d=0,6,16,-2,#000000/0.1
B 44 244 40 48 c=#141210 r=12
V 52 256 24 24 BTC #f7931a
X 96 250 76 15 L P5 10 #62594f 1.2 0 - | YOUR GIFT IS
X 96 268 187 21 L P6 14 #141210 0 0 - | Bitcoin · $100 · 0.00120 BTC
B 28 336 334 56 c=#141210 r=28 d=0,6,16,-2,#000000/0.1
X 28 353 334 24 C P6 16 #fbf7ee 0 0 - | Text
B 28 404 334 56 r=28 l=#141210/1.5
X 28 421 334 24 C P6 16 #141210 0 0 - | WhatsApp
B 28 472 334 56 r=28 l=#141210/1.5
X 28 489 334 24 C P6 16 #141210 0 0 - | Email
B 28 540 334 56 r=28 l=#141210/1.5
X 28 557 334 24 C P6 16 #141210 0 0 - | More
B 28 608 334 56 r=28 l=#141210/1.5
X 28 625 334 24 C P6 16 #141210 0 0 - | Copy link
B 28 688 334 281 c=#fbf7ee r=24 d=0,10,28,-4,#000000/0.1
X 48 706 294 15 L P5 10 #141210 0 0 - | HOW THIS WORKS
X 48 731 294 80 L P4 13 #141210 0 0 - | 1. Tap Text, WhatsApp or Email. That app opens with the gift image and link already in a new message. More opens your phone’s own share sheet.
X 48 821 294 20 L P4 13 #141210 0 0 - | 2. You choose who it goes to, and you send it.
X 48 851 294 100 L P6 13 #141210 0 0 - | 3. Gifty hasn’t emailed Jamie and won’t send reminders, unless you switch to Gifty before it’s opened. We’ll email you when it’s funded and opened. Following up with Jamie is up to you.`};
FIGDATA.S06d={acts:{'Send via email':'goid:S07','Send via text':'goid:S07','Send via WhatsApp':'goid:S07'},lines:`# S06d h=978
B 0 0 390 978 c=#efece6
X 28 76 334 48 L OB 50 #141210 0 48 - | IT’S FUNDED.
X 28 130 334 34 L P4 11 #62594f 0 0 - | Here’s what Jamie will see. The gift image and link are copied into your message.
B 20 204 350 714 c=#ffd000 r=24 d=0,6,16,-2,#000000/0.1
B 20 204 350 150 img
X 44 378 302 27 L P7 18 #141210 0 0 - | gifty
X 44 410 302 68 L OB 34 #141210 0 34 - | HAPPY BIRTHDAY, JAMIE.
B 44 498 302 72 c=#fbf7ee r=20
B 60 510 40 48 c=#141210 r=12
V 68 522 24 24 BTC #f7931a
X 112 516 180 15 L P5 10 #62594f 1.2 0 - | CHIP SENT YOU
X 112 534 180 21 L P6 14 #141210 0 0 - | $100 in Bitcoin
B 44 586 302 96 c=#fbf7ee r=20
X 68 606 254 15 L P5 10 #62594f 1.2 0 - | A NOTE FROM CHIP
X 68 628 254 38 L P4 13 #141210 0 19 - | Happy birthday, Jamie! Hope this one kicks off something big.
B 44 702 302 54 c=#141210 r=27 d=0,6,16,-2,#000000/0.1
X 44 718 302 24 C P6 16 #fbf7ee 0 0 - | Send via email
B 44 770 302 54 r=27 l=#141210/1.5
X 44 786 302 24 C P6 16 #141210 0 0 - | Send via text
B 44 838 302 54 r=27 l=#141210/1.5
X 44 854 302 24 C P6 16 #141210 0 0 - | Send via WhatsApp`};
FIGDATA.S08B={hits:[[44,196,148,40,'toS8'],[44,318,302,84,'goid:S08b'],[44,408,302,84,'goid:S08b']],acts:{'Send another gift':'tosend'},lines:`# S08B h=844
X 28 96 252 48 L OB 50 #141210 0 48 - | YOUR GIFTS.
X 28 152 250 15 L P5 10 #141210 1.4 0 - | 2 SELF SENT · $175
B 28 180 334 328 c=#f1ebdf r=24 d=0,10,28,0,#000000/0.1
B 44 196 302 40 c=#efe9dc r=20
B 47 199 148 34 c=#141210 r=17
X 47 207 148 18 C P6 12 #fbf7ee 0 0 - | Sent · 4
X 195 207 148 18 C P5 12 #62594f 0 0 - | Received · 4
B 44 248 38 28 c=#efe9dc r=14
X 56 253.5 20 17 L P5 11 #141210 0 0 - | All
B 163 248 69 28 c=#efe9dc r=14
X 175 253.5 50 17 L P5 11 #141210 0 0 - | Opened
B 238 248 63 28 c=#efe9dc r=14
X 250 253.5 45 17 L P5 11 #141210 0 0 - | Sealed
B 88 248 71 28 c=#141210 r=14
X 100 253.5 50 17 L P5 11 #fbf7ee 0 0 - | Self sent
X 44 290 200 15 L P5 10 #141210 1.4 0 - | SORT · NEWEST FIRST
B 44 318 302 84 c=#ffffff r=16 d=0,1,2,0,#14120f/0.1
B 58 332 52 52 c=#f1ebdf r=15
V 71 345 26 26 BTC #f7931a
X 130 330 120 21 L P6 14 #141210 0 0 - | Jamie · $100
X 130 350 150 17 L P4 11 #62594f 0 0 - | Birthday · opened Sep 10
B 271 330 61 22 c=#141210 r=11
V 241 330 22 22 arrne #141210
X 281 334 41 14 L P6 9 #fbf7ee 1 0 - | OPENED
B 130 382 46 6 c=#2f6b47 r=3
B 182 382 46 6 c=#2f6b47 r=3
B 234 382 46 6 c=#e4dccb r=3
X 285 377 47 15 R P4 10 #62594f 0 0 - | 2 of 3
B 44 408 302 84 c=#ffffff r=16 d=0,1,2,0,#14120f/0.1
B 58 422 52 52 c=#f1ebdf r=15
V 71 435 26 26 BTC #f7931a
X 130 420 120 21 L P6 14 #141210 0 0 - | Mom · $75
X 130 440 170 17 L P4 11 #62594f 0 0 - | Just because · claimed Aug 2
B 264 420 68 22 c=#fbf7ee r=11 l=#2f6b47/1
V 234 420 22 22 arrne #141210
X 275 424 46 14 L P6 9 #2f6b47 1 0 - | CLAIMED
B 130 472 46 6 c=#2f6b47 r=3
B 182 472 46 6 c=#2f6b47 r=3
B 234 472 46 6 c=#2f6b47 r=3
X 285 467 47 15 R P4 10 #62594f 0 0 - | 3 of 3
B 28 716 334 56 c=#141210 r=28 d=0,8,18,-4,#14120f/0.2
X 28 732 334 24 C P6 16 #fbf7ee 0 0 - | Send another gift`};
FIGDATA.R01={nochrome:1,acts:{'View gift':'next'},lines:`# R01 h=745
B 0 0 390 176 c=#ffffff
X 20 62 80 20 L P4 13 #62594f 0 0 - | ‹  Inbox
X 344 62 26 20 L P4 13 #62594f 0 0 - | · · ·
X 20 100 350 26 L P6 17 #141210 0 0 - | Michael Mitchell sent you a birthday gift
B 20 132 32 32 c=#ffd000 r=16
X 20 138 32 20 C P7 13 #141210 0 0 - | G
X 62 132 240 20 L P6 13 #141210 0 0 - | Michael Mitchell via Gifty
X 62 148 268 15 L P4 10 #62594f 0 0 - | gifts@gifts.giftylabs.io · to jamie.okafor@gmail.com
X 290 134 80 17 R P4 11 #62594f 0 0 - | 9:41 AM
B 0 175 390 1 c=#e4dccb
B 20 204 350 424 c=#ffd000 r=24 d=0,6,16,-2,#000000/0.1
X 44 228 302 27 L P7 18 #141210 0 0 - | gifty
X 44 260 302 68 L OB 34 #141210 0 34 - | MICHAEL MITCHELL SENT YOU A GIFT.
X 44 346 302 15 L P5 10 #62594f 1.2 0 - | A NOTE FROM MICHAEL MITCHELL
X 44 368 302 38 L P4 13 #141210 0 19 - | Happy birthday, Jamie! Hope this one kicks off something big.
X 44 412 302 19 L P4 12 #141210 0 19 - o=0.7 | Three short lessons to watch before you open it.
B 44 472 302 54 c=#141210 r=27 d=0,6,16,-2,#000000/0.1
X 44 488 302 24 C P6 16 #fbf7ee 0 0 - | View gift
X 44 542 302 34 L P4 11 #141210 0 17 - o=0.7 | See your gift right away. You only sign in when you open it.
X 44 584 302 34 L P4 11 #141210 0 17 - o=0.7 | Not sure this is from Michael Mitchell? Check with them before you open it.
X 20 668 350 51 C P4 11 #62594f 0 0 - | You received this email because Michael Mitchell used Gifty to send a gift to this address. Looking at your gift doesn't open it or create an account.  ·  Stop reminders and future gift emails`};
FIGDATA.R02b={nochrome:1,acts:{'Continue to Gifty':'next'},lines:`# R02b h=844
B 0 0 390 844 c=#f5f5f7
X 28 28 334 28 C P5 9 #62594f 1.2 0 - | REFERENCE ONLY · THIS SCREEN BELONGS TO INTERNET IDENTITY
X 28 60 334 20 C P5 13 #62594f 0 0 - | id.ai
B 151 196 88 88 c=#ffd000 r=22
X 151 224 88 36 C P7 24 #141210 0 0 - | gifty
X 28 308 334 24 C P6 16 #141210 0 0 - | apps.giftylabs.io
X 28 338 334 21 C P4 14 #62594f 0 0 - | Gifty: open the Bitcoin gift Chip sent you.
B 28 640 334 56 c=#141210 r=14
X 28 656 334 24 C P6 16 #ffffff 0 0 - | Continue to Gifty
X 28 716 334 21 C P5 14 #141210 0 0 u | Choose another way`};
FIGDATA.R04={title:'LEARN & UNLOCK',hits:[[167,222,56,56,'next']],acts:{'Mark as completed':''},lines:`# R04 h=844
hdr 1 OF 3
B 28 118 106 4 c=#141210 r=2
B 142 118 106 4 c=#141210 r=2 o=0.3
B 256 118 106 4 c=#141210 r=2 o=0.3
B 28 148 334 200 c=#141210 r=24 d=0,10,28,-4,#000000/0.1
B 167 222 56 56 c=#fbf7ee r=28
V 184 239 22 22 play #141210
B 52 312 286 3 c=#5c544d r=2
B 52 312 6 3 c=#fbf7ee r=2
X 52 292 120 15 L P4 10 #fbf7ee 0 0 - o=0.7 | 0:00 / 4:10
X 28 364 334 15 L P5 10 #141210 1.4 0 - o=0.6 | LESSON 1 · 4:10 · PICKED BY CHIP
X 28 384 334 68 L OB 34 #141210 0 34 - | WHAT IS BITCOIN,\\nREALLY?
X 28 464 334 57 L P4 13 #141210 0 19 - o=0.8 | A short, plain explanation of what you are actually holding: a scarce digital bearer asset with no company behind it. Four minutes, no jargon.
B 28 716 334 56 c=#141210 r=28 o=0.3
X 28 733 334 24 C P6 16 #fbf7ee 0 0 - o=0.5 | Mark as completed
X 28 784 334 34 C P4 11 #62594f 0 0 - | Watch it through once to mark it complete. No skipping ahead the first time.`};
FIGDATA.R04b={title:'LEARN & UNLOCK',hits:[],acts:{'Mark as completed':'next'},lines:FIGDATA.R04.lines.replace('# R04','# R04b').replace('B 52 312 6 3 c=#fbf7ee r=2','B 52 312 286 3 c=#fbf7ee r=2').replace('0:00 / 4:10','4:10 / 4:10').replace('B 28 716 334 56 c=#141210 r=28 o=0.3','B 28 716 334 56 c=#141210 r=28 d=0,6,16,-2,#000000/0.1').replace('P6 16 #fbf7ee 0 0 - o=0.5 | Mark','P6 16 #fbf7ee 0 0 - | Mark').replace('X 28 784 334 34 C P4 11 #62594f 0 0 - | Watch it through once to mark it complete. No skipping ahead the first time.','X 28 784 334 17 C P4 11 #62594f 0 0 - | Nice. You can skip around and rewatch any time now.')};
(function(){
 function build(v){var up=v==='c'?-146:0,L='# R05'+v+' h='+(v==='c'?3060:3206)+'\nB 0 0 390 540 c=#5b4a3a\nB 0 0 390 540 g=#14120f/0@0,#14120f/0.55@0.4,#14120f/0.95@1\n';
 if(v!=='a')L+='B 28 224 176 26 c=#ffd000 r=12\nX 40 230 152 15 L P6 10 #141210 1.2 0 - | UNSEALED  ·  SEP 24, 2027\n';
 var sub=v==='a'?'Lessons done. It\'s yours to claim.':v==='b'?'Lessons done. Matured and unsealed.':'Matured and unsealed. It’s yours to claim.';
 L+='X 28 262 300 15 L P5 10 #fbf7ee 1.4 0 - | FOR YOUR BIRTHDAY  ·  FROM CHIP\nX 28 284 334 150 L OB 56 #fbf7ee 0 0 - | HAPPY\\nBIRTHDAY,\\nJAMIE!\nX 28 448 334 23 L P4 15 #fbf7ee 0 0 - | '+sub+'\nB 28 482 190 36 r=18 l=#fbf7ee/1.2\nX 66 491 140 18 L P5 12 #fbf7ee 0 0 - | ▶  Gifty welcome video\n'
 +'B 28 564 334 176 c=#fbf7ee r=26 d=0,12,30,-4,#000000/0.2\nB 46 582 104 140 c=#141210 r=16\nX 56 592 60 14 L P5 9 #fbf7ee 0.6 0 - | No. 01\nV 70 616 56 56 BTC #f7931a\nX 56 694 60 17 L P6 11 #fbf7ee 0 0 - | Bitcoin\nB 227 582 117 24 c=#ffd000 r=12\nX 237 587 97 14 L P6 9 #141210 1.2 0 - | HAPPY BIRTHDAY!\nX 168 614 64 15 L P5 10 #62594f 1.2 0 - | FROM CHIP\nX 168 628 100 68 L OB 46 #141210 0 0 - | $100\nX 293 656 40 17 L P6 11 #141210 0 0 - | USD\nX 168 686 120 18 L P4 12 #62594f 0 0 - | 0.00120 BTC\nX 168 704 180 17 L P4 11 #62594f 0 0 - | 120,500 sat at today\'s rate\n'
 +'B 28 764 334 56 c=#141210 r=28 d=0,6,16,-2,#000000/0.1\nX 28 780 334 24 C P6 16 #fbf7ee 0 0 - | Claim your $100\n'
 +'B 28 848 334 150 c=#fbf7ee r=24 d=0,10,28,-4,#000000/0.1\nX 52 874 286 15 L P5 10 #62594f 1.2 0 - | A NOTE FROM CHIP\nX 52 898 286 48 L P4 16 #141210 0 24 - | Happy birthday, Jamie! Hope this one kicks off something big.\nX 52 958 60 20 L P6 13 #141210 0 0 - | Chip\n'
 +'X 28 1048 200 15 L P5 10 #141210 1.4 0 - | YOUR GIFT, AT A GLANCE\nX 28 1070 334 74 L OB 40 #141210 0 0 - | THE NUMBERS\\nWORTH WATCHING.\nX 28 1156 334 40 L P4 14 #141210 0 0 - | What your gift is worth right now. The value moves with the price of Bitcoin.\n'
 +'B 28 1220 334 300 c=#fbf7ee r=26 d=0,12,30,-4,#000000/0.2\nX 50 1242 150 15 L P5 10 #62594f 1.4 0 - | YOUR GIFT VALUE\nX 50 1260 200 65 L OB 44 #141210 0 0 - | $100.00\nX 50 1318 90 17 L P6 11 #2f6b47 0 0 - | ▲ 2.4% today\nX 148 1318 200 17 L P4 11 #62594f 0 0 - | 0.00120 BTC  ·  120,500 sat\nV 50 1362.9 290 93.1 Chart_·_area #000\nV 50 1362.9 290 83.5 Chart_·_line #000\nB 335 1357.9 10 10 c=#141210 r=9999 l=#fbf7ee/2\n';
 [['24H',50],['7D',98],['1M',146],['1Y',194],['5Y',242],['MAX',290]].forEach(function(t){var on=t[0]==='1Y';if(on)L+='B 194 1470 44 28 c=#141210 r=14\n';L+='X '+t[1]+' 1477 44 15 C P6 10 '+(on?'#fbf7ee':'#6e6459')+' 0 0 - | '+t[0]+'\n'});
 var y0=1750;
 if(v!=='c'){L+='B 28 1536 334 150 c=#fbf7ee r=26 d=0,6,16,-2,#000000/0.1\nX 50 1558 80 15 L P5 10 #62594f 1.4 0 - | UNLOCKED\nX 50 1578 280 27 L P6 18 #141210 0 0 - | '+(v==='a'?'All 3 lessons done':'Matured and unsealed')+'\nB 50 1622 94 6 c=#141210 r=3\nB 150 1622 94 6 c=#141210 r=3\nB 250 1622 94 6 c=#141210 r=3\nX 50 1642 290 18 L P4 12 #62594f 0 0 - | '+(v==='a'?'3 of 3 done. It\'s yours to claim.':'Matured Sep 24, 2027. 3 of 3 lessons done.')+'\n';
  L+='X 28 1750 150 15 L P5 10 #141210 1.4 0 - | LEARN & UNLOCK\nX 28 1772 334 74 L OB 40 #141210 0 0 - | '+(v==='a'?'YOU FINISHED\\nALL THREE!':'LESSONS DONE.\\nGIFT UNSEALED.')+'\nX 28 1858 334 60 L P4 14 #141210 0 0 - | '+(v==='a'?'Rewatch any of them whenever you like.':'Your gift reached its maturation date and is now unsealed. Tap Claim whenever you’re ready.')+'\n'}
 else{y0=1756;L+='X 28 1584 120 15 L P5 10 #141210 1.4 0 - | CRYPTO 101\nX 28 1606 334 74 L OB 40 #141210 0 0 - | BUILD YOUR\\nKNOWLEDGE.\nX 28 1692 334 40 L P4 14 #141210 0 0 - | From how Bitcoin works to what you can do with yours. Short lessons, watch any, anytime.\n'}
 var cy=v==='c'?1756:1902,les=[['What is bitcoin, really?','A plain-English look at what you now own.','4:10'],['Why only 21 million exist','Why a fixed supply matters, in a few minutes.','3:45'],['Keys, not accounts','How holding bitcoin works, and how to keep it safe.','5:02']];
 L+='S '+cy+' 290\n';les.forEach(function(q,i){var x=28+i*262;L+='B '+x+' '+cy+' 250 290 c=#fbf7ee r=22 d=0,6,16,-2,#000000/0.1\nB '+(x+10)+' '+(cy+10)+' 230 140 c=#141210 r=16\nB '+(x+103)+' '+(cy+58)+' 44 44 c=#ffd000 r=22\nX '+(x+20)+' '+(cy+20)+' 70 14 L P6 9 #fbf7ee 1.2 0 - | LESSON 0'+(i+1)+'\nX '+(x+176)+' '+(cy+128)+' 50 15 R P6 10 #fbf7ee 0 0 - | '+q[2]+'\nX '+(x+16)+' '+(cy+166)+' 218 19 L P6 15 #141210 0 0 - | '+q[0]+'\nX '+(x+16)+' '+(cy+210)+' 218 34 L P4 12 #6e6459 0 0 - | '+q[1]+'\nX '+(x+16)+' '+(cy+258)+' 120 14 L P5 9 '+(v==='c'?'#6e6459':'#2f6b47')+' 1.2 0 - | '+(v==='c'?'RECOMMENDED':'DONE')+'\n'});L+='E\n';
 var ay=v==='c'?2072:2218;
 L+='B 28 '+ay+' 334 56 r=28 l=#141210/1.5\nX 28 '+(ay+16)+' 334 24 C P6 16 #141210 0 0 - | View all lessons\n';
 var b=ay+128;
 L+='X 28 '+b+' 200 15 L P5 10 #141210 1.4 0 - | WHEN YOU\'RE READY\nX 28 '+(b+22)+' 334 74 L OB 40 #141210 0 0 - | WHAT YOU CAN\\nDO WITH IT.\nB 28 '+(b+108)+' 334 56 c=#fbf7ee r=14 o=0.75\nB 40 '+(b+120)+' 32 32 r=9999 l=#141210/1.2\n'+NOTEICON(b+120,(v==='c'?'It\'s yours. Choose what to do with it.':'Unlocked. Choose what to do with it.'))+'X 82 '+(b+114)+' 250 44 L P6 13 #141210 0 18 - | '+NOTETXT((v==='c'?'It\'s yours. Choose what to do with it.':'Unlocked. Choose what to do with it.'))+'\n';
 var cards=[['Re-gift','Pass it on to someone you care about.',0,0,0],['Transfer to exchange','Move it to an exchange you use.',1,0,0],['Claim','Move it into your balance.',0,1,0],['Spend','Use it at partner stores.',1,1,1],['Stake','For assets that support it.',0,2,1],['Plan','Map out what this gift could mean for you.',1,2,1]];
 cards.forEach(function(c){var x=28+c[2]*171,y=b+180+c[3]*166;L+='B '+x+' '+y+' 163 154 c=#fbf7ee r=22 d=0,6,16,-2,#000000/0.1'+(c[4]?' o=0.6':'')+'\nB '+(x+16)+' '+(y+16)+' 40 40 c=#ffd000 r=12\nX '+(x+16)+' '+(y+70)+' 131 '+(c[0].length>14?36:18)+' L P6 14 #141210 0 0 - | '+c[0]+'\nX '+(x+16)+' '+(y+(c[0].length>14?112:94))+' 131 30 L P4 11 #6e6459 0 0 - | '+c[1]+'\n'+(c[4]?'B '+(x+106)+' '+(y+18)+' 43 20 c=#efe9dc r=10\nX '+(x+114)+' '+(y+22)+' 30 12 L P6 8 #6e6459 1 0 - | SOON\n':'')});
 var f=b+180+3*166+10;
 L+='X 28 '+f+' 334 34 C P7 12 #141210 0 0 - | New to this? The Gifty welcome video covers it in two minutes.\nX 28 '+(f+48)+' 334 17 C P4 11 #6e6459 0 0 - | Chip via Gifty  ·  app.giftylabs.io\nX 28 '+(f+93)+' 334 21 C P6 14 #141210 0 0 - | Delete my details\n';
 FIGDATA['R05'+v]={nochrome:1,acts:{'Claim your $100':'next','View all lessons':'goid:R06c','Delete my details':'goid:D02'},hits:[[28,b+180+166,163,154,'next'],[28,b+180,163,154,'tosend'],[199,b+180+166,163,154,'toast:Spending at partner stores is coming soon.'],[28,b+180+332,163,154,'toast:Staking is coming soon.'],[199,b+180+332,163,154,'toast:Planning is coming soon.'],[199,b+180,163,154,'toast:Transfers to an exchange are coming soon.'],[28,cy,820,290,'goid:R04'],[28,482,190,36,'toast:The welcome video plays in the real app.'],[28,f+93,334,21,'goid:D02']],lines:L}}
 build('a');build('b');build('c');
 FIGDATA.R05=FIGDATA.R05a;})();
FIGDATA.R06={nochrome:1,acts:{'Go to your balance':'toW','Re-gift':'toast:Re-gifting opens the Send flow in the real app.','Delete my details':'goid:D02'},hits:[[28,880,334,21,'goid:D02']],lines:`# R06 h=929
B 0 0 390 540 c=#5b4a3a
B 0 0 390 540 g=#14120f/0@0,#14120f/0.55@0.4,#14120f/0.95@1
X 28 262 300 15 L P5 10 #fbf7ee 1.4 0 - | FOR YOUR BIRTHDAY  ·  FROM CHIP
X 28 284 334 150 L OB 56 #fbf7ee 0 0 - | HAPPY\\nBIRTHDAY,\\nJAMIE!
X 28 448 334 23 L P4 15 #fbf7ee 0 0 - | 0.00120 BTC is now in your balance.
B 28 224 96 26 c=#ffd000 r=12
X 40 230 76 15 C P6 10 #141210 1.2 0 - | CLAIMED
B 28 560 334 148 c=#fbf7ee r=26 d=0,10,28,-4,#000000/0.1
X 52 586 286 15 L P5 10 #62594f 1.2 0 - | BALANCE TO DATE
X 52 608 286 52 L P6 40 #141210 0 52 - | $112.00
X 52 666 286 18 L P4 12 #62594f 0 0 - | 0.00120 BTC  ·  up $12 since Chip sent it
B 28 728 334 56 c=#141210 r=28 d=0,6,16,-2,#000000/0.1
X 28 745 334 24 C P6 16 #fbf7ee 0 0 - | Go to your balance
B 28 796 334 56 r=28 l=#141210/1.5
X 28 813 334 24 C P6 16 #141210 0 0 - | Re-gift
X 28 880 334 21 C P6 14 #141210 0 0 - | Delete my details`};
FIGDATA.R06d={title:' ',acts:{'Open Internet Identity':'toast:Internet Identity opens in a new tab in the real app.','I’ve done it':'next','Later':'next','Watch the tutorial first':'toast:The tutorial video plays here in the real app.'},lines:`# R06d h=920
hdr
X 28 126 334 96 L OB 50 #141210 0 48 - | PROTECT YOUR GIFT.
X 28 236 334 69 L P4 15 #141210 0 0 - | Add a second way in. If you lose your phone or your Google account, this is how you get back to your bitcoin. Gifty can’t do it for you.
B 28 310 334 172 c=#fbf7ee r=26 d=0,6,16,-2,#000000/0.1
X 50 334 150 15 L P5 10 #62594f 1.4 0 - | WHY IT MATTERS
X 50 363 290 63 L P4 14 #141210 0 0 - | On Internet Identity, sign in the same way you did here, then add a recovery email or a 24-word recovery phrase.
X 50 440 290 18 L P4 12 #62594f 0 0 - | Gifty never shows or sees your recovery phrase.
B 28 647 334 56 c=#141210 r=28 d=0,6,16,-2,#000000/0.1
X 28 664 334 24 C P6 16 #fbf7ee 0 0 - | Open Internet Identity
B 28 715 334 56 r=28 l=#141210/1.5
X 28 732 334 24 C P6 16 #141210 0 0 - | I’ve done it
B 28 783 334 56 r=28 l=#141210/1.5
X 28 800 334 24 C P6 16 #141210 0 0 - | Later
X 28 852 334 18 C P4 12 #141210 0 0 - | We’ll remind you on each visit until you tell us it’s done.`};
FIGDATA.W01={hits:[[268,202,76,32,'goid:R06d'],[44,317,302,72,'goid:R07']],acts:{},lines:`# W01 h=844
X 28 96 323 48 L OB 50 #141210 0 48 - | YOUR BALANCE.
X 28 152 300 15 L P5 10 #141210 1.4 0 - | TOTAL $1,033.50 · UPDATED JUST NOW
B 28 184 334 68 c=#141210 r=20
X 46 198 160 21 L P6 14 #fbf7ee 0 0 - | Protect your gift
X 46 220 200 18 L P4 12 #fbf7ee 0 0 - | Add a backup way to sign in.
B 268 202 76 32 c=#ffd000 r=16
X 268 208 76 20 C P6 13 #141210 0 0 - | Set up
B 28 276 334 293 c=#e0d9c7 r=24 d=0,10,28,0,#000000/0.1
X 44 292 80 15 L P5 10 #62594f 1.2 0 - | ASSETS
B 44 317 302 72 c=#ffffff r=16 d=0,1,2,0,#14120f/0.1
B 58 331 44 44 c=#f1ebdf r=12
V 68 341 24 24 BTC #f7931a
X 114 333 100 21 L P6 14 #141210 0 0 - | Bitcoin
X 114 356 100 17 L P4 11 #62594f 0 0 - | 0.01245 BTC
X 214 342.5 100 21 R P6 14 #141210 0 0 - | $1,033.50
X 326 338 10 30 L P4 20 #62594f 0 0 - | ›
B 44 399 302 72 c=#ffffff r=16 d=0,1,2,0,#14120f/0.1 o=0.7
B 58 413 44 44 c=#f1ebdf r=12
X 114 415 100 21 L P6 14 #141210 0 0 - | Ethereum
X 114 438 130 17 L P4 11 #62594f 0 0 - | Not available yet
B 279 422 51 26 c=#1a1a1a/0.1 r=100
X 289 426 40 18 L P4 12 #62594f 0 0 - | Soon
B 44 481 302 72 c=#ffffff r=16 d=0,1,2,0,#14120f/0.1 o=0.7
B 58 495 44 44 c=#f1ebdf r=12
X 114 497 100 21 L P6 14 #141210 0 0 - | Solana
X 114 520 130 17 L P4 11 #62594f 0 0 - | Not available yet
B 279 504 51 26 c=#1a1a1a/0.1 r=100
X 289 508 40 18 L P4 12 #62594f 0 0 - | Soon
X 28 585 334 34 C P4 11 #141210 0 0 - | Shows Bitcoin from gifts you’ve claimed. More assets later, Bitcoin only for now.`};
FIGDATA.R07={title:' ',hits:[[268,202,76,32,'goid:R06d'],[28,744,159,120,'goid:R07c'],[203,744,159,120,'goid:R07b']],acts:{},lines:`# R07 h=968
hdr
X 28 96 250 48 L OB 50 #141210 0 48 - | BITCOIN.
X 28 152 280 15 L P5 10 #141210 1.4 0 - | YOUR BALANCE · UPDATED JUST NOW
B 28 184 334 68 c=#141210 r=20
X 46 198 160 21 L P6 14 #fbf7ee 0 0 - | Protect your gift
X 46 220 200 18 L P4 12 #fbf7ee 0 0 - | Add a backup way to sign in.
B 268 202 76 32 c=#ffd000 r=16
X 268 208 76 20 C P6 13 #141210 0 0 - | Set up
B 28 268 334 196 c=#fbf7ee r=24 d=0,1,2,0,#14120f/0.1
V 52 292 44 44 BTC #f7931a
X 108 296 100 21 L P6 14 #141210 0 0 - | Bitcoin
X 108 318 120 15 L P5 10 #62594f 1.2 0 - | YOUR BALANCE
X 298 304 40 18 R P5 12 #62594f 0 0 - | BTC
X 52 356 230 44 L OB 40 #141210 0 44 - | 0.01245 BTC
X 52 408 160 24 L P5 16 #62594f 0 0 - | $1,033.50 USD
B 254 406 84 26 c=#141210 r=13
X 254 411 84 17 C P6 11 #fbf7ee 0 0 - | + 1.8% · 7D
B 28 480 334 36 c=#efe9dc r=18
X 28 490 83.5 18 C P5 12 #62594f 0 0 - | Day
B 114.5 483 77.5 30 c=#fbf7ee r=15 d=0,2,6,0,#000000/0.1
X 111.5 490 83.5 18 C P6 12 #141210 0 0 - | Week
X 195 490 83.5 18 C P5 12 #62594f 0 0 - | Month
X 278.5 490 83.5 18 C P5 12 #62594f 0 0 - | Year
B 28 528 334 196 c=#fbf7ee r=24 d=0,1,2,0,#14120f/0.1
B 52 552 8 8 c=#6b665e r=4
X 66 548 100 17 L P5 11 #62594f 0 0 - | Low  $1,001
B 220 552 8 8 c=#1c7d4d r=4
X 234 548 100 17 L P5 11 #62594f 0 0 - | High  $1,058
V 52 584 300 90.9 Chart_·_area #000
V 52 584 300 62.9 Chart_·_lineD #000
X 52 692 120 18 L P6 12 #141210 0 0 - | 1 BTC = $83,012
X 160 695 178 14 R P5 9 #62594f 0 0 - | Sat · Sun · Mon · Tue · Wed · Thu · Fri
B 28 744 159 120 c=#fbf7ee r=24 d=0,1,2,0,#14120f/0.1
B 83.5 764 48 48 c=#141210 r=24
V 95.5 776 24 24 arrdn #ffffff
X 28 824 159 24 C P6 16 #141210 0 0 - | Deposit
B 203 744 159 120 c=#fbf7ee r=24 d=0,1,2,0,#14120f/0.1
B 258.5 764 48 48 c=#ffd000 r=24
V 270.5 776 24 24 arrup #141210
X 203 824 159 24 C P6 16 #141210 0 0 - | Withdraw
X 28 880 334 51 C P4 11 #141210 0 0 - | Deposits arrive after a few network confirmations. Withdrawals go to any bitcoin address, above the network’s minimum.`};
FIGDATA.R07b={title:' ',acts:{'Review withdrawal':'goid:R08'},hits:[[286,200,52,26,'toast:Set_to_your_full_available_balance.'],[238,432,46,28,'toast:Pasted_a_sample_address.'],[288,432,42,28,'toast:Scanning_opens_the_camera_in_the_real_app.'],[298,292,40,24,'toast:Switched_between_dollars_and_bitcoin.']],lines:`# R07b h=884
hdr
X 28 96 260 48 L OB 50 #141210 0 48 - | WITHDRAW.
X 28 152 300 15 L P5 10 #141210 1.4 0 - | AVAILABLE · 0.01245 BTC · $1,033.50
B 28 184 334 176 c=#fbf7ee r=24 d=0,1,2,0,#14120f/0.1
X 52 206 80 15 L P5 10 #62594f 1.2 0 - | AMOUNT
B 286 200 52 26 c=#efe9dc r=13
X 286 205 52 17 C P6 11 #141210 1 0 - | MAX
X 52 240 200 48 L OB 44 #141210 0 48 - | $250.00
X 52 296 220 20 L P5 13 #62594f 0 0 - | ≈ 0.00301 BTC · 301,000 sat
B 298 292 40 24 c=#efe9dc r=12
X 298 296 40 18 C P6 12 #141210 0 0 - | ⇅
X 52 330 230 17 L P4 11 #62594f 0 0 - | Available 0.01245 BTC · $1,033.50
B 28 376 334 150 c=#fbf7ee r=24 d=0,1,2,0,#14120f/0.1
X 52 398 200 15 L P5 10 #62594f 1.2 0 - | TO BITCOIN ADDRESS
B 52 422 286 48 c=#ffffff r=14 l=#e4dccb/1
X 68 436 160 21 L P4 14 #62594f 0 0 - | bc1q…  paste or scan
B 238 432 46 28 c=#efe9dc r=14
X 238 439 46 15 C P6 10 #141210 0.8 0 - | PASTE
B 288 432 42 28 c=#141210 r=14
X 288 439 42 15 C P6 10 #fbf7ee 0.8 0 - | SCAN
X 52 480 286 34 L P4 11 #141210 0 0 - | Bitcoin main network only. Withdrawals can’t be reversed, so double-check it.
B 28 542 334 88 c=#fbf7ee r=24 d=0,1,2,0,#14120f/0.1
X 52 562 60 18 L P5 12 #62594f 0 0 - | Fee
X 188 562 150 18 R P6 12 #141210 0 0 - | ~1,200 sat · $1.00
B 52 586 286 1 c=#e4dccb
X 52 598 120 18 L P5 12 #62594f 0 0 - | Arrives (est.)
X 168 598 170 18 R P6 12 #141210 0 0 - | ≈ 0.00300 BTC · $249.00
B 28 716 334 56 c=#141210 r=28 d=0,8,18,-4,#14120f/0.2
X 28 732 334 24 C P6 16 #fbf7ee 0 0 - | Review withdrawal
X 28 788 334 51 C P4 11 #141210 0 0 - | The minimum is read live from the network (50,000 sat today). It moves with Bitcoin fees, and the fee comes off what you send. A smaller balance can still go out as ckBTC.`};
FIGDATA.R07c={title:'DEPOSIT',acts:{'COPY ADDRESS':'toast:Address copied. Nothing was sent in this prototype.','Open a Bitcoin app on this phone':'toast:Opens your Bitcoin app in the real thing.','Email me when it arrives':'goid:R08'},hits:[],lines:`# R07c h=844
hdr
X 28 128 334 15 L P5 10 #141210 1.4 0 - | ADD BITCOIN TO YOUR BALANCE
X 28 148 334 46 L P6 38 #141210 0 46 - | Deposit Bitcoin
X 28 200 334 18 L P4 12 #141210 0 0 - | Send any amount from another app or an exchange.
X 28 222 334 17 L P4 11 #141210 0 17 - o=0.6 | It shows up in your balance once the network confirms it.
B 28 244 334 104 c=#fbf7ee r=24 d=0,1,2,0,#14120f/0.1
X 52 268 286 15 L P5 10 #62594f 1.2 0 - | DEPOSIT ADDRESS
X 52 290 286 44 L MM 13 #141210 0 22 - | bc1q 8f2k 9x0v 4mzp 7wq3\\nh5rt e2ly n6cu d8sa jk4t
B 28 368 135 44 c=#fbf7ee r=22 d=0,1,2,0,#14120f/0.1
X 28 383 135 15 C P6 10 #141210 1.2 0 - | COPY ADDRESS
B 318 368 44 44 c=#fbf7ee r=22 d=0,6,16,-2,#000000/0.1
V 330 380 20 20 qr-code #141210
B 28 440 334 59 c=#efe9dc r=24 d=0,1,2,0,#14120f/0.1
V 52 458 20 20 warning-circle #141210
X 84 452 254 34 L P4 11 #62594f 0 17 - | Bitcoin only. Very small sends can’t be credited; the live minimum shows here.
B 28 512 334 186 c=#fbf7ee r=24
X 48 528 294 17 L P5 11 #625a52 1.2 0 - | EMAIL WHEN IT ARRIVES
X 48 553 294 63 L P4 14 #141210 0 0 - | Get an email when your deposit arrives. Internet Identity shares your verified address, so there’s nothing to type.
B 48 624 294 58 c=#141210 r=28
X 48 641 294 24 C P6 16 #fbf7ee 0 0 - | Email me when it arrives
B 28 716 334 56 c=#141210 r=28 d=0,6,16,-2,#000000/0.1
X 28 733 334 23 C P6 15 #fbf7ee 0 0 - | Open a Bitcoin app on this phone`};
FIGDATA.R05d=(function(){var c=FIGDATA.R05c,o={};for(var k in c)o[k]=c[k];o.lines=c.lines.replace('# R05c','# R05d').replace('UNSEALED  ·  SEP 24, 2027','READY TO CLAIM').replace('Matured and unsealed. It’s yours to claim.','Ready to claim, whenever you like.');return o})();
(function(){
 var T=[['What is bitcoin, really?','4:10'],['Why only 21 million exist','3:45'],['Keys, not accounts','5:02'],['How wallets really work','4:20'],['What an exchange does','3:30'],['Staking, without the jargon','5:10']];
function rows(){var L='B 28 356 334 246 c=#fbf7ee r=24 d=0,10,28,-4,#000000/0.1\nSY 28 356 334 246 24\n',les=state.les||[1,1,1,0,0,0];
  T.forEach(function(t,i){var y=53*i,on=les[i];L+='B 20 '+(28+y)+' 20 20 r=9999 l='+(on?'#2f6b47':'#8a8077')+'/1.5\n'+(on?'V 24 '+(32+y)+' 12 12 tick #2f6b47\n':'')+'X 48 '+(20+y)+' 168 14 L P5 9 #8a8077 1 0 - | LESSON '+(i+1)+'\nX 48 '+(38+y)+' 190 18 L P6 12 #141210 0 0 - | '+t[0]+'\n'+(i<5?'B 20 '+(64+y)+' 286 1 c=#e4dccb\n':'')+'B 246 '+(16+y)+' 64 36 c=#1a1a1a r=6\nV 265 '+(21+y)+' 26 26 play #ffffff\nX 250 '+(40+y)+' 56 15 R P4 10 #ffffff 0 0 - | '+t[1]+'\nH 0 '+(y+4)+' 246 56 lsel:'+i+'\nH 246 '+(y+16)+' 64 36 lesson:'+(i+1)+'\n'});
  return L.replace(/^(B|X|V|H) (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/gm,function(m,k,x,y){if(m.indexOf('B 28 356')===0)return m;return k+' '+(+x+28)+' '+(+y+356)})+'E\n'}
function common(){return 'X 28 146 334 96 L OB 50 #141210 0 48 - | LEARN &\\nUNLOCK.\nX 28 258 334 42 L P4 14 #141210 0 21 - | Add lessons to the gift. Jamie completes each one before claiming.\nX 28 330 160 15 L P5 10 #141210 1.4 0 - | LESSONS\nX 202 330 160 15 R P5 10 #141210 1.4 0 - o=0.6 | '+((state.les||[1,1,1,0,0,0]).reduce(function(a,b){return a+b},0))+' OF 6 SELECTED\nX 28 610 334 17 L P4 11 #141210 0 17 - o=0.6 | Your dashboard shows each lesson as Jamie completes it.\n'}
 function mkb(){return {title:'SEND A GIFT',acts:{'Continue to review':'next','Set a claim date':'goid:S03d'},hits:[[197,688,163,44,'goid:S03d']],lines:'# S03b h=918\nhdr STEP 03 / 04\nP 28\nP 116\nP 204\nP 292 o\n'+common()+rows()+'X 28 660 160 15 L P5 10 #141210 1.4 0 - | CLAIM DATE\nX 202 660 160 15 R P5 10 #141210 1.4 0 - o=0.6 | OPTIONAL\nB 28 688 334 44 c=#efe9dc r=22\nB 30 690 165 40 c=#fbf7ee r=20 d=0,6,16,-2,#000000/0.1\nX 30 699 165 20 C P6 13 #141210 0 0 - | Open right away\nX 197 699 163 20 C P6 13 #62594f 0 0 - | Set a claim date\nB 28 790 334 56 c=#141210 r=28 d=0,6,16,-2,#000000/0.1\nX 28 807 334 24 C P6 16 #fbf7ee 0 0 - | Continue to review'}}
 function mkc(){return {title:'SEND A GIFT',acts:{'Continue to review':'next','Open right away':'goid:S03b','Change':'goid:S03d'},hits:[[30,680,165,44,'goid:S03b']],lines:'# S03c h=1029\nhdr STEP 03 / 04\nP 28\nP 116\nP 204\nP 292 o\n'+common()+rows()+'X 28 652 160 15 L P5 10 #141210 1.4 0 - | CLAIM DATE\nX 202 652 160 15 R P5 10 #141210 1.4 0 - o=0.6 | OPTIONAL\nB 28 680 334 44 c=#efe9dc r=22\nB 197 682 163 40 c=#fbf7ee r=20 d=0,6,16,-2,#000000/0.1\nX 30 691 165 20 C P6 13 #62594f 0 0 - | Open right away\nX 197 691 163 20 C P6 13 #141210 0 0 - | Set a claim date\nB 28 780 334 44 c=#fbf7ee r=17 d=0,6,16,-2,#000000/0.1\nX 46 793 202 21 L P5 14 #141210 0 0 - | Claimable from Sep 24, 2027\nX 287 792 57 20 L P4 12 #141210 0 0 u | Change\nX 28 734 334 34 L P4 11 #141210 0 17 - o=0.6 | Your gift will be sealed until a maturation date you select. Jamie can watch it while it matures.\nX 28 836 334 17 L P4 11 #141210 0 17 - o=0.6 | Jamie has 90 days from funding to open it.\nB 28 901 334 56 c=#141210 r=28 d=0,6,16,-2,#000000/0.1\nX 28 918 334 24 C P6 16 #fbf7ee 0 0 - | Continue to review'}}
 FIGDATA.__S03b=mkb;FIGDATA.__S03c=mkc;FIGDATA.S03b=mkb();FIGDATA.S03c=mkc();
})();
(function(){
 function P(v,live){var sealed=v==='b'||v==='d',les=v==='a'||v==='b',claim=v==='c',s=claim?84:0,L='';
  var big=function(a,b){return a};
  L+='B 0 0 390 540 c=#5b4a3a\nB 0 0 390 540 g=#14120f/0@0,#14120f/0.55@0.4,#14120f/0.95@1\nX 28 24 80 36 L P7 24 #fbf7ee 0 0 - | gifty\nB 322 22 40 40 c=#fbf7ee r=9999\n'+(live?'B 334 36 16 2 c=#141210 r=1\nB 334 41 16 2 c=#141210 r=1\nB 334 46 16 2 c=#141210 r=1\n':'V 332 32 20 20 close #141210\n')
  +'X 28 262 300 15 L P5 10 #fbf7ee 1.4 0 - | FOR YOUR BIRTHDAY  ·  FROM CHIP\nX 28 284 334 150 L OB 56 #fbf7ee 0 50 - | HAPPY\\nBIRTHDAY,\\nJAMIE!\nX 28 448 334 23 L P4 15 #fbf7ee 0 0 - | Chip sent you $100 of Bitcoin.\nB 28 482 190 36 r=18 l=#fbf7ee/1.2\nV 42 492 16 16 play #fbf7ee\nX 66 491 140 18 L P5 12 #fbf7ee 0 0 - | Gifty welcome video\n'
  +'B 28 564 334 176 c=#fbf7ee r=26 d=0,12,30,-4,#000000/0.2\nB 46 582 104 140 c=#141210 r=16\nX 56 592 60 14 L P5 9 #fbf7ee 0.6 0 - | No. 01\nV 70 616 56 56 BTC #f7931a\nX 56 694 60 17 L P6 11 #fbf7ee 0 0 - | Bitcoin\nB 227 582 117 24 c=#ffd000 r=12\nX 237 587 97 14 L P6 9 #141210 1.2 0 - | HAPPY BIRTHDAY!\nX 168 614 64 15 L P5 10 #62594f 1.2 0 - | FROM CHIP\nX 168 628 100 68 L OB 46 #141210 0 0 - | $100\nX 293 656 40 17 L P6 11 #141210 0 0 - | USD\nX 168 686 120 18 L P4 12 #62594f 0 0 - | 0.00120 BTC\nX 168 704 180 17 L P4 11 #62594f 0 0 - | 120,500 sat at today\'s rate\n';
  if(claim)L+='B 28 764 334 56 c=#141210 r=28 d=0,6,16,-2,#000000/0.1\nX 28 780 334 24 C P6 16 #fbf7ee 0 0 - | Claim your $100\n';
  L+='B 28 '+(764+s)+' 334 150 c=#fbf7ee r=24 d=0,10,28,-4,#000000/0.1\nX 52 '+(790+s)+' 286 15 L P5 10 #8a8077 1.2 0 - | A NOTE FROM CHIP\nX 52 '+(814+s)+' 286 48 L P4 16 #141210 0 24 - | Happy birthday, Jamie! Hope this one kicks off something big.\nX 52 '+(874+s)+' 60 20 L P6 13 #141210 0 0 - | Chip\n'
  +'X 28 '+(964+s)+' 200 15 L P5 10 #141210 1.4 0 - | YOUR GIFT, AT A GLANCE\nX 28 '+(986+s)+' 334 74 L OB 40 #141210 0 37 - | THE NUMBERS\\nWORTH WATCHING.\nX 28 '+(1072+s)+' 334 40 L P4 14 #141210 0 0 - | What your gift is worth right now. The value moves with the price of Bitcoin.\n';
  var vy=1136+s;
  L+='B 28 '+vy+' 334 300 c=#fbf7ee r=26 d=0,12,30,-4,#000000/0.2\nX 50 '+(vy+22)+' 150 15 L P5 10 #6e6459 1.4 0 - | YOUR GIFT VALUE\nX 50 '+(vy+40)+' 200 65 L OB 44 #141210 0 0 - | $100.00\nX 50 '+(vy+98)+' 90 17 L P6 11 #2f6b47 0 0 - | ▲ 2.4% today\nX 148 '+(vy+98)+' 200 17 L P4 11 #6e6459 0 0 - | 0.00120 BTC  ·  120,500 sat\nV 50 '+(vy+126.9)+' 290 93.1 Chart_·_area #000\nV 50 '+(vy+126.9)+' 290 83.5 Chart_·_line #000\nB 335 '+(vy+121.9)+' 10 10 c=#141210 r=9999 l=#fbf7ee/2\n';
  [['24H',50],['7D',98],['1M',146],['1Y',194],['5Y',242],['MAX',290]].forEach(function(t){var on=t[0]==='1Y';if(on)L+='B 194 '+(vy+250)+' 44 28 c=#141210 r=14\n';L+='X '+t[1]+' '+(vy+257)+' 44 15 C P6 10 '+(on?'#fbf7ee':'#6e6459')+' 0 0 - | '+t[0]+'\n'});
  var y=vy+316,eb;
  if(sealed){var ch=v==='b'?300:210;L+='B 28 '+y+' 334 '+ch+' c=#fbf7ee r=26 d=0,6,16,-2,#000000/0.1\nX 50 '+(y+22)+' 150 15 L P5 10 #6e6459 1.4 0 - | SEALED UNTIL\nX 50 '+(y+42)+' 280 50 L OB 38 #141210 0 0 - | Sep 24, 2027\n';
   [['364','DAYS'],['23','HRS'],['59','MIN'],['59','SEC']].forEach(function(t,i){var x=50+i*72;L+='B '+x+' '+(y+100)+' 60 56 c=#141210 r=12\nX '+x+' '+(y+106)+' 60 28 C OB 24 #ffd000 0 0 - | '+t[0]+'\nX '+x+' '+(y+138)+' 60 12 C P6 7 #fbf7ee 1 0 - | '+t[1]+'\n'});
   L+='X 50 '+(y+172)+' 286 20 L P6 13 #141210 0 0 - | Let it mature before you claim it.\n';
   if(v==='b')L+='X 50 '+(y+214)+' 286 15 L P5 9 #6e6459 1.2 0 - | AND AFTER 3 SHORT LESSONS\nB 50 '+(y+238)+' 94 6 c=#efe9dc r=3\nB 150 '+(y+238)+' 94 6 c=#efe9dc r=3\nB 250 '+(y+238)+' 94 6 c=#efe9dc r=3\nX 50 '+(y+256)+' 286 18 L P4 12 #6e6459 0 0 - | 0 of 3 done. Chip picked these for you.\n';
   eb=y+ch+64}
  else if(les){L+='B 28 '+y+' 334 150 c=#fbf7ee r=26 d=0,6,16,-2,#000000/0.1\nX 50 '+(y+22)+' 150 15 L P5 10 #6e6459 1.4 0 - | WHEN IT UNLOCKS\nX 50 '+(y+42)+' 280 27 L P6 18 #141210 0 0 - | After 3 short lessons\nB 50 '+(y+86)+' 94 6 c=#efe9dc r=3\nB 150 '+(y+86)+' 94 6 c=#efe9dc r=3\nB 250 '+(y+86)+' 94 6 c=#efe9dc r=3\nX 50 '+(y+106)+' 290 18 L P4 12 #6e6459 0 0 - | 0 of 3 done. Chip picked these for you.\n';eb=y+214}
  else eb=y+(claim?348:316)-(claim?0:0);
  var cy,hdr;
  if(les){L+='X 28 '+eb+' 150 15 L P5 10 #141210 1.4 0 - | LEARN & UNLOCK\nX 28 '+(eb+22)+' 334 148 L OB 40 #141210 0 37 - | THREE SHORT\\nLESSONS\\nBEFORE YOUR GIFT\\nUNLOCKS.\nX 28 '+(eb+182)+' 334 40 L P4 14 #141210 0 0 - | Each takes a few minutes. Finish all three and you\'re ready to claim it, spend it or pass it on.\n';cy=eb+246}
  else{L+='X 28 '+eb+' 120 15 L P5 10 #141210 1.4 0 - | CRYPTO 101\nX 28 '+(eb+22)+' 334 74 L OB 40 #141210 0 37 - | BUILD YOUR\\nKNOWLEDGE.\nX 28 '+(eb+108)+' 334 40 L P4 14 #141210 0 0 - | From how Bitcoin works to what you can do with yours. Short lessons, watch any, anytime.\n';cy=eb+172}
  var le=[['What is bitcoin, really?','A plain-English look at what you now own.','4:10'],['Why only 21 million exist','Why a fixed supply matters, in a few minutes.','3:45'],['Keys, not accounts','How holding bitcoin works, and how to keep it safe.','5:02']];
  L+='S '+cy+' 290\n';le.forEach(function(q,i){var x=28+i*262;L+='B '+x+' '+cy+' 250 290 c=#fbf7ee r=22 d=0,6,16,-2,#000000/0.1\nB '+(x+10)+' '+(cy+10)+' 230 140 c=#141210 r=16\nB '+(x+65)+' '+(cy+20)+' 120 120 c=rgba(255,208,0,.10) r=9999\nB '+(x+103)+' '+(cy+58)+' 44 44 c=#ffd000 r=22\nV '+(x+113)+' '+(cy+68)+' 24 24 play #141210\nB '+(x+20)+' '+(cy+20)+' '+(i?77:75)+' 24 c=#fbf7ee r=12\nX '+(x+30)+' '+(cy+25)+' 60 14 L P6 9 #141210 1.2 0 - | LESSON 0'+(i+1)+'\nX '+(x+176)+' '+(cy+128)+' 50 15 R P6 10 #fbf7ee 0 0 - | '+q[2]+'\nX '+(x+16)+' '+(cy+166)+' 218 19 L P6 15 #141210 0 0 - | '+q[0]+'\nX '+(x+16)+' '+(cy+210)+' 218 34 L P4 12 #6e6459 0 0 - | '+q[1]+'\nX '+(x+16)+' '+(cy+258)+' 120 14 L P5 9 #6e6459 1.2 0 - | '+(les?'PICKED BY CHIP':'RECOMMENDED')+'\nH '+x+' '+cy+' 250 290 '+(live?'goid:R04':'lesson:'+i)+'\n'});L+='E\n';
  var va;
  if(les){L+='B 28 '+(cy+316)+' 334 56 c=#141210 r=28 d=0,6,16,-2,#000000/0.1\nX 28 '+(cy+332)+' 334 24 C P6 16 #fbf7ee 0 0 - | Start lesson 1\n';va=cy+384}else va=cy+316;
  L+='B 28 '+va+' 334 56 r=28 l=#141210/1.5\nX 28 '+(va+16)+' 334 24 C P6 16 #141210 0 0 - | View all lessons\n';
  var b=va+128;
  L+='X 28 '+b+' 200 15 L P5 10 #141210 1.4 0 - | WHEN YOU\'RE READY\nX 28 '+(b+22)+' 334 74 L OB 40 #141210 0 37 - | WHAT YOU CAN\\nDO WITH IT.\nB 28 '+(b+108)+' 334 40 c=#fbf7ee r=14 o=0.75\nB 38 '+(b+114)+' 28 28 r=9999 l=#141210/1.2\nV 44 '+(b+120)+' 16 16 '+(claim?'check':'lock')+' #141210\nX 76 '+(b+121)+' 250 16 L P6 12 #141210 0 0 - | '+(claim?'It\'s yours. Choose what to do with it.':v==='a'?'Unlocks when you finish your 3 lessons':v==='b'?'Unlocks Sep 24, 2027, after your 3 lessons':'Unlocks Sep 24, 2027')+'\n';
  var cards=[['Re-gift','Pass it on to someone you care about.',0,0],['Transfer to exchange','Move it to an exchange you use.',1,0],['Claim','Move it into your balance.',0,1],['Spend','Use it at partner stores.',1,1],['Stake','For assets that support it.',0,2],['Plan','Map out what this gift could mean for you.',1,2]];
  cards.forEach(function(c){var x=28+c[2]*171,yy=b+164+c[3]*166,soon=claim?(c[0]==='Spend'||c[0]==='Stake'||c[0]==='Plan'):true,ik=c[0].split(' ')[0].toLowerCase().replace('re-gift','regift');L+='B '+x+' '+yy+' 163 154 c=#fbf7ee r=22 d=0,6,16,-2,#000000/0.1'+(soon?' o=0.55':'')+'\nB '+(x+16)+' '+(yy+16)+' 40 40 c=#ffd000 r=12\nV '+(x+25)+' '+(yy+25)+' 22 22 act_'+ik+' #141210\n'+(soon&&!claim?'V '+(x+131)+' '+(yy+18)+' 16 16 lock #141210\n':'')+'X '+(x+16)+' '+(yy+70)+' 131 '+(c[0].length>14?36:18)+' L P6 14 #141210 0 0 - | '+c[0]+'\nX '+(x+16)+' '+(yy+(c[0].length>14?112:94))+' 131 30 L P4 11 #6e6459 0 0 - | '+c[1]+'\n'+(soon&&claim?'B '+(x+98)+' '+(yy+18)+' 51 20 c=#efe9dc r=10\nX '+(x+102)+' '+(yy+22)+' 44 12 C P6 8 #6e6459 1 0 - | SOON\n':'')});
  var f=b+702;
  L+='X 28 '+f+' 334 34 C P4 12 #141210 0 18 - | New to this? The {P6 12 #141210}Gifty welcome video{P4 12 #141210} covers it in two minutes.\nX 28 '+(f+48)+' 334 17 C P4 11 #6e6459 0 0 - | Chip via Gifty  ·  app.giftylabs.io\nX 28 '+(f+93)+' 334 21 C P6 14 #141210 0 0 - | Delete my details\n';
  var hits=[[322,22,40,40,live?'menu':'pclose'],[28,482,190,36,'toast:The welcome video plays in the real app.']];
  if(les)hits.push([28,cy+316,334,56,live?'goid:R04':'lesson:1']);
  if(claim)hits.push([28,764,334,56,live?'next':'toast:Claiming is disabled in a preview.']);
  var h=f+93+49;
  var out={nochrome:1,acts:{'Delete my details':'goid:D02','View all lessons':(live?'goid:R06c':'toast:All lessons open in the real app.')},hits:hits,lines:'# '+(live?'R03':'P03')+v+' h='+h+'\n'+L};
  return out}
 ['a','b','c','d'].forEach(function(v){FIGDATA['P03'+v]=P(v);FIGDATA['R03'+v]=P(v,1)});FIGDATA.__P=P;
})();
function buildS08(f){
 var rows=[{n:'Jamie · $100',s:'Birthday · opened Sep 10',st:'OPENED',L:2,t:['All','Opened']},{n:'Sam · $250',s:'Claimable from Jun 12, 2036',st:'SEALED',L:0,t:['All','Sealed']},{n:'Mom · $75',s:'Just because · claimed Aug 2',st:'CLAIMED',L:3,self:1,t:['All','Claimed','Self sent']},{n:'Alex · $100',s:'Holidays · not opened in 90 days',st:'EXPIRED',L:-1,t:['All','Expired','Needs action']}];
 var vis=rows.filter(function(r){return r.t.indexOf(f)>=0});
 var L='# S08 h='+Math.max(844,180+138+vis.length*90+90+80)+'\nX 28 96 334 48 L OB 50 #141210 0 48 - | YOUR GIFTS.\nX 28 152 334 15 L P5 10 #141210 1.4 0 - | 4 SENT  ·  $525  ·  0.00632 BTC\n';
 var ch=138+Math.max(1,vis.length)*90+(vis.length?2:30);
 L+='B 28 180 334 '+ch+' c=#f1ebdf r=24 d=0,10,28,0,#000000/0.14\nB 44 196 302 40 c=#efe9dc r=20\nB 47 199 148 34 c=#141210 r=17\nX 47 207 148 18 C P6 12 #fbf7ee 0 0 - | Sent · 4\nX 195 207 148 18 C P5 12 #62594f 0 0 - | Received · 4\n';
 var chips=[['All',0,28],['Self sent',44,67],['Opened',119,56],['Sealed',194,60],['Claimed',263,67],['Expired',341,59],['Needs action',412,86]];
 L+='S 248 28 c 28 334\n';
 var hits=[[195,199,148,34,'toR8']];
 var cx=44;chips.forEach(function(c){var on=c[0]===f,w=Math.round(c[0].length*6.3+24),x=cx;cx+=w+8;L+='B '+x+' 248 '+w+' 28 c='+(on?'#141210':'#efe9dc')+' r=14\nX '+x+' 255 '+w+' 15 C P5 11 '+(on?'#fbf7ee':'#141210')+' 0 0 - | '+c[0]+'\nH '+x+' 248 '+w+' 28 s8f:'+c[0].replace(/ /g,'_')+'\n'});
 L+='E\nX 44 290 200 15 L P5 10 #141210 1.4 0 - | SORT  ·  NEWEST FIRST\nV 178 291 12 12 chevd #141210\n';
 var y=318;
 if(!vis.length)L+='X 44 '+y+' 302 20 C P4 12 #8a8077 0 0 - | Nothing here yet.\n';
 vis.forEach(function(r){
  L+='B 44 '+y+' 302 84 c=#ffffff r=16 d=0,8,10,0,#14120f/0.14\nB 58 '+(y+14)+' 52 52 c=#f1ebdf r=15\nV 71 '+(y+27)+' 26 26 BTC #f7931a\nX 130 '+(y+12)+' 170 20 L P6 14 #141210 0 0 - | '+r.n+'\nX 130 '+(y+32)+' 200 17 L P4 11 #8a8077 0 0 - | '+r.s+'\n';
  var pc=r.st==='OPENED'?['#141210','#fbf7ee',null]:r.st==='SEALED'?['#efe9dc','#8a8077',null]:r.st==='CLAIMED'?['#fbf7ee','#2f6b47','#2f6b47']:['#e0dbd0','#8a8077',null],pw=r.st.length*7+22,px=346-16-pw;
  L+='B '+px+' '+(y+12)+' '+pw+' 22 c='+pc[0]+' r=11'+(pc[2]?' l='+pc[2]+'/1':'')+'\nX '+px+' '+(y+17)+' '+pw+' 12 C P6 9 '+pc[1]+' 1 0 - | '+r.st+'\n';
  if(r.self)L+='B '+(px-30)+' '+(y+12)+' 22 22 r=9999 l=#141210/1.5\nX '+(px-30)+' '+(y+16)+' 22 14 C P6 10 #141210 0 0 - | ↗\n';
  if(r.L>=0){for(var i=0;i<3;i++)L+='B '+(130+i*52)+' '+(y+64)+' 46 6 c='+(i<r.L?'#2f6b47':'#e4dccb')+' r=3\n';L+='X 305 '+(y+59)+' 40 12 L P4 10 #8a8077 0 0 - | '+r.L+' of 3\n'}
  else L+='B 130 '+(y+56)+' 96 22 r=11 l=#141210/1.5\nX 130 '+(y+60)+' 96 12 C P6 9 #141210 1 0 - | RECOVER\nH 130 '+(y+56)+' 96 22 toast:Recovering_an_expired_gift_opens_in_the_real_app.\n';
  hits.push([44,y,302,r.L<0?50:84,'goid:S08b']);y+=90});
 var by=Math.max(716,180+ch+24);
 L+='B 28 '+by+' 334 56 c=#141210 r=28 d=0,8,9,0,#14120f/0.22\nX 28 '+(by+16)+' 334 24 C P6 16 #fbf7ee 0 0 - | Send another gift\nH 28 '+by+' 334 56 tosend\n';
 return {nochrome:0,acts:{},hits:hits,lines:L}}
(function(){
 var a=FIGDATA.__P('a',1).lines.split('\n'),i=a.findIndex(function(l){return l.indexOf('YOUR GIFT, AT A GLANCE')>0}),top=a.slice(1,i).join('\n')
  .replace('·  FROM CHIP','·  FROM MICHAEL MITCHELL').replace('| FROM CHIP','| FROM MICHAEL').replace('Chip sent you $100 of Bitcoin.','Michael Mitchell sent you $100 in Bitcoin.').replace('X 168 614 64 15 L P5 10 #62594f 1.2 0 - | FROM MICHAEL MITCHELL','X 168 614 120 15 L P5 10 #62594f 1.2 0 - | FROM MICHAEL').replace('A NOTE FROM CHIP','A NOTE FROM MICHAEL').replace('| Chip','| Michael');
 var L='# R02 h=1629\n'+top+'\nB 28 938 334 484 c=#fbf7ee r=26 d=0,12,30,-4,#000000/0.2\nX 50 962 150 15 L P5 10 #62594f 1.4 0 - | WHAT HAPPENS NEXT\n'
 +'B 50 995 28 28 c=#141210 r=9999\nX 50 999 28 20 C P6 14 #fbf7ee 0 0 - | 1\nX 90 995 250 23 L P6 17 #141210 0 0 - | Confirm it’s you\nX 90 1024 250 72 L P4 12 #62594f 0 18 - | So we know your gift landed in the right hands. Your email is Gmail, so it’s quick: choose your Google account, then tap {P6 12 #141210}Allow{P4 12 #6e6459} to share your email.\nX 90 1102 250 72 L P4 12 #62594f 0 18 - | Using a different email? Internet Identity opens instead. Make a passkey with Face ID or your fingerprint, share your email when asked, then confirm.\nX 90 1180 250 36 L P4 12 #62594f 0 18 - | First time? You may see two {P6 12 #141210}Allow{P4 12 #6e6459} screens. That’s expected.\nB 90 1222 214 36 r=18 l=#141210/1.2\nX 128 1231 160 18 L P5 12 #141210 0 0 - | How opening works · video\nH 90 1222 214 36 toast:The_how-opening-works_video_plays_in_the_real_app.\n'
 +'B 50 1276 28 28 c=#141210 r=9999\nX 50 1280 28 20 C P6 14 #fbf7ee 0 0 - | 2\nX 90 1276 250 23 L P6 17 #141210 0 0 - | Watch 3 short lessons\nX 90 1301 250 36 L P4 12 #62594f 0 18 - | Michael picked them. A few minutes each.\n'
 +'B 50 1355 28 28 c=#141210 r=9999\nX 50 1359 28 20 C P6 14 #fbf7ee 0 0 - | 3\nX 90 1355 250 23 L P6 17 #141210 0 0 - | Claim it\nX 90 1380 250 18 L P4 12 #62594f 0 0 - | It’s yours to keep, spend or pass on.\n'
 +'B 28 1428 334 56 c=#141210 r=28 d=0,6,16,-2,#000000/0.1\nX 28 1444 334 24 C P6 16 #fbf7ee 0 0 - | Open your gift\nH 28 1428 334 56 next\n'
 +'X 28 1496 334 36 C P4 12 #141210 0 18 - | Just looking doesn’t open your gift or start any clock. Nothing changes until you tap {P6 12 #141210}Open your gift{P4 12 #141210}.\nX 28 1564 334 17 C P4 11 #62594f 0 0 - | Michael Mitchell via Gifty  ·  apps.giftylabs.io\n';
 FIGDATA.R02={nochrome:1,acts:{},hits:[[322,22,40,40,'menu'],[28,482,190,36,'toast:The welcome video plays in the real app.']],lines:L};
})();
function buildR08(f){
 var rows=[{n:'Priya · $250',s:'Wedding · all lessons done',st:'OPENED',L:3,b:'CLAIM',t:['All','Opened','Needs action']},{n:'Dad · $75',s:'Graduation · opened Sep 22',st:'OPENED',L:1,b:'CONTINUE LESSONS',t:['All','Opened','Needs action']},{n:'Maya · $500',s:'Claimable from Jun 12, 2036',st:'SEALED',L:2,t:['All','Sealed']},{n:'Chip · $100',s:'Birthday · claimed Sep 10',st:'CLAIMED',L:3,t:['All','Claimed']}];
 var vis=rows.filter(function(r){return r.t.indexOf(f)>=0});
 var L='# R08 h='+Math.max(844,180+138+vis.length*90+90+80)+'\nX 28 96 334 48 L OB 50 #141210 0 48 - | YOUR GIFTS.\nX 28 152 334 15 L P5 10 #141210 1.4 0 - | 4 RECEIVED  ·  $925  ·  0.01114 BTC\n';
 var ch=138+Math.max(1,vis.length)*90+(vis.length?2:30);
 L+='B 28 180 334 '+ch+' c=#f1ebdf r=24 d=0,10,28,0,#000000/0.14\nB 44 196 302 40 c=#efe9dc r=20\nB 195 199 148 34 c=#141210 r=17\nX 47 207 148 18 C P5 12 #62594f 0 0 - | Sent · 4\nX 195 207 148 18 C P6 12 #fbf7ee 0 0 - | Received · 4\n';
 var chips=[['All',0,28],['Opened',44,56],['Sealed',124,60],['Claimed',208,67],['Expired',299,59],['Needs action',382,86]];
 L+='S 248 28 c 28 334\n';var hits=[[47,199,148,34,'toS8']];
 var cx=44;chips.forEach(function(c){var on=c[0]===f,w=Math.round(c[0].length*6.3+24),x=cx;cx+=w+8;L+='B '+x+' 248 '+w+' 28 c='+(on?'#141210':'#efe9dc')+' r=14\nX '+x+' 255 '+w+' 15 C P5 11 '+(on?'#fbf7ee':'#141210')+' 0 0 - | '+c[0]+'\nH '+x+' 248 '+w+' 28 r8f:'+c[0].replace(/ /g,'_')+'\n'});
 L+='E\nX 44 290 200 15 L P5 10 #141210 1.4 0 - | SORT  ·  NEWEST FIRST\nV 178 291 12 12 chevd #141210\n';
 var y=318;
 if(!vis.length)L+='X 44 '+y+' 302 20 C P4 12 #8a8077 0 0 - | Nothing here yet.\n';
 vis.forEach(function(r){
  L+='B 44 '+y+' 302 84 c=#ffffff r=16 d=0,8,10,0,#14120f/0.14\nB 58 '+(y+14)+' 52 52 c=#f1ebdf r=15\nV 71 '+(y+27)+' 26 26 BTC #f7931a\nX 130 '+(y+12)+' 170 20 L P6 14 #141210 0 0 - | '+r.n+'\nX 130 '+(y+32)+' 200 17 L P4 11 #8a8077 0 0 - | '+r.s+'\n';
  var pc=r.st==='OPENED'?['#141210','#fbf7ee',null]:r.st==='SEALED'?['#efe9dc','#8a8077',null]:['#fbf7ee','#2f6b47','#2f6b47'],pw=r.st.length*7+22,px=346-16-pw;
  L+='B '+px+' '+(y+12)+' '+pw+' 22 c='+pc[0]+' r=11'+(pc[2]?' l='+pc[2]+'/1':'')+'\nX '+px+' '+(y+17)+' '+pw+' 12 C P6 9 '+pc[1]+' 1 0 - | '+r.st+'\n';
  if(r.b==='CLAIM'){L+='B 130 '+(y+56)+' 142 22 c=#141210 r=11\nX 130 '+(y+60)+' 142 12 C P6 9 #fbf7ee 1 0 - | CLAIM\nH 130 '+(y+56)+' 142 22 goid:R06\n';for(var i=0;i<3;i++)L+='B '+(282+i*20)+' '+(y+64)+' 14 6 c=#2f6b47 r=3\n'}
  else if(r.b){L+='B 130 '+(y+56)+' 140 22 r=11 l=#141210/1.5\nX 130 '+(y+60)+' 140 12 C P6 9 #141210 1 0 - | '+r.b+'\nH 130 '+(y+56)+' 140 22 goid:R04\n';for(var j=0;j<3;j++)L+='B '+(282+j*20)+' '+(y+64)+' 14 6 c='+(j<r.L?'#2f6b47':'#e4dccb')+' r=3\n'}
  else{for(var k=0;k<3;k++)L+='B '+(130+k*52)+' '+(y+64)+' 46 6 c='+(k<r.L?'#2f6b47':'#e4dccb')+' r=3\n';L+='X 305 '+(y+59)+' 40 12 L P4 10 #8a8077 0 0 - | '+r.L+' of 3\n'}
  y+=90});
 var by=Math.max(716,180+ch+24);
 L+='B 28 '+by+' 334 56 c=#141210 r=28 d=0,8,9,0,#14120f/0.22\nX 28 '+(by+16)+' 334 24 C P6 16 #fbf7ee 0 0 - | Send another gift\nH 28 '+by+' 334 56 tosend\n';
 return {nochrome:0,acts:{},hits:hits,lines:L}}
