(function(){
  var intro=document.getElementById('intro');
  function endIntro(){ if(!intro) return; intro.classList.add('done'); document.body.classList.remove('intro-on'); intro=null; }
  if(intro){
    intro.addEventListener('animationend',function(e){ if(e.target===intro) endIntro(); });
    document.getElementById('introSkip').addEventListener('click',endIntro);
    setTimeout(endIntro,5200);
  }
  var menu=window.MENU, tabs=document.getElementById('tabs'), grid=document.getElementById('menuGrid'), empty=document.getElementById('empty'), q=document.getElementById('q');
  var active='all';
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]});}
  function priceHtml(p){
    var k=Object.keys(p);
    if(k.length===1&&k[0]==='single') return '<div class="prices"><div class="pr"><span>'+p.single+'</span><small>جنيه</small></div></div>';
    return '<div class="prices">'+k.map(function(s){return '<div class="pr"><b>'+s+'</b><span>'+p[s]+'</span><small>ج</small></div>'}).join('')+'</div>';
  }
  function card(i){
    return '<article class="card">'+(i.img?'<img src="'+i.img+'" alt="'+esc(i.ar)+'" loading="lazy" width="480" height="300">':'')+
      '<div class="card-b"><h3>'+esc(i.ar)+'</h3><div class="en">'+esc(i.en)+'</div>'+(i.d?'<p class="desc">'+esc(i.d)+'</p>':'')+priceHtml(i.p)+'</div></article>';
  }
  function row(i){
    return '<li><span class="nm"><b>'+esc(i.ar)+'</b><span class="en">'+esc(i.en)+'</span></span><span class="pv">'+i.p.single+' جنيه</span></li>';
  }
  function render(){
    var term=q.value.trim().toLowerCase(), html='', n=0;
    menu.forEach(function(c){
      if(active!=='all'&&active!==c.id) return;
      var items=c.items.filter(function(i){return !term||(i.ar+' '+i.en+' '+(i.d||'')).toLowerCase().indexOf(term)>-1});
      if(!items.length) return; n+=items.length;
      var withImg=items.some(function(i){return i.img});
      html+='<section class="cat" id="cat-'+c.id+'" style="padding:0"><h2 class="cat-title">'+c.ar+' <small>'+c.en+'</small></h2>'+
        (withImg?'<div class="grid">'+items.map(card).join('')+'</div>':'<ul class="rows">'+items.map(row).join('')+'</ul>')+'</section>';
    });
    grid.innerHTML=html; empty.hidden=n>0;
  }
  function renderTabs(){
    var all=[{id:'all',ar:'الكل'}].concat(menu);
    tabs.innerHTML=all.map(function(c){return '<button class="tab" role="tab" type="button" data-id="'+c.id+'" aria-selected="'+(c.id===active)+'">'+c.ar+'</button>'}).join('');
  }
  tabs.addEventListener('click',function(e){var b=e.target.closest('.tab'); if(!b) return; active=b.dataset.id; renderTabs(); render();});
  q.addEventListener('input',render);
  renderTabs(); render();
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:.12});
    document.querySelectorAll('[data-reveal]').forEach(function(el){io.observe(el)});
  } else document.querySelectorAll('[data-reveal]').forEach(function(el){el.classList.add('in')});
})();
