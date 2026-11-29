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

  /* ── 전환: View Transitions 기반 크로스 디졸브 ── */
  function motion(){
    var grid=document.querySelector('.entry-grid'); if(!grid||grid.dataset.hofMotion)return;
    grid.dataset.hofMotion='1';
    var reduce=matchMedia('(prefers-reduced-motion: reduce)');
    grid.addEventListener('click',function(e){
      var link=e.target.closest('.entry-card');
      if(!link||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      function go(){
        history.pushState(null,'',link.hash);
        window.dispatchEvent(new HashChangeEvent('hashchange'));
      }
      if(reduce.matches){go();return;}
      if(!document.startViewTransition){
        document.body.classList.add('hof-fade');
        setTimeout(function(){go();
          requestAnimationFrame(function(){document.body.classList.remove('hof-fade');
            document.body.classList.add('hof-entering');
            setTimeout(function(){document.body.classList.remove('hof-entering')},760);});
        },300);
        return;
      }
      var root=document.documentElement;
      root.classList.add('hof-vt');
      var vt=document.startViewTransition(go);
      vt.finished.then(function(){root.classList.remove('hof-vt')},
                       function(){root.classList.remove('hof-vt')});
    },true);
  }
  function init(){build();headvar();motion();
    if(window.ResizeObserver){var h=document.querySelector('header');if(h)new ResizeObserver(headvar).observe(h);}
    window.addEventListener('resize',headvar);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);
  else init();
})();
