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

  /* ── 전환: 저폴리 삼각형이 좌상단→우하단으로 차오르고 좌상단부터 걷힘 ── */
  var PAL=['#f4b836','#efad23','#dd8c1b','#c56d10','#a3500b','#7f3608','#5c2406','#3e1805','#280f04','#170a04','#0d0503','#080403'];
  function rng(seed){return function(){seed=(seed*1664525+1013904223)%4294967296;return seed/4294967296;};}

  function mesh(svg){
    var W=Math.max(320,innerWidth),H=Math.max(320,innerHeight);
    svg.setAttribute('viewBox','0 0 '+W+' '+H);
    svg.setAttribute('preserveAspectRatio','none');
    var cols=Math.max(8,Math.min(15,Math.round(W/132)));
    var rows=Math.max(7,Math.min(13,Math.round(H/118)));
    var r=rng(20261130);
    var gx=[],gy=[],i,j;
    for(i=0;i<=cols;i++)gx.push(Math.pow(i/cols,1.52));      /* 좌상단이 촘촘, 우하단이 성김 */
    for(j=0;j<=rows;j++)gy.push(Math.pow(j/rows,1.52));
    var P=[];
    for(j=0;j<=rows;j++){P[j]=[];
      for(i=0;i<=cols;i++){
        var dx=(i>0&&i<cols)?(r()-.5)*(gx[i+1]-gx[i-1])*.44:0;
        var dy=(j>0&&j<rows)?(r()-.5)*(gy[j+1]-gy[j-1])*.44:0;
        P[j][i]=[(gx[i]+dx)*W,(gy[j]+dy)*H];
      }}
    var tris=[],maxd=0;
    for(j=0;j<rows;j++)for(i=0;i<cols;i++){
      var a=P[j][i],b=P[j][i+1],c=P[j+1][i+1],d=P[j+1][i];
      var pair=r()<.5?[[a,b,c],[a,c,d]]:[[a,b,d],[b,c,d]];
      for(var k=0;k<2;k++){
        var t=pair[k];
        var cx=(t[0][0]+t[1][0]+t[2][0])/3, cy=(t[0][1]+t[1][1]+t[2][1])/3;
        var key=cx/W+cy/H; if(key>maxd)maxd=key;
        tris.push({p:t,k:key,r:r()});
      }}
    var out='';
    for(i=0;i<tris.length;i++){
      var tt=tris[i], n=tt.k/maxd;                            /* 0=좌상단 … 1=우하단 */
      var bright=Math.pow(Math.max(0,1-n*1.62),2.7);
      var idx=Math.round((1-bright)*(PAL.length-1)+(tt.r-.5)*2.2);
      if(tt.r>.88-bright*.46)idx-=2;
      idx=Math.max(0,Math.min(PAL.length-1,idx));
      var f=PAL[idx];
      out+='<polygon data-k="'+n.toFixed(4)+'" points="'+tt.p.map(function(q){return q[0].toFixed(1)+','+q[1].toFixed(1)}).join(' ')+
           '" fill="'+f+'" stroke="'+f+'" stroke-width="1.1"/>';
    }
    svg.innerHTML=out;
    return svg.querySelectorAll('polygon');
  }

  function motion(){
    var grid=document.querySelector('.entry-grid'); if(!grid||grid.dataset.hofMotion)return;
    grid.dataset.hofMotion='1';
    var bk=document.createElement('div'); bk.className='hof-tri-bk'; bk.setAttribute('aria-hidden','true');
    var svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('class','hof-tri'); svg.setAttribute('aria-hidden','true');
    document.body.appendChild(bk); document.body.appendChild(svg);

    var IN_SPAN=430, IN_DUR=300, HOLD=110, OUT_SPAN=470, OUT_DUR=340;
    var reduce=matchMedia('(prefers-reduced-motion: reduce)'), busy=false;

    grid.addEventListener('click',function(e){
      var link=e.target.closest('.entry-card');
      if(!link||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      function go(){ history.pushState(null,'',link.hash);
        window.dispatchEvent(new HashChangeEvent('hashchange')); }
      if(reduce.matches){go();return;}
      if(busy)return; busy=true;

      var cells=mesh(svg), n=cells.length, i;
      svg.classList.add('live'); bk.classList.add('live');
      /* 채우기: 좌상단부터 순서대로 늘어남 */
      for(i=0;i<n;i++){ var k=+cells[i].getAttribute('data-k');
        cells[i].style.setProperty('--dl',(k*IN_SPAN).toFixed(0)+'ms');
        cells[i].style.setProperty('--td',IN_DUR+'ms'); }
      requestAnimationFrame(function(){ requestAnimationFrame(function(){ svg.classList.add('fill'); }); });

      setTimeout(function(){
        bk.style.opacity='1';                                  /* 완전히 덮인 순간 */
        go();
        /* 걷기: 역시 좌상단 모서리부터 사라짐 */
        for(var j=0;j<n;j++){ var k2=+cells[j].getAttribute('data-k');
          cells[j].style.setProperty('--dl',(k2*OUT_SPAN).toFixed(0)+'ms');
          cells[j].style.setProperty('--td',OUT_DUR+'ms'); }
        requestAnimationFrame(function(){
          bk.style.opacity='0'; bk.classList.remove('live');
          svg.classList.remove('fill');
        });
        setTimeout(function(){
          svg.classList.remove('live'); svg.innerHTML='';
          busy=false;
        },OUT_SPAN+OUT_DUR+80);
      },IN_SPAN+IN_DUR+HOLD);
    },true);
  }

  function init(){build();headvar();motion();
    if(window.ResizeObserver){var h=document.querySelector('header');if(h)new ResizeObserver(headvar).observe(h);}
    window.addEventListener('resize',headvar);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);
  else init();
})();
