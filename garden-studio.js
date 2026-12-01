/* ---------- Medicine Garden studio (team page) ---------- */
var GARDEN_QR = [
  ['issue05-spring-equinox-2026-garden.jpg','Spring Equinox 2026','Issue 05','Our garden has been growing and evolving, beautifully established by a dedicated crew of wonderful volunteers. Herbs are happy and full of flowers.','11osJOutiH18jXYhxZzYGCFHlfrWhn1qL'],
  ['issue04-winter-solstice-2026-garden.jpg','Winter Solstice 2026','Issue 04','The grand opening at the Autumn Equinox: celebrating our garden, our AGM, and lots of new medicinal plants going in.','1-1aDz5lMo72QuBDtt6bhfNwfWSxpkL7u'],
  ['issue03-autumn-equinox-2026-garden.jpg','Autumn Equinox 2026','Issue 03','From a little patch of dirt to themed beds and signs: the garden continues to thrive.','1uUyMqcIguU77jSouePaapKefGIGhM4nQ']
];
function gardenStudio(){
  var fl=(typeof podFl==='function')?podFl:function(){return '';};
  var ev=((S.data&&S.data.events)||[]), today=new Date().toISOString().slice(0,10);
  var bees=ev.filter(function(e){ return /working bee/i.test(e.title||''); });
  var done=bees.filter(function(e){ return (e.date||'')<today; }).length;
  var next=bees.filter(function(e){ return (e.date||'')>=today; }).sort(function(a,b){ return a.date<b.date?-1:1; })[0];
  var crew=((S.data&&S.data.volunteers)||[]).filter(function(v){ return /Medicine Garden/.test(v.teams||'') && !/inactive/i.test(v.status||''); }).length;
  var css='<style>'+
    '.gs{margin-bottom:18px}.gs h2{font-size:2rem;font-weight:600}'+
    '.gs-hero{position:relative;border-radius:18px;overflow:hidden;min-height:340px;display:flex;align-items:flex-end;color:#fff;background:#4a5662 url(https://hq.theeldertree.org/garden-banner.jpg) center 40%/cover}'+
    '.gs-hero:before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(30,40,35,0) 25%,rgba(30,40,35,.78) 100%)}'+
    '.gs-in{position:relative;padding:26px 28px;width:100%;display:flex;gap:20px;flex-wrap:wrap;align-items:flex-end;justify-content:space-between}'+
    '.gs-kick{letter-spacing:.12em;text-transform:uppercase;font-size:.8rem;opacity:.9}'+
    '.gs-hero h2{color:#fff;margin:4px 0 8px;font-size:2.1rem;line-height:1.15;text-shadow:0 2px 10px rgba(0,0,0,.35)}'+
    '.gs-btns{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.gs-btns a,.gs-btns button{background:#f4f1ea;color:#3b4a5e;text-decoration:none;border:0;border-radius:999px;padding:8px 15px;font:inherit;font-size:.92rem;font-weight:600;cursor:pointer}'+
    '.gs-stats{display:flex;gap:10px}.gs-stat{background:rgba(255,255,255,.16);backdrop-filter:blur(4px);border-radius:12px;padding:10px 14px;min-width:96px}.gs-stat b{display:block;font-size:1.6rem}.gs-stat span{font-size:.82rem;opacity:.9}'+
    '.gs-ty{font-style:italic;color:#71908b;font-size:1rem;margin:8px 0 2px}'+
    '.gs-qr{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:22px;margin-top:16px}@media(max-width:900px){.gs-qr{grid-template-columns:1fr}}'+
    '.gs-feat{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:18px;background:#fbf7ec;border:1px solid #ecd9a6;border-radius:16px;padding:16px}@media(max-width:700px){.gs-feat{grid-template-columns:1fr}}'+
    '.gs-feat img{width:100%;aspect-ratio:910/1287;object-fit:cover;object-position:top;border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.18);transition:transform .2s}.gs-feat a:hover img{transform:scale(1.02)}'+
    '.gs-badge{display:inline-block;background:#e8b04a;color:#3b2f10;font-size:.75rem;font-weight:700;border-radius:999px;padding:3px 10px;letter-spacing:.05em}'+
    '.gs-feat h3{font-size:1.6rem;margin:10px 0 6px;font-weight:700}.gs-feat p{font-size:1.05rem;line-height:1.55}'+
    '.gs-acts{display:flex;flex-direction:column;gap:8px;margin-top:14px}.gs-acts a{text-align:center;text-decoration:none;border-radius:999px;padding:10px 14px;font-weight:600;border:1px solid #5f8a83;color:#5f8a83}.gs-acts a.p{background:#5f8a83;color:#fff}'+
    '.gs-list{display:flex;flex-direction:column;gap:14px}.gs-item{display:grid;grid-template-columns:120px minmax(0,1fr);gap:14px;align-items:center;text-decoration:none;color:inherit;border:1px solid #e3e1da;border-radius:14px;padding:10px;background:#fff;transition:box-shadow .15s,transform .15s}.gs-item:hover{box-shadow:0 6px 18px rgba(0,0,0,.1);transform:translateY(-2px)}'+
    '.gs-item img{width:120px;aspect-ratio:910/1287;object-fit:cover;object-position:top;border-radius:8px}.gs-item b{font-size:1.15rem;display:block;margin-bottom:4px}'+
    '.gs .pod-fl{display:inline-block;vertical-align:-4px;margin-right:8px;object-fit:contain}'+
    '</style>';
  var f=GARDEN_QR[0], H='https://hq.theeldertree.org/', D=function(id){ return 'https://drive.google.com/file/d/'+id+'/view'; };
  return '<div class="gs">'+css+
    '<div class="gs-hero"><div class="gs-in"><div style="flex:1 1 360px">'+
      '<div class="gs-kick">Mullum Gardens Eco Hub · Mullumbimby</div>'+
      '<h2>The Elder Tree Educational Medicine Garden</h2>'+
      '<div>A living library of herbal medicine, tended by our wonderful volunteers.</div>'+
      '<div class="gs-btns"><button data-gsbee="1">+ Add a working bee</button><a href="https://www.theeldertree.org/garden" target="_blank" rel="noopener">Our garden online</a><a href="https://maps.google.com/?q=156+Stuart+Street+Mullumbimby" target="_blank" rel="noopener">Find us</a></div>'+
    '</div><div class="gs-stats">'+
      '<div class="gs-stat"><b>'+done+'</b><span>working bees</span></div>'+
      '<div class="gs-stat"><b>'+crew+'</b><span>garden crew</span></div>'+
      '<div class="gs-stat"><b>'+(next?esc(niceDate(next.date)):'Soon')+'</b><span>next working bee</span></div>'+
    '</div></div></div>'+
    '<div class="card" style="margin-top:16px;border-top:6px solid #e8b04a"><div class="row-between" style="flex-wrap:wrap;gap:8px"><h2 style="margin:0">'+fl(30)+'Quarterly reports</h2><button class="btn" data-qrpage="Quarterly Reports: Medicine Garden">Open all reports &rarr;</button></div>'+
      '<div class="small muted" style="margin-top:4px">Each season our garden story is shared in the newsletter. <b>Next report:</b> Summer Solstice 2026, due early December.</div>'+
      '<div class="gs-ty">'+fl(18)+'Thank you to everyone who turns up with your hands in the soil. This garden grows because of you.</div>'+
      '<div class="gs-qr">'+
        '<div class="gs-feat"><a href="'+H+f[0]+'" target="_blank" rel="noopener"><img src="'+H+f[0]+'" alt="'+esc(f[1])+' garden report"></a>'+
          '<div><span class="gs-badge">LATEST · '+esc(f[2])+'</span><h3>'+esc(f[1])+'</h3><p>'+esc(f[3])+'</p>'+
          '<div class="gs-acts"><a class="p" href="'+H+f[0]+'" target="_blank" rel="noopener">View and download</a><a href="'+D(f[4])+'" target="_blank" rel="noopener">Read the full newsletter</a></div></div></div>'+
        '<div class="gs-list">'+GARDEN_QR.slice(1).map(function(x){ return '<a class="gs-item" href="'+H+x[0]+'" target="_blank" rel="noopener"><img loading="lazy" src="'+H+x[0]+'" alt="'+esc(x[1])+' garden report"><span><b>'+esc(x[1])+'</b><span class="small muted">'+esc(x[2])+' · tap to view and download</span><br><span>'+esc(x[3])+'</span></span></a>'; }).join('')+'</div>'+
      '</div></div></div>';
}
function wireGarden(m){
  var b=$('[data-gsbee]',m); if(b) b.onclick=function(){ openRecord('events',{teams:'Medicine Garden',title:'Working bee at the garden',location:'Mullum Gardens Eco Hub, 156 Stuart Street, Mullumbimby',calendarSync:'TRUE',__new:true}); };
}
function wireQrPage(m){
  $$('[data-qrpage]',m).forEach(function(b){ b.onclick=function(){ var q=((S.data&&S.data.pages)||[]).filter(function(p){ return p.title===b.dataset.qrpage; })[0]; if(q){ go('pages'); S.page=q.id; render(); window.scrollTo(0,0); } }; });
  if (typeof podClearFlower==='function') podClearFlower(function(u){ $$('.gs img.pod-fl',m).forEach(function(i){ i.src=u; }); });
}
