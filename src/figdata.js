FIGDATA.S02b={title:'SEND A GIFT',acts:{},lines:`# S02b h=1128
hdr STEP 02 / 04
X 28 146 330 96 L OB 48 #141210 0 48 - | WHO IS THE\\nLUCKY PERSON?
X 28 258 330 21 L P4 14 #141210 0 0 - | They don't need a Bitcoin app, just an email.
B 28 400 334 248 c=#fbf7ee r=24 d=0,10,28,-4,#000000/0.1
X 52 426 286 15 L P5 10 #8a8077 1.2 0 - | RECIPIENT NAME
B 52 446 286 46 c=#f1ebde r=14
X 68 457 260 24 L P4 16 #141210 0 0 - | Jamie
X 52 508 286 15 L P5 10 #8a8077 1.2 0 - | RECIPIENT EMAIL
B 52 528 286 46 c=#f1ebde r=14 l=#a3331e/1.5
X 68 539 260 24 L P4 16 #141210 0 0 - | jamie@acme-corp.com
X 52 588 286 34 L P4 11 #a3331e 0 0 - | Gifty can't verify this address. Try another email address for Jamie.
B 28 1000 334 56 c=#efe9dc r=28
X 28 1017 334 24 C P6 16 #141210 0 0 - | Continue
B 28 312 334 72 c=#fbf7ee r=24 d=0,6,16,-2,#000000/0.1
B 44 324 40 48 c=#141210 r=12
V 52 336 24 24 BTC #f7931a
X 96 330 76 15 L P5 10 #8a8077 1.2 0 - | YOUR GIFT IS
X 96 348 187 21 L P6 14 #141210 0 0 - | Bitcoin · $100 · 0.00120 BTC
B 28 663.9 334 304 c=#fbf7ee r=24 d=0,10,28,-4,#000000/0.1
X 52 690 286 15 L P5 10 #8a8077 1.2 0 - | YOUR NAME
B 52 710 286 46 c=#f1ebde r=14
X 68 721 260 24 L P4 16 #141210 0 0 - | Chip
X 52 772 286 15 L P5 10 #8a8077 1.2 0 - | YOUR EMAIL
B 52 792 286 46 c=#f1ebde r=14 l=#3f7d58/1.5
X 68 803 260 24 L P4 16 #141210 0 0 - | chip@gmail.com
X 285 774 53 14 L P5 9 #6e6459 1.2 0 - | OPTIONAL
B 52 854 18 18 c=#141210 r=5
X 80 854 146 18 L P4 12 #141210 0 0 - | Email me about my gifts
B 52 882 18 18 r=5 l=#141210/1.5
X 80 882 150 18 L P4 12 #141210 0 0 - | Send me news from Gifty
X 52 912 286 34 L P4 11 #8a8077 0 0 - | Used for all your gifts until you change or clear it. Never shown to a recipient.`};
FIGDATA.S02c={title:'SEND A GIFT',acts:{'Yes, this address is right':'next','Edit address':'back'},lines:`# S02c h=844
hdr STEP 02 / 04
X 28 146 330 96 L OB 50 #141210 0 48 - | CONFIRM THIS\\nADDRESS.
X 28 258 330 42 L P4 14 #141210 0 0 - | Make sure you're sending this to the right person.
B 28 716 334 56 c=#141210 r=28 d=0,6,16,-2,#000000/0.1
X 28 733 334 24 C P6 16 #fbf7ee 0 0 - | Yes, this address is right
B 28 328 334 268 c=#fbf7ee r=24 d=0,10,28,-4,#000000/0.1
X 52 354 286 15 L P5 10 #8a8077 1.2 0 - | SENDING TO
X 52 376 286 32 L P6 21 #141210 0 32 - | jamie.okafor@gmail.com
B 52 424 286 1 c=#e4dccb
X 52 442 120 15 L P5 10 #8a8077 1.2 0 - | FOR
X 218 438 120 21 R P6 14 #141210 0 0 - | Jamie
X 52 478 140 15 L P5 10 #8a8077 1.2 0 - | SIGNS IN WITH
X 218 474 120 21 R P6 14 #141210 0 0 - | Google
B 52 512 286 1 c=#e4dccb
X 52 530 286 34 L P4 11 #141210 0 17 - o=0.6 | If this address is wrong and nobody opens the gift, you can get it back after 90 days.
B 28 648 334 56 r=28 l=#141210/1.5
X 28 665 334 24 C P6 16 #141210 0 0 - | Edit address`};
FIGDATA.S03b={title:'SEND A GIFT',acts:{'Continue to review':'next'},lines:`# S03b h=844
hdr STEP 03 / 04
X 28 146 334 96 L OB 50 #141210 0 48 - | LEARN &\\nUNLOCK.
X 28 258 334 42 L P4 14 #141210 0 21 - | Add lessons to the gift. Jamie completes each one before claiming.
X 28 324 160 15 L P5 10 #141210 1.4 0 - | LESSONS
X 202 324 160 15 R P5 10 #141210 1.4 0 - o=0.6 | 3 OF 6 SELECTED
X 28 588 160 15 L P5 10 #141210 1.4 0 - | CLAIM DATE
X 202 588 160 15 R P5 10 #141210 1.4 0 - o=0.6 | OPTIONAL
B 28 612 334 44 c=#efe9dc r=22
B 30 614 165 40 c=#fbf7ee r=20 d=0,6,16,-2,#000000/0.1
X 30 625 165 20 C P6 13 #141210 0 0 - | Open right away
X 197 625 163 20 C P6 13 #8a8077 0 0 - | Set a claim date
B 28 716 334 56 c=#141210 r=28 d=0,6,16,-2,#000000/0.1
X 28 733 334 24 C P6 16 #fbf7ee 0 0 - | Continue to review
X 28 552 334 17 L P4 11 #141210 0 17 - o=0.6 | Your dashboard shows each lesson as Jamie completes it.
B 28 348 334 196 c=#fbf7ee r=24 d=0,10,28,-4,#000000/0.1
B 52 376 20 20 c=#3f7d58 r=9999
X 84 372 168 14 L P5 9 #8a8077 1 0 - | LESSON 1
X 84 386 168 18 L P6 12 #141210 0 0 - | What is bitcoin, really?
B 52 424 20 20 c=#3f7d58 r=9999
X 84 420 168 14 L P5 9 #8a8077 1 0 - | LESSON 2
X 84 434 168 18 L P6 12 #141210 0 0 - | Why only 21 million exist
B 52 472 20 20 c=#3f7d58 r=9999
X 84 468 168 14 L P5 9 #8a8077 1 0 - | LESSON 3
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
