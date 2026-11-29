/* 시작 화면: 워드마크 + 트로피 + 분류 3줄 */
(function(){
  function build(){
    var home=document.getElementById('home');
    var t=document.getElementById('home-title');
    if(!home||!t||home.querySelector('.hof-hero'))return;
    t.innerHTML='<svg class="hof-wm" viewBox="0 0 836 717" role="img" aria-label="Hall of Fame"><image href="assets/hof-wordmark-restored.png" x="-85.27" y="-11.59" width="1023.27" height="741.62" preserveAspectRatio="none"/></svg>'+
                '<small class="home-sport">SOCCER</small>';
    var hero=document.createElement('div'); hero.className='hof-hero';
    home.insertBefore(hero,t);
    hero.appendChild(t);
    var art=document.createElement('div'); art.className='hof-trophy';
    art.innerHTML='<img src="assets/hof-trophy.png" alt="" aria-hidden="true">';
    hero.appendChild(art);
  }
  function headvar(){
    var h=document.querySelector('header');
    if(h)document.documentElement.style.setProperty('--hf-head',h.offsetHeight+'px');
  }

  /* ── 전환 모션: 선이 번지며 암전 → 새 화면이 떠오름 ── */
  function motion(){
    var grid=document.querySelector('.entry-grid'); if(!grid||grid.dataset.hofMotion)return;
    grid.dataset.hofMotion='1';
    var veil=document.createElement('div'); veil.className='hof-veil'; veil.setAttribute('aria-hidden','true');
    veil.innerHTML='<i class="hof-veil-line"></i>';
    document.body.appendChild(veil);
    var line=veil.firstChild, busy=false;
    var reduce=matchMedia('(prefers-reduced-motion: reduce)');
    grid.addEventListener('click',function(e){
      var link=e.target.closest('.entry-card');
      if(!link||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||reduce.matches||!veil.animate)return;
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      if(busy)return; busy=true;
      var r=link.getBoundingClientRect();
      line.style.top=Math.round(r.top+r.height/2)+'px';
      var home=document.getElementById('home');
      home.animate([{opacity:1,transform:'translateY(0)',filter:'blur(0px)'},
                    {opacity:0,transform:'translateY(-22px)',filter:'blur(6px)'}],
                   {duration:460,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});
      line.animate([{transform:'scaleX(0)',opacity:0},{transform:'scaleX(1)',opacity:1}],
                   {duration:420,easing:'cubic-bezier(.2,.7,.2,1)',fill:'forwards'});
      veil.animate([{opacity:0},{opacity:1}],{duration:360,delay:240,easing:'ease-in',fill:'forwards'})
        .finished.then(function(){
          if(location.hash!==link.hash)location.hash=link.hash; else { try{routeAgain()}catch(_){} }
          document.body.classList.add('hof-entering');
          return new Promise(function(res){setTimeout(res,90)});
        }).then(function(){
          line.animate([{opacity:1},{opacity:0}],{duration:240,fill:'forwards'});
          home.getAnimations().forEach(function(a){a.cancel()});
          return veil.animate([{opacity:1},{opacity:0}],
            {duration:620,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'}).finished;
        }).then(function(){
          document.body.classList.remove('hof-entering'); busy=false;
          line.style.transform=''; 
        });
    },true);
    function routeAgain(){window.dispatchEvent(new HashChangeEvent('hashchange'));}
  }
  function init(){build();headvar();motion();
    if(window.ResizeObserver){var h=document.querySelector('header');if(h)new ResizeObserver(headvar).observe(h);}
    window.addEventListener('resize',headvar);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);
  else init();
})();
