/* 시작 화면: 워드마크 + 트로피 + 분류 3줄 */
(function(){
  function build(){
    var home=document.getElementById('home');
    var t=document.getElementById('home-title');
    if(!home||!t||home.querySelector('.hof-hero'))return;
    t.innerHTML='<span class="hof-wmwrap">'+
                  '<svg class="hof-wm" viewBox="0 0 836 717" role="img" aria-label="Hall of Fame"><image href="assets/hof-wordmark-restored.png" x="-85.27" y="-11.59" width="1023.27" height="741.62" preserveAspectRatio="none"/></svg>'+
                  '<span class="hof-trophy"><img src="assets/hof-trophy.png" alt="" aria-hidden="true"></span>'+
                '</span>'+
                '<small class="home-sport">SOCCER</small>';
    var hero=document.createElement('div'); hero.className='hof-hero';
    home.insertBefore(hero,t);
    hero.appendChild(t);
  }
  function headvar(){
    var h=document.querySelector('header');
    if(h)document.documentElement.style.setProperty('--hf-head',h.offsetHeight+'px');
  }

  /* ── 전환: 트로피만 남기고 암전 → 트로피 소멸 → 새 화면 ── */
  function motion(){
    var grid=document.querySelector('.entry-grid'); if(!grid||grid.dataset.hofMotion)return;
    grid.dataset.hofMotion='1';
    var veil=document.createElement('div'); veil.className='hof-veil'; veil.setAttribute('aria-hidden','true');
    document.body.appendChild(veil);
    var reduce=matchMedia('(prefers-reduced-motion: reduce)'), busy=false;
    grid.addEventListener('click',function(e){
      var link=e.target.closest('.entry-card');
      if(!link||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      function go(){ history.pushState(null,'',link.hash);
        window.dispatchEvent(new HashChangeEvent('hashchange')); }
      if(reduce.matches||!veil.animate){go();return;}
      if(busy)return; busy=true;
      var home=document.getElementById('home');
      var trophy=document.querySelector('.hof-trophy');
      document.body.classList.add('hof-leaving');     /* 트로피를 암막 위로 */
      var fades=[home.querySelector('#home-title .hof-wm'),
                 home.querySelector('.home-sport'),
                 home.querySelector('.entry-grid'),
                 document.querySelector('header')].filter(Boolean);
      fades.forEach(function(el){
        el.animate([{opacity:1},{opacity:0}],{duration:420,easing:'cubic-bezier(.4,0,.6,1)',fill:'forwards'});
      });
      veil.animate([{opacity:0},{opacity:1}],{duration:440,easing:'ease-in',fill:'forwards'}).finished
      .then(function(){ return new Promise(function(r){setTimeout(r,260)}); })
      .then(function(){
        if(!trophy)return;
        return trophy.animate([{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(.965)'}],
          {duration:560,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'}).finished;
      })
      .then(function(){ return new Promise(function(r){setTimeout(r,120)}); })
      .then(function(){
        go();
        document.body.classList.remove('hof-leaving');
        document.body.classList.add('hof-entering');
        return veil.animate([{opacity:1},{opacity:0}],
          {duration:720,easing:'cubic-bezier(.16,.84,.26,1)',fill:'forwards'}).finished;
      })
      .then(function(){
        document.body.classList.remove('hof-entering');
        fades.forEach(function(el){el.getAnimations().forEach(function(a){a.cancel()})});
        if(trophy)trophy.getAnimations().forEach(function(a){a.cancel()});
        busy=false;
      });
    },true);
  }
  function init(){build();headvar();motion();
    if(window.ResizeObserver){var h=document.querySelector('header');if(h)new ResizeObserver(headvar).observe(h);}
    window.addEventListener('resize',headvar);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);
  else init();
})();
