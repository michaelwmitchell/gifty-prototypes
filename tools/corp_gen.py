# generates src/corp.js (corporate flow C01-C06, W01c) from compact specs taken from Figma frames 1646:3998.. (mobile)
import json
INK='#141210';MU='#62594f'
def hd(h,step,title_lines,sub,subh=60):
    return ['# h=%d'%h,'hdr STEP %s'%step]
def head(L,t,th,sub,suby,subh):
    L.append('X 28 128 334 %d L OB 48 %s 0 48 - | %s'%(th,INK,t))
    L.append('X 28 %d 334 %d L P4 14 %s 0 20.3 - | %s'%(suby,subh,INK,sub))
def card(L,x,y,w,h,c='#ffffff',r=16,warn=False):
    L.append('B %d %d %d %d c=%s r=%d d=0,6,16,-2,#000000/0.1'%(x,y,w,h,'#ffedc7' if warn else c,r))
def pill(L,x,y,w,h,t,dark=False):
    L.append('B %d %d %d %d c=%s r=999'%(x,y,w,h,INK if dark else '#e0dbd0'))
    L.append('X %d %d %d 18 C P6 12 %s 0 0 - | %s'%(x,y+(h-18)/2,w,'#fbf7ee' if dark else '#4d463e',t))
    PACT={'Connect':'next','Fix':'toast:Fixing_people_is_not_designed_yet_(concept)','Top up':'goid:T01','Set up':'toast:Accounting_export_setup_(concept)'}
    if dark and t in PACT:L.append('H %d %d %d %d %s'%(x,y,w,h,PACT[t]))
def row(L,y,h,t,s,sh=17,pl=None,pw=0,dark=False,warn=False,w=334,tw=None):
    card(L,28,y,w,h,warn=warn)
    L.append('X 44 %d %d 18 L P6 14 %s 0 17.5 - | %s'%(y+(16 if h>60 else 12),tw or 230,INK,t))
    if s:L.append('X 44 %d %d %d L P4 12 %s 0 16.8 - | %s'%(y+(38 if h>60 else 34),tw or 230,sh,INK,s))
    if pl:pill(L,28+334-16-pw,y+(h-(26 if dark else 23))/2,pw,26 if dark else 23,pl,dark)
def btn(L,y,t):
    L.append('B 28 %d 334 56 c=%s r=999 d=0,6,16,-2,#000000/0.1'%(y,INK))
    L.append('X 28 %d 334 24 C P6 16 #fbf7ee 0 0 - | %s'%(y+16,t))
S={}
L=['# C01 h=853','hdr STEP 1 / 5'];head(L,'WHO’S GETTING\\nA GIFT?',96,'Add your team once. Each person gets their own gift. You choose later whether Gifty emails them or you share the links.',236,60)
row(L,320,106,'Connect your HR or payroll system','Pull in names, titles and emails automatically',34,'Best',51,tw=239)
row(L,438,88,'Upload a spreadsheet','CSV with name, email and title. Template provided',34,tw=290)
row(L,538,71,'Add people one by one','Good for a handful of gifts',17,tw=290)
btn(L,725,'Continue');S['C01']=('MULTIPLE GIFTS',{'Continue':'next'},L)
L=['# C02 h=854','hdr STEP 2 / 5'];head(L,'CONNECT YOUR\\nPEOPLE SYSTEM.',96,'Sign in to your provider. We read only what we need to send gifts.',236,40)
for i,n in enumerate(['Rippling','Gusto','ADP','BambooHR','Workday']):
    y=300+62*i;card(L,28,y,334,50);L.append('X 44 %d 220 18 L P6 14 %s 0 17.5 - | %s'%(y+16,INK,n));pill(L,28+249,y+12,69,26,'Connect',True)
L.append('X 28 610 334 68 L P4 12 %s 0 16.8 - | We read name, title, department and email. Never salary or bank details. Gifty keeps a person’s email only until their gift is opened, expires or closes. Don’t see yours? Upload a spreadsheet instead.'%MU)
S['C02']=('MULTIPLE GIFTS',{'Connect':'next'},L)
L=['# C03 h=844','hdr STEP 3 / 5'];head(L,'YOUR TEAM.\\n48 PEOPLE.',96,'Check the list. Untick anyone who shouldn’t get a gift. Names stay until a person asks to delete their details.',236,60)
row(L,320,63,'Priya Shah','VP Engineering · priya.shah@…',17,'Leadership',92,tw=190)
row(L,395,63,'Marco Ruiz','Engineering Manager · marco@…',17,'Manager',80,tw=200)
row(L,470,63,'Dana Lee','Designer · dana.lee@…',17,'Team',60,tw=220)
card(L,28,545,334,97,warn=True);L.append('X 44 557 257 18 L P6 14 %s 0 17.5 - | 3 people can’t get a gift yet'%INK);L.append('X 44 579 240 51 L P4 12 %s 0 16.8 - | Missing email, a work address Internet Identity can’t verify, or opted out of Gifty email'%INK);pill(L,28+285,580,33,26,'Fix',True)
btn(L,714,'Continue');S['C03']=('MULTIPLE GIFTS',{'Continue':'next','Fix':'toast:Fix missing emails (not in this prototype)'},L)
L=['# C04 h=858','hdr STEP 4 / 5'];head(L,'SET GIFT LEVELS.',48,'Match job titles to a gift amount. Change anyone individually later.',188,40)
row(L,252,71,'Leadership','VP, Director, C-level · 6 people',17,'$250',47,tw=230,dark=True)
row(L,335,71,'Managers','Manager, Lead · 12 people',17,'$150',44,tw=230,dark=True)
row(L,418,71,'Everyone else','30 people',17,'$100',44,tw=230,dark=True)
card(L,28,501,334,42);L.append('X 44 513 302 18 L P6 14 %s 0 17.5 - | + Add a level'%INK)
L.append('X 28 555 334 51 L P4 12 %s 0 16.8 - | One occasion for everyone. Each level can have its own message, encrypted in your browser, and an optional claim date.'%MU)
btn(L,730,'Continue');S['C04']=('MULTIPLE GIFTS',{'Continue':'next'},L)
L=['# C05 h=853','hdr STEP 5 / 5'];head(L,'REVIEW\\n48 GIFTS.',96,'Each gift opens only once it is fully funded. Nobody sees or is emailed about a gift before then.',236,60)
row(L,320,71,'48 gifts · $6,300 in Bitcoin','From “Acme, Inc.” · Holidays',17,tw=300)
row(L,403,71,'Fees','Shown live from the canister at funding',17,'Live',48,tw=230)
row(L,486,80,'Accounting export','CSV, QuickBooks or Xero · Per-person value at funding',34,'Set up',55,dark=True,tw=215)
L.append('X 28 578 334 51 L P4 12 %s 0 16.8 - | Gifts to employees are usually treated as taxable pay. Your payroll team reports them; Gifty gives you a per-person export.'%MU)
btn(L,725,'Choose how to send');S['C05']=('MULTIPLE GIFTS',{'Choose how to send':'next'},L)
L=['# C05b h=851','hdr STEP 5 / 5'];head(L,'HOW SHOULD\\nTHEY ARRIVE?',96,'Pick before you pay. You can change from sharing yourself to Gifty later, until a gift is opened.',236,60)
row(L,320,88,'Send these gifts through Gifty','Gifty emails each person. Skips anyone who opted out.',34,'Email',58,tw=215)
row(L,420,88,'Share the links yourself','Get a list of links. Gifty sends no email and no reminders.',34,tw=290)
card(L,28,520,334,107);L.append('X 44 536 302 54 L P4 12 %s 0 16.8 - | I ask Gifty to email these gift links, including my messages, to each person on my behalf.'%INK);L.append('X 44 594 302 17 L P4 12 %s 0 16.8 - | Tick to confirm. Needed for the Gifty route.'%MU)
btn(L,723,'Fund 48 gifts');S['C05b']=('MULTIPLE GIFTS',{'Fund 48 gifts':'next'},L)
L=['# C06 h=844','hdr'];head(L,'YOUR BATCH.\\n48 GIFTS.',96,'Names and status. Each updates as people act.',236,20)
row(L,276,63,'Priya','Holidays · Opened',17,'Opened',73,tw=200)
row(L,351,63,'Marco','Holidays · Not shared yet',17,'Not shared yet',117,tw=160)
row(L,426,63,'Dana','Holidays · Waiting for funding',17,'Waiting',72,tw=200)
card(L,28,501,334,80,warn=True);L.append('X 44 513 232 18 L P6 14 %s 0 17.5 - | 2 gifts need a top-up'%INK);L.append('X 44 535 215 34 L P4 12 %s 0 16.8 - | Short by 0.00060 BTC in total. Top up by Jan 15 or they go back to you.'%INK);pill(L,28+260,528,58,26,'Top up',True)
btn(L,713,'Export per-person values');S['C06']=('MULTIPLE GIFTS',{'Export per-person values':'toast:Per-person export (concept)'},L)
out='/* generated by tools/corp_gen.py: corporate flow, concept (outside MVP and CO-003) */\n'
for k,(t,a,L) in S.items():
    out+='FIGDATA.%s={title:%s,acts:%s,lines:%s};\n'%(k,json.dumps(t),json.dumps({x:('next' if v=='next' else v) for x,v in a.items()}),json.dumps('\n'.join(L)))
open('src/corp.js','w').write(out)
