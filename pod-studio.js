/* ---------- Podcast studio (team page) ---------- */
var POD_SEGS = [
  { k:'edu', name:'Herbal Education', moon:'🌑', phase:'New Moon', who:'Tatiana Dawn and Cat Green', col:'#5f8a83', what:'Herbal medicine education in Australia, with herbalists, growers, makers and teachers.', url:'https://www.theeldertree.org/herbal-education' },
  { k:'perma', name:'Permaculture Herbalism', moon:'🌓', phase:'Waxing Quarter', who:'Tonielle Christensen and Taj Scicluna', col:'#a4626c', what:'Bringing healing plants into our homes, gardens and communities through permaculture.', url:'https://www.theeldertree.org/permaculture-herbalism' },
  { k:'sacred', name:'Sacred Herbalism', moon:'🌕', phase:'Full Moon', who:'Stephanie Hazel', col:'#3b4a5e', what:'The spirit, ceremony and deep relationship between people and plants.', url:'https://www.theeldertree.org/sacred-herbalism' }
];
var POD_PAST = { k:'self', name:'Self Care with Herbs', who:'Jessyca Bosscha', col:'#c9a94a' };
var POD_TOOLS = [
  ['Make an episode', [
    ['🎛️','Spotify for Creators','Upload, schedule and publish episodes, and see our stats','https://creators.spotify.com/'],
    ['🎙️','Riverside','Record interviews. Book it in the Podcast calendar first: one interview at a time','https://riverside.fm/dashboard'],
    ['🎨','Canva','Make episode cover art','https://www.canva.com/'],
    ['▶️','YouTube Studio','Upload the video versions','https://studio.youtube.com/'],
    ['💛','The Elder Tree Trove','Post bonus content for supporters','https://www.patreon.com/TheElderTree']
  ]],
  ['Our documents', [
    ['📋','Interviewees list','Check before inviting, so we never double up','https://docs.google.com/document/d/17Z_s1oDMEnR3LSwtoDUD3PYhdZREf63mAK5hGoa7f5w/edit'],
    ['✉️','Guest invitation email','Fill in the guest\'s name, copy and paste into Gmail','https://hq.theeldertree.org/podcast-invitation.html'],
    ['🌱','Project plan','Growing the Podcast and the Trove','https://docs.google.com/document/d/1iXzVnZuNVyTHZtDZuNRZCuCWlgPWjuUEHJAWgH2LXGs/edit'],
    ['📊','Podcast overview','April 2025 snapshot','https://drive.google.com/file/d/1G1enxDixFD_MvBf-hIPCTHD-zCqbqkHV/view']
  ]],
  ['Where people listen', [
    ['🟢','Spotify','Our show page','https://open.spotify.com/show/7eyB8QtXojvQEbVGBmZHYC'],
    ['🍎','Apple Podcasts','Our show page','https://podcasts.apple.com/au/podcast/the-elder-tree-podcast/id1646328719'],
    ['📺','YouTube','@theeldertreeaustralia','https://www.youtube.com/@theeldertreeaustralia/podcasts'],
    ['🌳','Our website','theeldertree.org/podcast','https://www.theeldertree.org/podcast']
  ]]
];
var POD_QR = [
  ['issue05-spring-equinox-2026-podcast.jpg','Spring Equinox 2026','Issue 05'],
  ['issue04-winter-solstice-2026-podcast.jpg','Winter Solstice 2026','Issue 04'],
  ['issue03-autumn-equinox-2026-podcast.jpg','Autumn Equinox 2026','Issue 03'],
  ['issue02-summer-solstice-2025-podcast.jpg','Summer Solstice 2025','Issue 02'],
  ['issue01-spring-equinox-2025-podcast.jpg','Spring Equinox 2025','Issue 01']
];
function podQrCard(){
  return '<div class="card" style="margin-top:16px;border-top:6px solid #e8b04a"><div class="row-between" style="flex-wrap:wrap;gap:8px"><h2 style="margin:0">'+podFl()+'Quarterly reports</h2><button class="btn" data-podqr="1">Open all reports &rarr;</button></div>'+
    '<div class="small muted" style="margin-top:4px">Each season our podcast report is shared in the newsletter. Tap a page to see it full size and download it. <b>Next report:</b> Summer Solstice 2026, due early December.</div><div class="pod-ty">'+podFl(18)+'Thank you for keeping our whole community in the loop each season.</div>'+
    '<div class="pod-qrs">'+POD_QR.map(function(x,i){ return '<a class="pod-qrt" href="https://hq.theeldertree.org/'+x[0]+'" target="_blank" rel="noopener">'+(i===0?'<span class="new">LATEST</span>':'')+'<img loading="lazy" src="https://hq.theeldertree.org/'+x[0]+'" alt="'+esc(x[1])+' podcast report"><b>'+esc(x[1])+'</b><span class="small muted">'+esc(x[2])+' &middot; download</span></a>'; }).join('')+'</div></div>';
}
function podFl(n){ n=n||30; return (typeof FLOWER!=='undefined'&&FLOWER)?'<img src="'+FLOWER+'" alt="" class="pod-fl" style="width:'+n+'px;height:'+n+'px">':''; }
function podClearFlower(cb){
  if (window._flClear) { cb(window._flClear); return; }
  if (typeof FLOWER==='undefined' || !FLOWER) return;
  var im=new Image(); im.onload=function(){
    try{
      var W=im.naturalWidth,H=im.naturalHeight,c=document.createElement('canvas'); c.width=W; c.height=H;
      var x=c.getContext('2d'); x.drawImage(im,0,0); var d=x.getImageData(0,0,W,H), p=d.data;
      var bg=[p[0],p[1],p[2]], seen=new Uint8Array(W*H), st=[0,W-1,(H-1)*W,(H-1)*W+W-1];
      function dist(i){ var o=i*4; return Math.abs(p[o]-bg[0])+Math.abs(p[o+1]-bg[1])+Math.abs(p[o+2]-bg[2]); }
      while(st.length){ var i=st.pop(); if(seen[i]) continue; seen[i]=1; var dd=dist(i); if(dd>60) continue;
        p[i*4+3]= dd<28 ? 0 : Math.round(255*(dd-28)/32);
        var X=i%W, Y=(i-X)/W; if(X>0) st.push(i-1); if(X<W-1) st.push(i+1); if(Y>0) st.push(i-W); if(Y<H-1) st.push(i+W); }
      x.putImageData(d,0,0); window._flClear=c.toDataURL('image/png'); cb(window._flClear);
    }catch(e){}
  }; im.src=FLOWER;
}
function podSeg(t){
  t = String(t||'').toLowerCase();
  if (/sacred/.test(t)) return 'sacred';
  if (/permaculture/.test(t)) return 'perma';
  if (/self.?care/.test(t)) return 'self';
  if (/herbal educ/.test(t)) return 'edu';
  return 'other';
}
function podSegInfo(k){
  for (var i=0;i<POD_SEGS.length;i++) if (POD_SEGS[i].k===k) return POD_SEGS[i];
  if (k==='self') return POD_PAST;
  return { k:'other', name:'Specials', col:'#7a8088' };
}
function podDays(d){ var t=new Date(d).getTime(); if(!t) return ''; var n=Math.round((Date.now()-t)/86400000); return n<=0?'today':n===1?'yesterday':n+' days ago'; }
function podcastStudio(){
  var css = '<style>'+
    '.pod{margin-bottom:18px}'+
    '.pod-hero{background:linear-gradient(135deg,#3b4a5e 0%,#4a5662 55%,#5f8a83 100%);color:#f4f1ea;border-radius:18px;padding:26px 28px;display:flex;gap:24px;flex-wrap:wrap;align-items:center;position:relative;overflow:hidden}'+
    '.pod-hero:after{content:"";position:absolute;right:-30px;top:-40px;font-size:170px;opacity:.08}'+
    '.pod-hero h2{color:#fff;margin:4px 0 10px;font-size:1.7rem;line-height:1.2}'+
    '.pod-kick{letter-spacing:.12em;text-transform:uppercase;font-size:.78rem;opacity:.85}'+
    '.pod-l{flex:1 1 340px}.pod-r{flex:1 1 300px;display:grid;grid-template-columns:1fr 1fr;gap:10px}'+
    '.pod-stat{background:rgba(255,255,255,.1);border-radius:12px;padding:12px 14px}'+
    '.pod-stat b{display:block;font-size:1.6rem;color:#fff;font-weight:600}.pod-stat span{font-size:.85rem;opacity:.85}'+
    '.pod-listen{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}'+
    '.pod-listen a{background:#f4f1ea;color:#3b4a5e;text-decoration:none;border-radius:999px;padding:7px 14px;font-size:.9rem;font-weight:600;transition:transform .15s}'+
    '.pod-listen a:hover{transform:translateY(-2px)}'+
    '.pod-latest{margin-top:14px;font-size:.92rem;opacity:.95}.pod-latest a{color:#fff}'+
    '.pod-2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;margin-top:16px}'+
    '@media(max-width:820px){.pod-2{grid-template-columns:1fr}.pod-hero{padding:20px}}'+
    '.pod-seg{display:flex;gap:12px;align-items:flex-start;border:1px solid #e3e1da;border-left:6px solid var(--c);border-radius:12px;padding:12px 14px;margin:8px 0;cursor:pointer;background:#fff;transition:box-shadow .15s,transform .15s;text-align:left;width:100%;font:inherit;color:inherit}'+
    '.pod-seg:hover,.pod-seg.on{box-shadow:0 4px 14px rgba(0,0,0,.08);transform:translateY(-1px)}'+
    '.pod-seg.on{background:#f6f4ee}'+
    '.pod-seg .m{font-size:1.8rem;line-height:1}.pod-seg .n{font-weight:600;color:var(--c)}'+
    '.pod-seg img{width:84px;height:84px;border-radius:8px;object-fit:cover;margin-left:auto;flex:none}'+
    '.pod-chips{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}'+
    '.pod-chip{border:1px solid #d9d6cc;background:#fff;border-radius:999px;padding:5px 12px;cursor:pointer;font:inherit;font-size:.9rem}'+
    '.pod-chip.on{background:var(--c,#4a5662);border-color:var(--c,#4a5662);color:#fff}'+
    '.pod-wall{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}'+
    '.pod-ep{position:relative;display:block;border-radius:10px;overflow:hidden;text-decoration:none;color:inherit;background:#f6f4ee;transition:transform .18s,box-shadow .18s}'+
    '.pod-ep:hover{transform:translateY(-3px) scale(1.02);box-shadow:0 8px 20px rgba(0,0,0,.15)}'+
    '.pod-ep img{width:100%;aspect-ratio:1/1;object-fit:cover;display:block}'+
    '.pod-ep .cap{padding:7px 9px;font-size:.82rem;line-height:1.3}'+
    '.pod-ep .tag{position:absolute;top:8px;left:8px;background:var(--c);color:#fff;font-size:.7rem;border-radius:999px;padding:2px 8px}'+
    '.pod-ep .new{position:absolute;top:8px;right:8px;background:#e8b04a;color:#3b2f10;font-size:.7rem;font-weight:700;border-radius:999px;padding:2px 8px}'+
    '.pod-tools{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px}'+
    '.pod-tool{display:flex;gap:10px;align-items:flex-start;border:1px solid #e3e1da;border-radius:12px;padding:10px 12px;text-decoration:none;color:inherit;background:#fff;transition:background .15s,transform .15s}'+
    '.pod-tool:hover{background:#f6f4ee;transform:translateY(-2px)}.pod-tool .i{font-size:1.4rem}.pod-tool b{display:block}'+
    '.pod-book{display:flex;gap:14px;align-items:center;justify-content:space-between;flex-wrap:wrap;background:#fbf3df;border:1px solid #ecd9a6;border-radius:14px;padding:14px 18px;margin-top:16px}'+
    '.pod-qrs{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px;margin-top:14px}@media(max-width:900px){.pod-qrs{grid-template-columns:repeat(2,minmax(0,1fr))}}'+
    '.pod-qrt{position:relative;display:flex;flex-direction:column;gap:4px;text-decoration:none;color:inherit;transition:transform .18s}.pod-qrt:hover{transform:translateY(-4px)}'+
    '.pod-qrt img{width:100%;aspect-ratio:910/1287;object-fit:cover;object-position:top;border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,.14);margin-bottom:4px}'+
    '.pod-qrt .new{position:absolute;top:8px;right:8px;background:#e8b04a;color:#3b2f10;font-size:.7rem;font-weight:700;border-radius:999px;padding:2px 8px}'+
    '.pod-fl{display:inline-block;vertical-align:-4px;margin-right:8px;object-fit:contain}'+
    '.pod-ty{font-style:italic;color:#71908b;font-size:.98rem;margin:6px 0 4px}.pod-ty .pod-fl{width:18px;height:18px;margin-right:6px;vertical-align:-3px}'+
    '.pod h2{font-size:2rem;font-weight:600;letter-spacing:.01em}.pod h3{margin:18px 0 10px;font-size:1.3rem;font-weight:600;color:#5f8a83;letter-spacing:.02em}.pod-tool b{font-size:1.08rem;font-weight:700}.pod-seg .n{font-size:1.1rem;font-weight:700}.pod-qrt b{font-weight:700}'+
    '</style>';
  var segs = POD_SEGS.map(function(s){
    return '<button class="pod-seg" data-podseg="'+s.k+'" style="--c:'+s.col+'"><span class="m">'+s.moon+'</span><span><span class="n">'+esc(s.name)+'</span><br><span class="small muted">'+esc(s.phase)+' · '+esc(s.who)+'</span><br><span class="small">'+esc(s.what)+'</span><br><span class="small muted" data-podcount="'+s.k+'">Loading episodes…</span></span><img data-podimg="'+s.k+'" alt="" style="display:none"></button>';
  }).join('');
  var chips = [['all','All','#4a5662']].concat(POD_SEGS.map(function(s){ return [s.k,s.name,s.col]; })).concat([['self','Self Care with Herbs (past)',POD_PAST.col],['other','Specials','#7a8088']])
    .map(function(c,i){ return '<button class="pod-chip'+(i===0?' on':'')+'" data-podchip="'+c[0]+'" style="--c:'+c[2]+'">'+esc(c[1])+'</button>'; }).join('');
  var tools = POD_TOOLS.map(function(g){
    return '<h3>'+esc(g[0])+'</h3><div class="pod-tools">'+g[1].map(function(x){ return '<a class="pod-tool" href="'+x[3]+'" target="_blank" rel="noopener"><span class="i">'+podFl(36)+'</span><span><b>'+esc(x[1])+'</b><span class="small muted">'+esc(x[2])+'</span></span></a>'; }).join('')+'</div>';
  }).join('');
  return '<div class="pod">'+css+
    '<div class="pod-hero"><div class="pod-l"><div class="pod-kick">'+podFl(24)+' The Elder Tree Podcast</div>'+
      '<h2>Putting the medicine in the hands of the people, one conversation at a time</h2>'+
      '<div>Three segments, each with its own moon phase. Conversations with herbalists, growers, makers and plant people from around Australia.</div>'+
      '<div class="pod-listen"><a href="https://open.spotify.com/show/7eyB8QtXojvQEbVGBmZHYC" target="_blank" rel="noopener">Spotify</a><a href="https://podcasts.apple.com/au/podcast/the-elder-tree-podcast/id1646328719" target="_blank" rel="noopener">Apple Podcasts</a><a href="https://www.youtube.com/@theeldertreeaustralia/podcasts" target="_blank" rel="noopener">YouTube</a><a href="https://www.patreon.com/TheElderTree" target="_blank" rel="noopener">The Elder Tree Trove</a><a href="https://www.theeldertree.org/podcast" target="_blank" rel="noopener">Our website</a></div>'+
      '<div class="pod-latest" id="podlatest"></div></div>'+
      '<div class="pod-r">'+
        '<div class="pod-stat"><b data-podnum="200" id="podeps">200</b><span>episodes</span></div>'+
        '<div class="pod-stat"><b data-podnum="66000" data-plus="1">66,000+</b><span>listens</span></div>'+
        '<div class="pod-stat"><b data-podnum="100" data-plus="1">100+</b><span>guest interviews</span></div>'+
        '<div class="pod-stat"><b data-podnum="2000" data-plus="1">2,000+</b><span>Spotify followers</span></div>'+
      '</div></div>'+
    podQrCard()+
    '<div class="pod-2">'+
      '<div class="card"><h2>'+podFl()+'Our segments</h2><div class="small muted">Tap a segment to see its episodes.</div><div class="pod-ty">'+podFl(18)+'Thank you to our presenters for every conversation you bring to life.</div>'+segs+
        '<div class="small muted" style="margin-top:8px"><em>Past segment:</em> Self Care with Herbs with Jessyca Bosscha. Thank you, Jess.</div></div>'+
      '<div class="card"><h2>'+podFl()+'Listen now</h2><iframe style="border-radius:12px;border:0;width:100%" src="https://open.spotify.com/embed/show/7eyB8QtXojvQEbVGBmZHYC?theme=0" height="352" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe></div>'+
    '</div>'+
    '<div class="pod-book"><div><b>Recording on Riverside? Book it in the calendar first.</b><br><span class="small">We share one Riverside account, so only one interview can happen at a time. Add every planned interview (and its tech check) to the Podcast calendar so nobody double-books.</span></div><button class="btn" id="podbook">+ Book an interview</button></div>'+
    '<div class="card" style="margin-top:16px"><h2>'+podFl()+'Team toolkit</h2><div class="small muted">Everything the Podcast team uses, in one place. Logins are kept in our Padlet for now (we are revising how we store private data). Ask Tatiana if you need access.</div><div class="pod-ty">'+podFl(18)+'Thank you for the many hours of care you put into every episode.</div>'+tools+'</div>'+
  '</div>';
}
function podcastLibrary(){
  var chips = [['all','All','#4a5662']].concat(POD_SEGS.map(function(s){ return [s.k,s.name,s.col]; })).concat([['self','Self Care with Herbs (past)',POD_PAST.col],['other','Specials','#7a8088']])
    .map(function(c,i){ return '<button class="pod-chip'+(i===0?' on':'')+'" data-podchip="'+c[0]+'" style="--c:'+c[2]+'">'+esc(c[1])+'</button>'; }).join('');
  return '<div class="pod">'+
    '<div class="card" style="margin-top:16px" id="podlib"><div class="row-between" style="flex-wrap:wrap;gap:8px"><h2 style="margin:0">'+podFl()+'Episode library</h2><input id="podq" type="search" placeholder="Search guests and topics" style="max-width:260px"></div>'+
      '<div class="pod-ty">'+podFl(18)+'Every one of these episodes exists because of your hard work and dedication. Thank you.</div><div class="pod-chips">'+chips+'</div><div class="pod-wall" id="podwall"><div class="empty small">Loading episodes…</div></div>'+
      '<div style="text-align:center;margin-top:12px"><button class="btn ghost" id="podmore" style="display:none">Show more episodes</button></div></div>'+'</div>';
}
function wirePodcast(m){
  podClearFlower(function(u){ $$('img.pod-fl',m).forEach(function(i){ i.src=u; }); });
  if(!$('#podlib',m)) m.insertAdjacentHTML('beforeend', podcastLibrary());
  var st = { seg:'all', q:'', n:24 };
  $$('[data-podnum]',m).forEach(function(el){
    var target = +el.dataset.podnum, plus = el.dataset.plus ? '+' : '', t0 = null;
    function step(ts){ if(!t0) t0=ts; var p=Math.min(1,(ts-t0)/1200), e=1-Math.pow(1-p,3); el.textContent=Math.round(target*e).toLocaleString()+(p===1?plus:''); if(p<1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  });
  function draw(){
    var wall = $('#podwall',m); if(!wall) return;
    var eps = (S.podFeed && S.podFeed.eps) || [];
    var list = eps.filter(function(e){ return (st.seg==='all' || e.seg===st.seg) && (!st.q || e.t.toLowerCase().indexOf(st.q)>=0); });
    wall.innerHTML = list.length ? list.slice(0,st.n).map(function(e,i){
      var s = podSegInfo(e.seg);
      return '<a class="pod-ep" href="'+esc(e.l)+'" target="_blank" rel="noopener" title="'+esc(e.t)+'" style="--c:'+s.col+'">'+(e.img?'<img loading="lazy" src="'+esc(e.img)+'" alt="">':'')+
        '<span class="tag">'+esc(s.name)+'</span>'+(eps[0]===e?'<span class="new">NEW</span>':'')+
        '<div class="cap">'+esc(e.t)+'<div class="small muted">'+esc(podDays(e.d))+'</div></div></a>';
    }).join('') : '<div class="empty small">No episodes match.</div>';
    var more = $('#podmore',m); if(more) more.style.display = list.length>st.n ? '' : 'none';
    $$('[data-podchip]',m).forEach(function(c){ c.classList.toggle('on', c.dataset.podchip===st.seg); });
    $$('[data-podseg]',m).forEach(function(c){ c.classList.toggle('on', c.dataset.podseg===st.seg); });
  }
  function setSeg(k){ st.seg=k; st.n=24; draw(); }
  $$('[data-podchip]',m).forEach(function(c){ c.onclick=function(){ setSeg(c.dataset.podchip); }; });
  $$('[data-podseg]',m).forEach(function(c){ c.onclick=function(){ setSeg(st.seg===c.dataset.podseg?'all':c.dataset.podseg); var lib=$('#podlib',m); if(lib) lib.scrollIntoView({behavior:'smooth',block:'start'}); }; });
  var q=$('#podq',m); if(q) q.oninput=function(){ st.q=q.value.trim().toLowerCase(); st.n=24; draw(); };
  var more=$('#podmore',m); if(more) more.onclick=function(){ st.n+=24; draw(); };
  $$('[data-podqr]',m).forEach(function(b){ b.onclick=function(){ var q=((S.data&&S.data.pages)||[]).filter(function(p){ return p.title==='Quarterly Reports: Podcast'; })[0]; if(q){ go('pages'); S.page=q.id; render(); window.scrollTo(0,0); } }; });
  var bk=$('#podbook',m); if(bk) bk.onclick=function(){ openRecord('events',{teams:'Podcast',title:'Riverside interview: ',calendarSync:'TRUE',__new:true}); };
  function fill(){
    var eps = S.podFeed.eps;
    eps.forEach(function(e){ e.seg = podSeg(e.t); });
    var n=$('#podeps',m); if(n && S.podFeed.count) n.textContent = S.podFeed.count;
    POD_SEGS.forEach(function(s){
      var mine = eps.filter(function(e){ return e.seg===s.k; });
      var c=$('[data-podcount="'+s.k+'"]',m); if(c) c.textContent = mine.length ? (mine.length+' recent episodes · latest '+podDays(mine[0].d)) : '';
      var im=$('[data-podimg="'+s.k+'"]',m); if(im && mine[0] && mine[0].img){ im.src=mine[0].img; im.style.display=''; }
    });
    var L=$('#podlatest',m); if(L && eps[0]) L.innerHTML = 'Latest: <a href="'+esc(eps[0].l)+'" target="_blank" rel="noopener">'+esc(eps[0].t)+'</a> · '+esc(podDays(eps[0].d));
    draw();
  }
  if (S.podFeed) fill();
  else api('getPodcastFeed', S.token).then(function(r){ S.podFeed=r; if(document.body.contains(m)) fill(); }).catch(function(){ var w=$('#podwall',m); if(w) w.innerHTML='<div class="empty small">Could not load episodes right now. <a href="https://open.spotify.com/show/7eyB8QtXojvQEbVGBmZHYC" target="_blank" rel="noopener">Open on Spotify</a></div>'; });
}
