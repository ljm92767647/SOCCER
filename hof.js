/* 시작 화면 구조: 제목 + 트로피 + 카드 3개 */
(function(){
  function build(){
    var home=document.getElementById('home');
    var t=document.getElementById('home-title');
    if(!home||!t||home.querySelector('.hof-hero'))return;
    var sport=t.querySelector('.home-sport');
    t.innerHTML='';
    ['Hall','of','Fame'].forEach(function(w,i){
      var s=document.createElement('span'); s.className='w w'+(i+1); s.textContent=w; t.appendChild(s);
    });
    if(sport) t.appendChild(sport);
    var hero=document.createElement('div'); hero.className='hof-hero';
    hero.innerHTML='<svg class="hof-swoosh" viewBox="0 0 600 460" aria-hidden="true">'+
      '<circle cx="196" cy="146" r="128" fill="none" stroke="currentColor" stroke-width="2"'+
      ' stroke-linecap="round" stroke-dasharray="596 208" stroke-dashoffset="128"/>'+
      '<circle cx="352" cy="330" r="116" fill="none" stroke="currentColor" stroke-width="2"'+
      ' stroke-linecap="round" stroke-dasharray="508 221" stroke-dashoffset="330"/>'+
      '</svg>';
    home.insertBefore(hero,t);
    hero.appendChild(t);
    var art=document.createElement('div'); art.className='hof-trophy';
    art.innerHTML='<img src="assets/hof-trophy.png" alt="" aria-hidden="true">';
    hero.appendChild(art);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);
  else build();
})();
