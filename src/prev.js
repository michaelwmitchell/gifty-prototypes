/* Preview screens (P03a-d) as real overlays on top of S03.
   Mobile: bottom sheet (handle, slides up) over S03.  Tablet/desktop: long scrollable modal card over S03, exact Figma geometry
   (card 770 @ x32 / 1040 @ x120, y48, radius 28, scrim #000 45%).  Content is generated from Figma measurements (desktop: all four
   variants; tablet: variant a measured, b-d use the same section deltas). */
var PV_D={W:1040,cx:120,p:36.4,tw:967.2,hh:702,fe:16,
 g:[36.4,32,74,45],cl:[951.6,28.6,52],eb:[340.6,24],hd:[369.2,201,72.8,67],sb:[582.4,26,18,26.1],
 vd:{x:36.7,y:626.6,w:228,h:46.8,tx:86.1,ty:638.3,tw:146,ix:54.9,iy:639.6,is:20.8,fs:14},
 gc:{y:734,h:228.8,pad:23.4,aw:135.2,ah:182,no:36.4,tg:[802.8,23.4,141,30],fr:[182,65],fs:16,am:[182,83.2,181,90,60],us:[369,134.1],bt:[182,158.6,14],st:[182,182]},
 nt:{h:164,e:[39.3,33.8],b:[39.3,65],s:[39.3,112],bs:18,gap:32},
 gl:{gap:64,h2o:28,h2h:96,h2fs:52,h2lh:47.8,subo:140,vc:199,subfs:16,subh:23,car:223},
 vc:{h:390,e:28.6,am:[52,258,84],dl:127.4,bt:156,us:[293,98.9],dot:[932.1,179.3],ry:326.1,rx:[28.6,91.8,155,218.2],rw:57.2,pil:[317,36.4],sr:359.4,ch:[178.4,909.2,128]},
 uk:{h:195,t:54.6,pb:137.8,bar:[104,296.4,10]},
 sl:{h:390,eb:28.6,dt:52,bx:[129.8,217,78,14],bn:[137.8],bl:[182],mt:228.8,ah:275.6,aft:275.6,ab:304,at:327.6},
 gap2:20,gapL:84,ln:{w:391.7,h:346,step:407.3,art:[13,13,365.7,182],glow:[58.5,13,274.7,182],pc:[167.2,75.4,57.2],pi:[184.1,91,26],ch:[26,26,85,31.2],cx:9.2,cy:6.5,du:[344.7,169],ti:[20.8,215,350.1],ds:[20.8,246,350.1],pk:[20.8,304,180]},
 lhdr:{sub:83,cta:33},cta:{h:72.8,gap:16},rdy:92,ban:{h:[52.4,60],gap:20},ac:{w:474.1,h:180.2,x2:492.8,dy:196.2,tl:[20.8,20.8,52],ic:[32.5,32.5,28.6],lk:[432.5,23.4,20.8],ti:[20.8,91],ds:[20.8,122.2]},
 ft:{g:68,u:70,d:51,end:25},fsz:16,bm:14};
var PV_T={W:770,cx:32,p:35,tw:700,hh:675,fe:14,
 g:[35,30,72,45],cl:[685,28,50],eb:[327.5,21],hd:[355,192,70,64.4],sb:[560,26,18,26.1],
 vd:{x:34.3,y:602.5,w:231.5,h:45,tx:81.8,ty:613.8,tw:164,ix:52.3,iy:614.5,is:20,fs:16},
 gc:{y:707,h:220,pad:22.5,aw:130,ah:175,no:35,tg:[536.5,22.5,141,30],fr:[175,62.5],fs:14,am:[175,80,173,87,58],us:[356,128.9],bt:[175,152.5,18],st:[175,175]},
 nt:{h:157.5,e:[30,32.5],b:[30,62.5],s:[30,107.5],bs:18,gap:32},
 gl:{gap:64,h2o:29,h2h:92,h2fs:50,h2lh:46,subo:137,vc:192,subfs:16,subh:46,car:219},
 vc:{h:375,e:27.5,am:[50,256,84],dl:122.5,bt:150,us:[292,97],dot:[665.5,172],ry:313.3,rx:[27.5,88.5,149.5,210.5],rw:55,pil:[304.5,36.4],sr:345.5,ch:[170,645,125]},
 uk:{h:187.5,t:52.5,pb:132.5,bar:[100,208.3,10]},
 sl:{h:375,eb:27.5,dt:50,bx:[125,155,75,12],bn:[132],bl:[175],mt:220,ah:265,aft:265,ab:292,at:316},
 gap2:20,gapL:80,ln:{w:312.5,h:347.5,step:327.5,art:[12.5,12.5,287.5,175],glow:[40,12.5,232,175],pc:[127.7,72,57],pi:[144,87.5,26],ch:[25,25,82,30],cx:9,cy:6,du:[266,161.5],ti:[20,207.5,272.5],ds:[20,238.5,272.5],pk:[20,307.5,178]},
 lhdr:{sub:82,cta:32.5},cta:{h:70,gap:16},rdy:92,ban:{h:[48,56],gap:20},ac:{w:344.2,h:173.5,x2:357.1,dy:189.5,tl:[20,20,50],ic:[31,31,28],lk:[303.4,22,20.8],ti:[20,87.5],ds:[20,117.5]},
 ft:{g:64,u:56,d:48,end:25},fsz:16,bm:14};
function pvLines(v,M,live){var r5=v.charAt(0)==='5',w5=v.charAt(1),dn=r5&&(w5==='a'||w5==='b'),sealed=v==='b'||v==='d',les=v==='a'||v==='b',claim=v==='c'||r5,L=[],W=M.W,p=M.p,tw=M.tw,y;
 function B(x,y,w,h,e){L.push('B '+x+' '+y+' '+w+' '+h+(e?' '+e:''))}
 function T(x,y,w,h,al,f,fs,c,ls,lh,s,u){L.push('X '+x+' '+y+' '+w+' '+h+' '+al+' '+f+' '+fs+' '+c+' '+(ls||0)+' '+(lh||0)+' '+(u?'u':'-')+' | '+s)}
 function V(x,y,w,h,n,c){L.push('V '+x+' '+y+' '+w+' '+h+' '+n+' '+(c||'#141210'))}
 var SH1='d=0,7.8,20.8,-2.6,#000000/0.1',SH2='d=0,15.6,39,-5.2,#000000/0.2',SH3='d=0,13,36.4,-5.2,#000000/0.1';
 var hits=[],MU='#62594f',IN='#141210',CR='#fbf7ee',fe=M.fe,sfs=M.fsz;
 /* hero */
 if(!live)B(0,0,W,M.hh,'g=#14120f/0.3@0,#14120f/0.2@0.4,#14120f/0.9@1');
 T(M.g[0],M.g[1],M.g[2],M.g[3],'L','P7',30,CR,0,0,'gifty');
 B(M.cl[0],M.cl[1],M.cl[2],M.cl[2],'c=#fbf7ee r=9999 '+SH1);
 if(live){var mc=M.cl[0]+M.cl[2]/2,mt=M.cl[1]+M.cl[2]/2;[-6,0,6].forEach(function(o){B(mc-10,mt+o-1.25,20,2.5,'c=#141210 r=2')});hits.push([M.cl[0],M.cl[1],M.cl[2],M.cl[2],'menu'])}
 else{V(M.cl[0]+M.cl[2]/2-8,M.cl[1]+M.cl[2]/2-8,16,16,'close');hits.push([M.cl[0],M.cl[1],M.cl[2],M.cl[2],'pclose'])}
 if(r5&&w5!=='a'){var pt=w5==='d'?'READY TO CLAIM':'UNSEALED · SEP 24, 2027',pw=w5==='d'?160:221;B(p-1,M.eb[0]-47.5,pw,33,'c=#ffd000 r=999');T(p+13,M.eb[0]-40,pw-20,21,'L','P6',14,IN,1.1,0,pt)}
 T(p,M.eb[0],364,M.eb[1],'L','P5',fe,CR,1.4,0,'FOR YOUR BIRTHDAY · FROM UNCLE CHIP');
 T(p,M.hd[0],tw,M.hd[1],'L','OB',M.hd[2],CR,0,M.hd[3],'HAPPY\\nBIRTHDAY,\\nJAMIE!');
 T(p,M.sb[0],tw,M.sb[1],'L','P4',M.sb[2],CR,0,M.sb[3],r5?{a:'Lessons done. It\'s yours to claim.',b:'Lessons done. Matured and unsealed.',c:'Matured and unsealed. It’s yours to claim.',d:'Ready to claim, whenever you like.'}[w5]:'Uncle Chip sent you $100 of Bitcoin.');
 var vd=M.vd;B(vd.x,vd.y,vd.w,vd.h,'r=999 l=#fbf7ee/1.6');V(vd.ix,vd.iy,vd.is,vd.is,'play',CR);T(vd.tx,vd.ty,vd.tw,21,'L','P5',vd.fs,CR,0,0,'Gifty welcome video');
 hits.push([vd.x,vd.y,vd.w,vd.h,'toast:The welcome video plays in the real app.']);
 /* gift card */
 var g=M.gc;y=g.y;B(p,y,tw,g.h,'c=#fbf7ee r=24 '+SH2);
 B(p+g.pad,y+g.pad,g.aw,g.ah,'c=#141210 r=20.8');T(p+g.no,y+g.no,50,21,'L','P5',14,CR,0,0,'No. 01');
 var bs=g.aw*0.41;V(p+g.pad+(g.aw-bs)/2,y+g.pad+g.ah*0.3,bs,bs,'BTC');T(p+g.no,y+g.pad+g.ah-34,60,21,'L','P6',14,CR,0,0,'Bitcoin');
 B(p+g.tg[0],y+g.tg[1],g.tg[2],g.tg[3],'c=#ffd000 r=999');T(p+g.tg[0]+12,y+g.tg[1]+4.5,g.tg[2]-22,21,'L','P6',14,IN,0,0,'Happy birthday!');
 T(p+g.fr[0],y+g.fr[1]-1,200,24,'L','P5',g.fs,MU,1.4,0,'FROM UNCLE CHIP');
 T(p+g.am[0],y+g.am[1],g.am[2],g.am[3],'L','P7',g.am[4],IN,0,0,'$100');
 T(p+g.us[0],y+g.us[1],40,21,'L','P6',14,IN,0,0,'USD');
 T(p+g.bt[0],y+g.bt[1],160,24,'L','P4',g.bt[2],MU,0,0,'0.001205 BTC');T(p+g.st[0],y+g.st[1],240,20,'L','P4',14,MU,0,19.6,'120,500 sat at today\'s rate');
 y+=g.h+M.nt.gap;
 if(claim){B(p,y,tw,M.cta.h,'c=#141210 r=36.4 '+SH1);T(p,y+M.cta.h/2-15,tw,30,'C','P6',20,CR,0,0,r5?'Claim your ≈$100':'Claim your $100');hits.push([p,y,tw,M.cta.h,live?'next':'toast:Claiming is disabled in a preview.']);y+=M.cta.h+(M.W>900?36:M.nt.gap)}
 var n=M.nt;B(p,y,tw,n.h,'c=#fbf7ee r=24 '+SH3);T(p+n.e[0],y+n.e[1],tw-60,24,'L','P5',fe,MU,1.4,0,'A NOTE FROM UNCLE CHIP');
 T(p+n.b[0],y+n.b[1],tw-60,26,'L','P4',n.bs,IN,0,26.1,'Happy birthday, Jamie! Hope this one kicks off something big.');T(p+n.s[0],y+n.s[1],120,20,'L','P6',16,IN,0,20,'Uncle Chip');
 y+=n.h;var noteEnd=y;
 function sec(y,e,h2,sub){T(p,y,tw,24,'L','P5',fe,IN,1.4,0,e);T(p,y+M.gl.h2o,tw,M.gl.h2h,'L','OB',M.gl.h2fs,IN,0,M.gl.h2lh,h2);T(p,y+M.gl.subo,tw,M.gl.subh,'L','P4',M.gl.subfs,IN,0,23.2,sub)}
 y+=M.gl.gap;var gy=y;sec(y,'YOUR GIFT, AT A GLANCE','THE NUMBERS\\nWORTH WATCHING.','What your gift is worth right now. The value moves with the price of Bitcoin.');
 y=gy+M.gl.vc;var c=M.vc,iw=tw-2*c.e;
 B(p,y,tw,c.h,'c=#fbf7ee r=24 '+SH2);T(p+c.e,y+c.e,200,24,'L','P5',fe,MU,1.4,0,'YOUR GIFT VALUE');T(p+c.e,y+c.am[0],c.am[1],c.am[2],'L','P7',56,IN,0,0,'$100.00');
 T(p+c.e,y+c.dl,100,21,'L','P6',14,'#2f6b47',0,0,'▲ 2.4% today');T(p+c.bt,y+c.dl,200,20,'L','P4',14,MU,0,19.6,'0.001205 BTC · 120,500 sat');T(p+c.us[0],y+c.us[1],40,21,'L','P6',14,IN,0,0,'USD');
 V(p+c.e,y+c.ch[0],c.ch[1],c.ch[2],'Chart_·_area','#000');V(p+c.e,y+c.ch[0],c.ch[1],c.ch[2]*0.9,'Chart_·_line','#000');
 B(p+c.dot[0],y+c.dot[1],13,13,'c=#141210 r=9999 l=#fbf7ee/2.6');
 ['24H','7D','1M','1Y'].forEach(function(t,i){var on=t==='1Y';if(on)B(p+c.rx[i],y+c.pil[0],c.rw,c.pil[1],'c=#141210 r=999');T(p+c.rx[i],y+c.ry,c.rw,20,'C','P6',16,on?CR:MU,0,20,t)});
 T(p+c.e,y+c.sr,260,21,'L','P5',14,MU,0,0,'Data provided by CoinGecko');
 y+=c.h+M.gap2;
 function bars(y0){var b=M.uk.bar,w=b[1],i;for(i=0;i<3;i++)B(p+M.vc.e+i*(w+b[2]),y0,w,6,'c=#efe9dc r=3')}
 if(sealed){var s=M.sl,ch=v==='b'?s.h:s.ah;B(p,y,tw,ch,'c=#fbf7ee r=24 '+SH1);T(p+s.eb,y+s.eb,200,24,'L','P5',fe,MU,1.4,0,'SEALED UNTIL');T(p+s.eb,y+s.dt,300,50,'L','OB',52,IN,0,47.8,'Sep 24, 2027');
  [['364','DAYS'],['23','HRS'],['59','MIN'],['59','SEC']].forEach(function(q,i){var bx=p+s.eb+i*(s.bx[1]+s.bx[3]);B(bx,y+s.bx[0],s.bx[1],s.bx[2],'c=#141210 r=15.6');T(bx,y+s.bn[0],s.bx[1],50,'C','OB',33.8,'#ffd000',0,0,q[0]);T(bx,y+s.bl[0],s.bx[1],21,'C','P5',14,CR,1.3,0,q[1])});
  T(p+s.eb,y+s.mt,320,20,'L','P6',16,IN,0,20,'Let it mature before you claim it.');
  if(v==='b'){T(p+s.eb,y+s.aft,300,24,'L','P5',fe,MU,1.4,0,'AND AFTER 3 SHORT LESSONS');bars(y+s.ab);T(p+s.eb,y+s.at,400,20,'L','P4',14,MU,0,19.6,'0 of 3 done. Uncle Chip picked these for you.')}
  y+=ch+M.gapL}
 else if(dn){var k=M.uk,bw=M.uk.bar[1];B(p,y,tw,k.h,'c=#fbf7ee r=24 '+SH1);T(p+M.vc.e,y+M.vc.e,200,24,'L','P5',fe,MU,1.4,0,'UNLOCKED');T(p+M.vc.e,y+k.t,400,25,'L','P6',20,IN,0,25,w5==='a'?'All 3 lessons done':'Matured and unsealed');for(var bi=0;bi<3;bi++)B(p+M.vc.e+bi*(bw+k.bar[2]),y+k.bar[0],bw,6,'c=#141210 r=3');T(p+M.vc.e,y+k.pb,460,20,'L','P4',14,MU,0,19.6,w5==='a'?'3 of 3 done. It\'s yours to claim.':'Matured Sep 24, 2027. 3 of 3 lessons done.');y+=k.h+M.gapL}
 else if(les){var k=M.uk;B(p,y,tw,k.h,'c=#fbf7ee r=24 '+SH1);T(p+M.vc.e,y+M.vc.e,200,24,'L','P5',fe,MU,1.4,0,'WHEN IT UNLOCKS');T(p+M.vc.e,y+k.t,300,25,'L','P6',20,IN,0,25,'After 3 short lessons');bars(y+k.bar[0]);T(p+M.vc.e,y+k.pb,420,20,'L','P4',14,MU,0,19.6,'0 of 3 done. Uncle Chip picked these for you.');y+=k.h+M.gapL}
 else y+=M.gapL-M.gap2;
 /* lessons */
 if(dn)sec(y,'LEARN & UNLOCK',w5==='a'?'YOU FINISHED\\nALL THREE!':'LESSONS DONE.\\nGIFT UNSEALED.',w5==='a'?'Rewatch any of them whenever you like.':'Your gift reached its maturation date and is now unsealed. Tap Claim whenever you’re ready.');
 else if(les)sec(y,'LEARN & UNLOCK','THREE SHORT LESSONS BEFORE YOUR GIFT UNLOCKS.','Each takes a few minutes. Finish all three and you\'re ready to claim it, spend it or pass it on.');
 else sec(y,'CRYPTO 101','BUILD YOUR\\nKNOWLEDGE.','From how Bitcoin works to what you can do with yours. Short lessons, watch any, anytime.');
 var ly=y+M.gl.car,ln=M.ln,i,lessons=[['Lesson 01','4:10','What is bitcoin, really?','A plain-English look at what you now own.'],['Lesson 02','3:45','Why only 21 million exist','Why a fixed supply matters, in a few minutes.'],['Lesson 03','5:02','Keys, not accounts','How holding bitcoin works, and how to keep it safe.']];
 for(i=0;i<3;i++){var q=lessons[i],x=p+i*ln.step;if(x>=W)break;
  B(x,ly,ln.w,ln.h,'c=#fbf7ee r=24 '+SH1);B(x+ln.art[0],ly+ln.art[1],ln.art[2],ln.art[3],'c=#141210 r=20.8');B(x+ln.glow[0],ly+ln.glow[1],ln.glow[2],ln.glow[3],'c=rgba(255,208,0,.14) r=9999');
  B(x+ln.pc[0],ly+ln.pc[1],ln.pc[2],ln.pc[2],'c=#ffd000 r=9999');V(x+ln.pi[0],ly+ln.pi[1],ln.pi[2],ln.pi[2],'play');
  B(x+ln.ch[0],ly+ln.ch[1],ln.ch[2],ln.ch[3],'c=#fbf7ee r=999');T(x+ln.ch[0]+ln.cx,ly+ln.ch[1]+ln.cy,ln.ch[2]-14,21,'L','P6',14,IN,0,0,q[0]);
  T(x+ln.du[0],ly+ln.du[1],30,18,'L','P4',12,CR,0,0,q[1]);T(x+ln.ti[0],ly+ln.ti[1],ln.ti[2],23,'L','P6',18,IN,0,23.4,q[2]);T(x+ln.ds[0],ly+ln.ds[1],ln.ds[2],40,'L','P4',14,MU,0,19.6,q[3]);
  T(x+ln.pk[0],ly+ln.pk[1],ln.pk[2],21,'L','P5',14,dn?'#2f6b47':MU,1.3,0,dn?'DONE':les?'PICKED BY UNCLE CHIP':'RECOMMENDED');
  hits.push([x,ly,ln.w,ln.h,'lesson:'+(i+1)])}
 y=ly+ln.h+M.lhdr.cta;
 if(les){B(p,y,tw,M.cta.h,'c=#141210 r=36.4 '+SH1);T(p,y+M.cta.h/2-15,tw,30,'C','P6',20,CR,0,0,'Start lesson 1');hits.push([p,y,tw,M.cta.h,live?'goid:R04':'lesson:1']);y+=M.cta.h+M.cta.gap}
 B(p,y,tw,M.cta.h,'r=36.4 l=#141210/2');T(p,y+M.cta.h/2-15,tw,30,'C','P6',20,IN,0,0,'View all lessons');hits.push([p,y,tw,M.cta.h,live?'goid:R06c':'toast:All lessons open in the real app.']);
 y+=M.cta.h+M.rdy;
 sec(y,"WHEN YOU'RE READY",'WHAT YOU CAN\\nDO WITH IT.','');L.pop();
 var by=y+M.gl.subo,two=claim||v==='b'||v==='d'&&false,bh=(claim||v==='b')?M.ban.h[1]:M.ban.h[0];
 B(p,by,tw,bh,'c=#faf0d1 r=13');B(p+12,by+(bh-36.4)/2,36.4,36.4,'r=9999 l=#141210/2');V(p+21,by+(bh-18)/2,18,18,claim?'tick':'lock');
 if(claim){T(p+60.4,by+8,tw-80,22,'L','P5',16,IN,0,22.4,dn?'Unlocked':"It's yours");T(p+60.4,by+30,tw-80,22,'L','P4',16,MU,0,22.4,'Choose what to do with it.')}
 else if(v==='b'){T(p+60.4,by+8,tw-80,22,'L','P5',16,IN,0,22.4,'Unlocks Sep 24, 2027');T(p+60.4,by+30,tw-80,22,'L','P4',16,MU,0,22.4,'after your 3 lessons')}
 else if(v==='d')T(p+60.4,by+(bh-22)/2+1,tw-80,22,'L','P5',16,IN,0,22.4,'Unlocks Sep 24, 2027');
 else T(p+60.4,by+(bh-22)/2+1,tw-80,22,'L','P5',16,IN,0,22.4,'Unlocks when you finish your 3 lessons');
 y=by+bh+M.ban.gap;var a=M.ac,cards=[['Re-gift','Pass it on to someone you care about.','regift'],['Transfer to exchange','Move it to an exchange you use.','transfer'],['Claim','Move it into your balance.','claim'],['Spend','Use it at partner stores.','spend'],['Stake','For assets that support it.','stake'],['Plan','Map out what this gift could mean for you.','plan']];
 cards.forEach(function(c,i){var x=p-0.7+(i%2)*a.x2,yy=y+Math.floor(i/2)*a.dy,soon=claim?i>=3:false,locked=!claim,dim=locked||soon;
  B(x,yy,a.w,a.h,'c=#fbf7ee r=24 '+SH1+(dim?' o=0.6':''));B(x+a.tl[0],yy+a.tl[1],a.tl[2],a.tl[2],'c=#ffd000 r=15.6'+(dim?' o=0.6':''));V(x+a.ic[0],yy+a.ic[1],a.ic[2],a.ic[2],'act_'+c[2]);
  if(locked)V(x+a.lk[0],yy+a.lk[1],a.lk[2],a.lk[2],'lock','#6e6459');
  if(soon){B(x+a.w-80,yy+22,60,26,'c=rgba(20,18,16,.1) r=999');T(x+a.w-80,yy+25,60,20,'C','P5',12,'#4d463e',0,0,'Soon')}
  T(x+a.ti[0],yy+a.ti[1],a.w-40,20,'L','P6',16,IN,0,20,c[0]);T(x+a.ds[0],yy+a.ds[1],a.w-40,20,'L','P4',14,MU,0,19.6,c[1]);
  if(!dim)hits.push([x,yy,a.w,a.h,live?(i===2?'next':i===0?'tosend':'toast:'+c[0].replace(/ /g,'_')+'_is_coming_soon.'):i===2?'toast:Claiming is disabled in a preview.':'toast:'+c[0].replace(/ /g,'_')+'_is_not_part_of_this_preview.'])});
 y+=3*a.dy-(a.dy-a.h)+M.ft.g;
 T(p,y,tw,46,'C','P7',16,IN,0,23.2,'New to this? \\n{P4 16 #141210}The {P6 16 #141210}Gifty welcome video{P4 16 #141210} covers it in two minutes.');
 T(p,y+M.ft.u,tw,22,'C','P4',16,'#14120f',0,22.4,'Uncle Chip via Gifty · app.giftylabs.io');
 T(p,y+M.ft.u+M.ft.d,tw,24,'C','P6',16,IN,0,0,'Delete my details',1);hits.push([p+tw/2-90,y+M.ft.u+M.ft.d-8,180,40,'goid:D02']);
 return {lines:L.join('\n'),hits:hits,h:Math.ceil(y+M.ft.u+M.ft.d+24+M.ft.end),ne:noteEnd}}
function pvWide(v){var Wp=K>1.27?1280:834,M=Wp===1280?PV_D:PV_T,r=pvLines(v,M),gk='PVW'+v+(Wp===1280?'D':'T'),bd=s03(),s={K:K,CW:CW,SW:SW,B:B,W:WIDE},o;
 FIGDATA[gk]={title:'',acts:{},nochrome:1,hits:r.hits,lines:'# '+gk+' h='+r.h+'\n'+r.lines};
 K=1;CW=390;SW=Wp;B=0;WIDE=false;
 try{o=figScreen(gk)()}finally{K=s.K;CW=s.CW;SW=s.SW;B=s.B;WIDE=s.W}
 var fh=r.h+96,bg=(typeof heroBG==='function'&&heroBG())||'',hero=bg?'background:url(&quot;'+bg+'&quot;) center/cover':(typeof heroFB==='function'?heroFB():'background:#5b4a3a');
 var fr='<div style="position:absolute;left:'+(-s.B)+'px;top:0;width:'+Wp+'px;height:'+fh+'px;transform:scale('+(1/s.K)+');transform-origin:0 0">'
  +'<div class="pscrim" data-act="pclose" style="position:absolute;left:0;top:0;width:'+Wp+'px;height:'+fh+'px;background:rgba(0,0,0,.45)"></div>'
  +'<div class="psheet" style="position:absolute;left:'+M.cx+'px;top:48px;width:'+M.W+'px;height:'+r.h+'px;border-radius:28px;overflow:hidden;background:#ffd000;box-shadow:0 12px 40px rgba(0,0,0,.3)"><div style="position:absolute;left:0;top:0;width:'+M.W+'px;height:'+M.hh+'px;'+hero+'"></div>'+o.html+'</div></div>';
 var h=Math.ceil(fh/s.K),bh=Math.max(h,bd.h);
 return {h:bh,html:'<div style="position:absolute;left:0;top:0;width:100%;height:'+bh+'px;background:#ffd000"></div><div style="position:absolute;left:0;top:0;width:100%;pointer-events:none">'+bd.html+'</div>'+fr.replace('height:'+fh+'px;transform','height:'+fh+'px;transform')}}
function pvMobile(v){var bd=s03(),m=figScreen('P03'+v)(),T0=44,h=T0+m.h;
 return {h:h,html:'<div style="position:absolute;left:0;top:0;width:390px;height:'+h+'px;background:#ffd000"></div><div style="position:absolute;left:0;top:0;width:390px;pointer-events:none">'+bd.html+'</div>'
  +'<div class="pscrim" data-act="pclose" style="position:absolute;left:0;top:0;width:390px;height:'+h+'px;background:rgba(0,0,0,.45)"></div>'
  +'<div class="psheet" style="position:absolute;left:0;top:'+T0+'px;width:390px;height:'+m.h+'px;border-radius:28px 28px 0 0;overflow:hidden;background:#ffd000;box-shadow:0 -8px 40px rgba(0,0,0,.35)">'+m.html+'<div style="position:absolute;left:175px;top:8px;width:40px;height:5px;border-radius:3px;background:rgba(251,247,238,.8);z-index:5;pointer-events:none"></div></div>'}}
function prevFn(v){return function(){return WIDE?pvWide(v):pvMobile(v)}}
function prevHero(){if(!WIDE)return {x:0,y:44,w:390,h:540,r:0};var Wp=K>1.27?1280:834,M=Wp===1280?PV_D:PV_T;return {x:M.cx/K-B,y:48/K,w:M.W/K,h:M.hh/K,r:28/K,cw:SW}}

/* Receive R03 family on tablet/desktop: full page from the same Figma measurements as the preview modal
   (Figma 1764:3422 / 1764:1802 / 1764:2012 / 1764:2182 tablet, 1764:3744 / 3940 / 4150 / 4320 desktop: content x 67 / 156.4). */
function recvWide(v){var Wp=K>1.27?1280:834,M=Wp===1280?PV_D:PV_T,r=v==='r2'?r2Lines(M):pvLines(v,M,1),gk='RVW'+v+(Wp===1280?'D':'T'),s={K:K,CW:CW,SW:SW,B:B,W:WIDE},o;
 FIGDATA[gk]={title:'',acts:{},nochrome:1,hits:r.hits,lines:'# '+gk+' h='+r.h+'\n'+r.lines};
 K=1;CW=390;SW=M.W;B=0;WIDE=false;
 try{o=figScreen(gk)()}finally{K=s.K;CW=s.CW;SW=s.SW;B=s.B;WIDE=s.W}
 var bg=(typeof heroBG==='function'&&heroBG())||'',hero=bg?'background:url(&quot;'+bg+'&quot;) center/cover':(typeof heroFB==='function'?heroFB():'background:#5b4a3a');
 var fr='<div style="position:absolute;left:'+(-s.B)+'px;top:0;width:'+Wp+'px;height:'+r.h+'px;transform:scale('+(1/s.K)+');transform-origin:0 0;background:#ffd000">'
  +'<div style="position:absolute;left:0;top:0;width:'+Wp+'px;height:'+M.hh+'px;'+hero+'"></div>'
  +'<div style="position:absolute;left:0;top:0;width:'+Wp+'px;height:'+M.hh+'px;background:linear-gradient(180deg,rgba(20,18,15,.3) 0%,rgba(20,18,15,.2) 40%,rgba(20,18,15,.9) 100%)"></div>'
  +'<div style="position:absolute;left:'+M.cx+'px;top:0;width:'+M.W+'px;height:'+r.h+'px">'+o.html+'</div></div>';
 return {h:Math.ceil(r.h/s.K),html:fr}}
function recvHero(){if(!WIDE)return null;var Wp=K>1.27?1280:834,M=Wp===1280?PV_D:PV_T;return {x:-B,y:0,w:Wp/K,h:M.hh/K,r:0,cw:SW}}
function recvFn(v,key){var base=figScreen(key);return function(){return WIDE?recvWide(v):base()}}

/* R02 (gift preview with the identity steps) on tablet/desktop: the R03 top half, then the WHAT HAPPENS NEXT card. */
function r2Lines(M){var r=pvLines('a',M,1),a=r.lines.split('\n'),i=a.findIndex(function(l){return l.indexOf('YOUR GIFT, AT A GLANCE')>0}),L=a.slice(0,i),p=M.p,tw=M.tw,y=r.ne+M.nt.gap,IN='#141210',MU='#62594f',hits=r.hits.filter(function(h){return h[1]<r.ne});
 function B(x,y,w,h,e){L.push('B '+x+' '+y+' '+w+' '+h+(e?' '+e:''))}
 function T(x,y,w,h,al,f,fs,c,ls,lh,s){L.push('X '+x+' '+y+' '+w+' '+h+' '+al+' '+f+' '+fs+' '+c+' '+(ls||0)+' '+(lh||0)+' - | '+s)}
 var steps=[['Confirm it’s you','So we know your gift landed in the right hands. Your email is Gmail, so it’s quick: choose your Google account, then tap Allow to share your email. Using a different email? Internet Identity opens instead. Make a passkey with Face ID or your fingerprint.',96],['Watch 3 short lessons','Uncle Chip picked them. A few minutes each.',48],['Claim it','It’s yours to keep, spend or pass on.',48]];
 var ch=36+30+steps.reduce(function(a,q){return a+q[2]+40},0);B(p,y,tw,ch,'c=#fbf7ee r=24 d=0,12,30,-4,#000000/0.2');T(p+28,y+28,300,21,'L','P5',14,MU,1.4,0,'WHAT HAPPENS NEXT');
 var sy=y+70;steps.forEach(function(q,k){B(p+28,sy,36,36,'c=#141210 r=9999');T(p+28,sy+7,36,22,'C','P6',16,'#fbf7ee',0,0,String(k+1));T(p+80,sy+4,tw-120,26,'L','P6',20,IN,0,26,q[0]);T(p+80,sy+36,tw-120,q[2],'L','P4',16,MU,0,24,q[1]);sy+=q[2]+40});
 y+=ch+M.nt.gap;B(p,y,tw,M.cta.h,'c=#141210 r=36.4');T(p,y+M.cta.h/2-15,tw,30,'C','P6',20,'#fbf7ee',0,0,'Open your gift');hits.push([p,y,tw,M.cta.h,'next']);y+=M.cta.h+24;
 T(p,y,tw,48,'C','P4',16,IN,0,24,'Just looking doesn’t open your gift or start any clock. Nothing changes until you tap {P6 16 #141210}Open your gift{P4 16 #141210}.');y+=72;
 T(p,y,tw,22,'C','P4',14,MU,0,0,'Uncle Chip via Gifty  ·  app.giftylabs.io');
 return {lines:L.join('\n'),hits:hits,h:Math.ceil(y+60)}}
