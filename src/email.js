  function emailScreen(o){return function(){var sc=CW/600,P="font-family:Poppins,sans-serif;",
    h='<div class="em" style="position:absolute;left:0;top:0;width:600px;transform:scale('+sc+');transform-origin:0 0;background:#f1efea;padding:20px 20px 24px;box-sizing:border-box;display:flex;flex-direction:column;gap:18px;color:#141210">'
    +'<div style="background:#fff;border:1px solid #7373cc;border-radius:12px;padding:12px 14px;font:11px Inter,sans-serif;color:#1a1a33;display:flex;flex-direction:column;gap:4px"><div style="font-weight:600;color:#1a1a4d">'+o.trigger+'</div><div>FROM  '+o.sender+' via Gifty &lt;gifts@gifts.giftylabs.io&gt;</div><div>TO  '+o.to+'</div><div>SUBJECT  '+o.subject+'</div><div>PREHEADER  '+o.pre+'</div></div>'
    +'<div style="background:#ffd000;border-radius:28px;padding:32px;display:flex;flex-direction:column;gap:18px;'+P+'">'
    +'<div style="font-weight:700;font-size:30px;letter-spacing:-1px">gifty</div>'
    +'<div style="font-family:Oswald,sans-serif;font-weight:700;font-size:44px;line-height:1;text-transform:uppercase">'+o.head+'</div>'
    +(o.note?'<div style="display:flex;flex-direction:column;gap:8px"><div style="font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#625a52">A note from '+o.sender+'</div><div style="font-size:18px;line-height:1.4">'+o.note+'</div></div>':'')
    +(o.lessons?'<div style="font-size:15px;line-height:1.4;opacity:.7">'+o.lessons+'</div>':'')
    +'<div style="font-size:13px;line-height:1.5">'+o.ret+'</div>'
    +'<div data-act="'+(o.act||'next')+'" style="background:#141210;color:#fbf7ee;border-radius:28px;padding:17px 0;text-align:center;font-weight:600;font-size:16px;cursor:pointer">'+o.btn+'</div>'
    +'<div style="font-size:13px;line-height:1.5">Or open this link: <span data-act="'+(o.act||'next')+'" style="text-decoration:underline;cursor:pointer">gifty.app/g/7Kq2xv</span></div>'
    +'<div style="font-size:13px;line-height:1.5">See your gift right away. You only sign in when you open it.</div>'
    +'<div style="font-size:13px;line-height:1.5">Not sure this is from '+o.sender+'? Check with them before you open it.</div></div>'
    +'<div style="'+P+'font-size:12px;line-height:1.5;color:#625a52;text-align:center">You received this email because '+o.sender+' used Gifty to send a gift to this address. Looking at your gift doesn’t open it or create an account.<br><span data-act="toast" data-id="Unsubscribe isn’t wired up in this prototype.">Stop emails about gifts sent to this address</span>  ·  <span data-act="toast" data-id="Delete my details isn’t wired up here.">Delete my details</span>  ·  <span data-act="toast" data-id="Report an issue isn’t wired up here.">Report an issue</span><br>[privacy address], quoting gift GFT-4821  ·  [postal address]</div></div>';
    var hh=Math.max(844,Math.round(o.h*sc));return {html:'<div style="position:absolute;left:0;top:0;width:'+CW+'px;height:'+hh+'px;background:#f1efea"></div>'+h,h:hh}}}
