/* 시작 화면: 워드마크 + 트로피 + 분류 3줄 */
(function(){
  function build(){
    var home=document.getElementById('home');
    var t=document.getElementById('home-title');
    if(!home||!t||home.querySelector('.hof-hero'))return;
    t.innerHTML='<svg class="lettering" role="img" aria-label="Hall of Fame · For Soccer" viewBox="0 0 704 262"><defs><linearGradient id="amber" x2=".2" y2="1"><stop stop-color="#ffe7b4"/><stop offset=".75" stop-color="#ffc080"/><stop offset="1" stop-color="#be804b"/></linearGradient><linearGradient id="sportGold" href="#amber" gradientUnits="userSpaceOnUse" x1="42" y1="214" x2="46.8" y2="238" gradientTransform="translate(42 214) scale(7.4 1) translate(-42 -214)"/></defs><path fill="none" stroke="url(#amber)" stroke-width="8" d="M10 6V114M10 60H94M94 6V114 M111 114L160 8L209 114M125 83H195 M229 6V110H295 M313 6V110H379 M425 60a52 52 0 1 0 104 0a52 52 0 1 0-104 0 M549 114V10H615M549 60H605 " transform="translate(3 0) scale(.94 1)"/><path fill="none" stroke="#ffc080" stroke-width="8" d="M138 256V152H206M138 202H198 M202 256L251 150L300 256M216 225H286 M320 256V154L369 221L418 154V256 M512 152H441V252H512M441 202H505" transform="translate(218 0) scale(.94 1)"/><path fill="none" stroke="url(#sportGold)" stroke-width="2.25" transform="translate(10 148) scale(1.43) translate(0 -212.875)" d="M1 238V214H18M1 225H15 M38 229a9 9 0 1 1-18 0a9 9 0 1 1 18 0 M44 238V220M44 229Q44 220 53 220 M85 217C80 212 67 213 67 220C67 228 85 223 85 232C85 239 72 240 66 235 M108 229a9 9 0 1 1-18 0a9 9 0 1 1 18 0 M129 223A9 9 0 1 0 129 235 M150 223A9 9 0 1 0 150 235 M155 229H173A9 9 0 1 0 171 235 M179 238V220M179 229Q179 220 188 220"/></svg>';
    const sky=document.getElementById('sky'), cup=document.getElementById('cup');
    const style=document.createElement('style');
    style.textContent=`
      #home .entry-grid .entry-card:is(:hover,:focus-visible){background:transparent!important;box-shadow:none!important}
      @media(hover:hover) and (min-width:861px){
        #home .entry-card:hover .entry-card-title{transform:translateX(10px) scale(1.045);transform-origin:left center}
      }
      :root{--panel-blue:#021523e6;--panel-gold:#d9b575}
      body #club-dialog,body #player-dialog,body #abilities .ability-table{
        background:var(--panel-blue)!important;border:1px solid var(--panel-gold)!important;box-sizing:border-box;backdrop-filter:blur(12px)}
      body #player-dialog .player-panel,body #player-dialog .player-information,body #abilities .ability-table :is(.table-scroll,table,thead,tbody,tr,th,td){background:transparent!important}
      body #player-dialog .player-visual{background:#021523!important;box-shadow:inset 0 0 0 .4px #d9b575cc!important;border:none!important}
      body #abilities .ability-table :is(th,td,table,.table-scroll){border-color:#d9b57588!important}
      body #player-dialog{border:0!important;box-shadow:inset 0 0 0 .4px #d9b575cc,0 40px 120px rgba(0,0,0,.72)!important;background:#03070d!important}
      #sky #cup{mask:none;background-size:0 0}
      #cup .photo{position:absolute;inset:0;background-image:inherit;background-size:100% 100%;background-repeat:no-repeat}
      #cup .ball-photo{mask-image:radial-gradient(ellipse 37% 41% at 50% 0%,black 86%,transparent 100%)}
      #home[tabindex="-1"]:focus{outline:none}
      body.hof-arriving #sky #cup{opacity:0}
      body.hof-arriving.keep-bar>header{opacity:1}
      #cup .stone-photo{mask-image:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201672%20940%22%3E%3Cdefs%3E%3Cfilter%20id%3D%22b%22%3E%3CfeGaussianBlur%20stdDeviation%3D%2210%22%2F%3E%3C%2Ffilter%3E%3Cfilter%20id%3D%22soft%22%20x%3D%22-35%25%22%20y%3D%22-70%25%22%20width%3D%22170%25%22%20height%3D%22240%25%22%3E%3CfeGaussianBlur%20stdDeviation%3D%2225%22%2F%3E%3C%2Ffilter%3E%3C%2Fdefs%3E%3Cpath%20opacity%3D%22.46%22%20filter%3D%22url(%23soft)%22%20transform%3D%22translate(0%20-8)%22%20d%3D%22M258%20965%20Q280%20916%20337%20900%20L406%20867%20430%20837%20483%20824%20535%20810%20580%20771%20608%20745%20662%20735%20704%20708%20753%20701%20Q850%20657%20973%20706%20L1041%20746%201083%20755%201135%20804%201160%20841%201230%20844%201340%20891%201410%20921%201440%20975Z%22%2F%3E%3Cpath%20filter%3D%22url(%23b)%22%20d%3D%22M258%20965%20Q280%20916%20337%20900%20L406%20867%20430%20837%20483%20824%20535%20810%20580%20771%20608%20745%20662%20735%20704%20708%20753%20701%20Q850%20657%20973%20706%20L1041%20746%201083%20755%201135%20804%201160%20841%201230%20844%201340%20891%201410%20921%201440%20975Z%22%2F%3E%3C%2Fsvg%3E");mask-size:100% 100%}
      @media(max-width:860px), (max-height:500px) and (pointer:coarse){
        #cup .ball-photo{transform:translateY(-2.5%)}
        #cup .stone-photo{transform:translateY(2.5%)}
      }
      #sky::before,#sky::after,#cup::before,#cup::after{content:none}


      body #sky::before{content:"";position:absolute;inset:0;width:auto;height:auto;animation:none;opacity:0;transition:opacity .74s ease-in-out;
        background:radial-gradient(ellipse 85% 76% at 100% 106%,#fff 0%,#fffffff0 20%,#edf5f9bb 40%,#c6dae680 58%,#accadd28 80%,transparent 100%)}
      body[data-view=home]:not(.hof-covering) #sky::before{opacity:1}
      @media(max-aspect-ratio:1/1){
        body #sky::before{background:radial-gradient(ellipse 136% 48% at 111% 108%,white 0%,#f1f7fcd6 33%,#d2e3ef66 61%,transparent 100%)}
      }
      #sky .track{position:absolute;display:block;max-width:none;pointer-events:none}
      #cup .track{inset:0;width:100%;height:100%}
      #sky>.orbit{width:max(100vw,177.77778dvh);height:max(100dvh,56.25vw);top:50%;left:50%;transform:translate(-50%,-50%)}
      body[data-view=home] #home .hof-hero{width:min(36vw,65dvh);margin-left:-3.2vw}
      @media(max-aspect-ratio:1/1),(max-width:860px){
        body[data-view=home] #home .hof-hero{width:min(82vw,46dvh);margin-left:0}
        #sky>.orbit{left:78%;transform:translate(-78%,-50%)}
      }
      @media(max-width:860px){#sky>.orbit{left:81%;transform:translate(-81%,-50%)}}
      @media(prefers-reduced-motion:reduce){#sky .track{display:none}}
    `;
    document.head.append(style);
    cup.innerHTML='<div class="photo ball-photo"></div><div class="photo stone-photo"></div>';
    const paths=['M370 500a430 430 0 1 0 860 0a430 430 0 1 0-860 0','M-230 500a1030 435 0 1 0 2060 0a1030 435 0 1 0-2060 0','M-100 740Q800 -850 1700 740','M-100 300Q800 1900 1700 300'];
    const motion=!matchMedia('(prefers-reduced-motion:reduce)').matches;
    const tracks=paths.map(d=>'<path d="'+d+'" stroke="#edc387" stroke-opacity=".31" stroke-width=".95"/>').join('');
    const routes=[0,0,1,2,3];
    const strokes=routes.map((n,i)=>`<radialGradient gradientUnits="userSpaceOnUse" id="gleam${i}" r="55"><stop stop-color="#fffde9"/><stop offset=".32" stop-color="#ffe2a5"/><stop offset="1" stop-color="#ffbc65" stop-opacity="0"/></radialGradient><path d="${paths[n]}" stroke="url(#gleam${i})" stroke-width="2.3" style="filter:drop-shadow(0 0 2px #ffb762)"/>`).join('');
    sky.insertAdjacentHTML('beforeend','<svg class="track orbit" fill="none" viewBox="0 0 1600 900" aria-hidden="true">'+tracks+strokes+'</svg>');
    const svg=sky.querySelector('.orbit');
    const lights=routes.map((n,i)=>{
      const curve=svg.querySelectorAll('path')[n],len=curve.getTotalLength(),g=svg.querySelector('#gleam'+i);
      return t=>{
        const u=t/1000;
        const fraction=[.013+.106*Math.sin(u*.48),.50+.115*Math.sin(u*.57+.3),.75+.19*Math.sin(u*.28),.5+.42*Math.cos(u*.36),.5+.43*Math.sin(u*.38-1.3)][i];
        const small=innerWidth/innerHeight<.85;
        const pos=small&&i===1?.50+.066*Math.sin(u*.74):fraction;
        const pt=curve.getPointAtLength(len*((pos+1)%1));
        const piece=g.nextElementSibling;
        let line='';
        for(let k=-54;k<=54;k+=9){
          const q=curve.getPointAtLength((len*(pos+2)+k)%len);
          line+=(line?'L':'M')+q.x+' '+q.y;
        }
        piece.setAttribute('d',line);
        g.setAttribute('cx',pt.x);g.setAttribute('cy',pt.y);
      };
    });
    function tick(t){lights.forEach(move=>move(t));if(motion)requestAnimationFrame(tick)}
    tick(0);
    var hero=document.createElement('div'); hero.className='hof-hero';
    home.insertBefore(hero,t);
    hero.appendChild(t);
  }
  function headvar(){
    var h=document.querySelector('header');
    if(h)document.documentElement.style.setProperty('--hf-head',h.offsetHeight+'px');
  }

  // Reveal the destination background from top to bottom, then its content.
  function motion(){
    var grid=document.querySelector('.entry-grid');
    if(!grid||grid.dataset.hofMotion)return;
    grid.dataset.hofMotion='1';
    var reduce=matchMedia('(prefers-reduced-motion: reduce)'), busy=false, pending=null, finishEntry=null;

    document.addEventListener('click',async function(e){
      var link=e.target.closest('.entry-card,header a[href^="#"]');
      if(!link||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      e.preventDefault(); e.stopImmediatePropagation();
      if(busy){pending=link;if(finishEntry)finishEntry();return;}
      if(link.hash==='#'+document.body.dataset.view){window.scrollTo(0,0);return;}
      var previousHash=location.hash, destination=link.hash;
      function go(){
        history.pushState(null,'',destination);
        window.dispatchEvent(new HashChangeEvent('hashchange'));
      }
      if(reduce.matches||!grid.animate){go();return;}
      busy=true;
      var effects=[], committing=false, interrupted=false;
      function cancel(){
        if(committing)return;
        interrupted=true; effects.forEach(function(effect){effect.cancel();});
      }
      function animate(element,frames,options){
        var effect=element.animate(frames,Object.assign({fill:'both'},options));
        effects.push(effect); return effect.finished;
      }
      window.addEventListener('hashchange',cancel);
      window.addEventListener('popstate',cancel);
      document.body.classList.add('hof-covering');
      try{
        const fromHome=document.body.dataset.view==='home';
        const keepBar=!fromHome && destination!=='#home';
        document.body.classList.toggle('keep-bar',keepBar);
        var outgoing=fromHome?['#cup','#home']:keepBar?['main','a.back']:['header','main','a.back'];
        await Promise.all(outgoing.map(s=>document.querySelector(s)).filter(el=>el&&el.getClientRects().length).map(function(el){
          return animate(el,[{opacity:1},{opacity:0}],{duration:el.id==='cup'?740:390,easing:'ease-in-out'});
        }));
        if(interrupted||location.hash!==previousHash)return;
        document.body.classList.add('hof-arriving');
        effects.splice(0).forEach(effect=>effect.cancel());
        committing=true; go(); committing=false;
        // Keep the background still; only the newly opened content fades in.
        await new Promise(function(resolve){requestAnimationFrame(function(){requestAnimationFrame(resolve);});});
        if(interrupted)return;
        var destinationSection=document.querySelector(destination);
        var selector=destination==='#clubs'?'.team-toolbar,.club-group':
          destination==='#uniforms'?'.collection-toolbar,.uniform-group':':scope > *';
        var targets=(keepBar?[]:[document.querySelector('header')]).concat(
          destinationSection?Array.from(destinationSection.querySelectorAll(selector)):[]);
        if(destination==='#uniforms')targets.push(document.querySelector('#notes'));
        targets.push(document.querySelector('a.back'));
        targets=targets.filter(function(target){return target&&target.getClientRects().length;});
        if(destination==='#home')targets=[document.querySelector('#cup'),document.querySelector('#home-title'),...grid.querySelectorAll('.entry-card')];
        var entrances=targets.map(function(target,index){
          if(target.id==='cup')return animate(target,[{opacity:0},{opacity:1}],{duration:740,easing:'ease-in-out'});
          return animate(target,[{opacity:0,transform:'translateY(-16px)'},{opacity:1,transform:'translateY(0)'}],
            {duration:520,delay:index*165,easing:'cubic-bezier(.2,.7,.2,1)'});
        });
        // Delayed effects already hide each item before the background is uncovered.
        document.body.classList.remove('hof-arriving','hof-covering');
        
        finishEntry=()=>effects.forEach(effect=>effect.finish());
        if(pending)finishEntry();
        await Promise.all(entrances);
        var section=document.querySelector(destination);
        if(section){section.setAttribute('tabindex','-1');section.focus({preventScroll:true});}
      }catch(error){
        if(!interrupted&&location.hash===previousHash){committing=true;go();committing=false;}
      }finally{
        
        document.body.classList.remove('hof-covering','hof-arriving','keep-bar');
        effects.forEach(function(effect){effect.cancel();});
        window.removeEventListener('hashchange',cancel);
        window.removeEventListener('popstate',cancel);
        finishEntry=null;busy=false;
        if(pending){const next=pending;pending=null;if(!interrupted)next.click();}
      }
    },true);
  }

  function init(){build();headvar();motion();
    if(window.ResizeObserver){var h=document.querySelector('header');if(h)new ResizeObserver(headvar).observe(h);}
    window.addEventListener('resize',headvar);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);
  else init();
})();


