/* 시작 화면: 워드마크 + 트로피 + 분류 3줄 */
(function(){
  function build(){
    var home=document.getElementById('home');
    var t=document.getElementById('home-title');
    if(!home||!t||home.querySelector('.hof-hero'))return;
    t.innerHTML='<img class="hof-wm" src="assets/hof-wordmark.png" alt="Hall of Fame">'+
                '<small class="home-sport">SOCCER</small>';
    var hero=document.createElement('div'); hero.className='hof-hero';
    home.insertBefore(hero,t);
    hero.appendChild(t);
    var art=document.createElement('div'); art.className='hof-trophy';
    art.innerHTML='<img src="assets/hof-trophy.png" alt="" aria-hidden="true">';
    hero.appendChild(art);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);
  else build();
})();
