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
  function init(){build();headvar();
    if(window.ResizeObserver){var h=document.querySelector('header');if(h)new ResizeObserver(headvar).observe(h);}
    window.addEventListener('resize',headvar);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);
  else init();
})();
