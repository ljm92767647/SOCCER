/* 시작 화면: 워드마크 + 트로피 + 분류 3줄 */
(function(){
  function build(){
    var home=document.getElementById('home');
    var t=document.getElementById('home-title');
    if(!home||!t||home.querySelector('.hof-hero'))return;
    t.innerHTML='<svg class="lettering" role="img" aria-label="Hall of Fame" viewBox="0 0 704 262"><defs><linearGradient id="amber" x2=".2" y2="1"><stop stop-color="#ffe7b4"/><stop offset=".75" stop-color="#ffc080"/><stop offset="1" stop-color="#be804b"/></linearGradient></defs><path fill="none" stroke="url(#amber)" stroke-width="8" d="M10 6V114M10 60H94M94 6V114 M111 114L160 8L209 114M125 83H195 M229 6V110H295 M313 6V110H379 M425 60a52 52 0 1 0 104 0a52 52 0 1 0-104 0 M549 114V10H615M549 60H605 " transform="translate(3 0) scale(.94 1)"/><path fill="none" stroke="#ffc080" stroke-width="8" d="M138 256V152H206M138 202H198 M202 256L251 150L300 256M216 225H286 M320 256V154L369 221L418 154V256 M512 152H441V252H512M441 202H505" transform="translate(218 0) scale(.94 1)"/></svg>';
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
      #sky #cup{mask-image:radial-gradient(ellipse 37% 41% at 50% 0%,black 86%,transparent 100%),url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201672%20940%22%3E%3Cpath%20fill%3D%22white%22%20d%3D%22M296%20940L296%20928%20330%20912%20357%20903%20400%20892%20417%20891%20421%20864%20446%20831%20462%20823%20489%20819%20535%20804%20553%20783%20582%20767%20602%20771%20606%20746%20620%20747%20625%20744%20666%20745%20691%20752%20704%20742%20715%20739%20731%20746%20732%20726%20747%20707%20773%20705%20794%20713%20811%20715%20829%20710%20853%20714%20882%20710%20921%20721%20950%20732%20985%20745%20982%20766%201019%20759%201039%20762%201056%20759%201080%20775%201100%20778%201122%20796%201136%20820%201157%20848%201192%20842%201215%20853%201243%20868%201256%20885%201302%20890%201330%20899%201377%20929%201380%20940Z%22%2F%3E%3C%2Fsvg%3E");mask-size:100% 100%;mask-repeat:no-repeat;mask-composite:add}
      #sky::before,#sky::after,#cup::before,#cup::after{content:none}
      #sky #stone-shade{position:absolute;inset:0;background:radial-gradient(ellipse 67dvh 38dvh at 50% 100%,rgba(0,4,10,.88) 0%,rgba(0,6,14,.62) 56%,transparent 100%);opacity:0;transition:opacity .74s ease-in-out}
      body[data-view=home]:not(.hof-covering) #sky #stone-shade{opacity:1}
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
    cup.insertAdjacentHTML('beforebegin','<div id="stone-shade"></div>');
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
    var reduce=matchMedia('(prefers-reduced-motion: reduce)'), busy=false;

    grid.addEventListener('click',async function(e){
      var link=e.target.closest('.entry-card');
      if(!link||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      e.preventDefault(); e.stopImmediatePropagation();
      if(busy)return;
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
        await Promise.all([document.querySelector('#cup'),document.querySelector('#home')].map(function(el){
          return animate(el,[{opacity:1},{opacity:0}],{duration:el.id==='cup'?740:390,easing:'ease-in-out'});
        }));
        if(interrupted||location.hash!==previousHash)return;
        document.body.classList.add('hof-arriving');
        committing=true; go(); committing=false;
        // Keep the background still; only the newly opened content fades in.
        await new Promise(function(resolve){requestAnimationFrame(function(){requestAnimationFrame(resolve);});});
        if(interrupted)return;
        var destinationSection=document.querySelector(destination);
        var selector=destination==='#clubs'?'.team-toolbar,.club-group':
          destination==='#uniforms'?'.collection-toolbar,.uniform-group':':scope > *';
        var targets=[document.querySelector('header')].concat(
          destinationSection?Array.from(destinationSection.querySelectorAll(selector)):[]);
        if(destination==='#uniforms')targets.push(document.querySelector('#notes'));
        targets.push(document.querySelector('a.back'));
        targets=targets.filter(function(target){return target&&target.getClientRects().length;});
        var entrances=targets.map(function(target,index){
          return animate(target,[{opacity:0,transform:'translateY(-16px)'},{opacity:1,transform:'translateY(0)'}],
            {duration:520,delay:index*165,easing:'cubic-bezier(.2,.7,.2,1)'});
        });
        // Delayed effects already hide each item before the background is uncovered.
        document.body.classList.remove('hof-arriving','hof-covering');
        
        await Promise.all(entrances);
        var section=document.querySelector(destination);
        if(section){section.setAttribute('tabindex','-1');section.focus({preventScroll:true});}
      }catch(error){
        if(!interrupted&&location.hash===previousHash){committing=true;go();committing=false;}
      }finally{
        
        document.body.classList.remove('hof-covering','hof-arriving');
        effects.forEach(function(effect){effect.cancel();});
        window.removeEventListener('hashchange',cancel);
        window.removeEventListener('popstate',cancel);
        busy=false;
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


