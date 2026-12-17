/* 시작 화면: 워드마크 + 트로피 + 분류 3줄 */
(function(){
  function build(){
    var home=document.getElementById('home');
    var t=document.getElementById('home-title');
    if(!home||!t||home.querySelector('.hof-hero'))return;
    t.innerHTML='<svg class="lettering" role="img" aria-label="Hall of Fame" viewBox="0 0 704 262"><defs><linearGradient id="amber" x2=".2" y2="1"><stop stop-color="#ffe7b4"/><stop offset=".75" stop-color="#ffc080"/><stop offset="1" stop-color="#be804b"/></linearGradient></defs><path fill="none" stroke="url(#amber)" stroke-width="8" d="M10 6V114M10 60H94M94 6V114 M111 114L160 8L209 114M125 83H195 M229 6V110H295 M313 6V110H379 M404 60a52 52 0 1 0 104 0a52 52 0 1 0-104 0 M528 114V10H594M528 60H584 " transform="translate(3 0) scale(.94 1)"/><path fill="none" stroke="#ffc080" stroke-width="8" d="M138 256V152H206M138 202H198 M202 256L251 150L300 256M216 225H286 M320 256V154L369 221L418 154V256 M512 152H441V252H512M441 202H505" transform="translate(218 0) scale(.94 1)"/></svg>';
    const sky=document.getElementById('sky'), cup=document.getElementById('cup');
    const style=document.createElement('style');
    style.textContent=`
      #sky::before,#sky::after,#cup::before,#cup::after{content:none}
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
    const paths=['M370 500a430 430 0 1 0 860 0a430 430 0 1 0-860 0','M-230 500a1030 435 0 1 0 2060 0a1030 435 0 1 0-2060 0','M-100 740Q800 -850 1700 740','M-100 300Q800 1900 1700 300'];
    const motion=!matchMedia('(prefers-reduced-motion:reduce)').matches;
    paths.push("M370 500a430 430 0 1 0 860 0a430 430 0 1 0-860 0");
    const arcs=paths.map((d,i)=>{
      const dash=[106,78,48,23].map((len,k)=>`<path d="${d}" stroke="#ffe0aa" opacity="${[.17,.29,.48,.91][k]}" stroke-width="${1+k*.16}" stroke-dasharray="${len} 8000" stroke-dashoffset="${len/2}">${motion?'<animate attributeName="stroke-dashoffset" from="'+len/2+'" to="'+(len/2-8000)+'" dur="'+[22,42,21,25,22][i]+'s" begin="-'+[2,15,4,21,13][i]+'s" repeatCount="indefinite"/>':''}</path>`).join('');
      return '<g fill="none" stroke-linecap="round"><path d="'+d+'" stroke="#ffd98c" opacity="${i===4?0:.29}"/>'+dash+'</g>';
    }).join('');
    sky.insertAdjacentHTML('beforeend','<svg class="track orbit" viewBox="0 0 1600 900" aria-hidden="true">'+arcs+'</svg>');
    sky.querySelectorAll('.orbit path[stroke-dasharray]').forEach(el=>{
      const length=el.getTotalLength(), n=parseFloat(el.getAttribute('stroke-dasharray'));
      el.setAttribute('stroke-dasharray',n+' '+(length-n));
      const anim=el.querySelector('animate'); if(anim){const duration=parseFloat(anim.getAttribute('dur'))*1000,delay=parseFloat(anim.getAttribute('begin'))*1000;anim.remove();el.animate([{strokeDashoffset:(n/2)+'px'},{strokeDashoffset:(n/2-length)+'px'}],{duration,delay,iterations:Infinity});}
    });
    const rim='M410 104 C499 190 662 298 836 299 C995 298 1141 222 1240 139';
    const rock='M538 803 L575 768 603 774 610 746 683 752 729 746 754 707 820 720 885 713 978 748 990 774 1040 763 1115 796 1150 843';
    cup.innerHTML=`<svg class="track" viewBox="0 0 1672 940">
    <defs>
    <radialGradient id="heat"><stop stop-color="#fff3cc" stop-opacity=".8"/><stop offset=".25" stop-color="#ffae62" stop-opacity=".48"/><stop offset="1" stop-color="#ff7028" stop-opacity="0"/></radialGradient>
    <linearGradient id="edge"><stop stop-color="#ffbd73" stop-opacity="0"/><stop offset=".36" stop-color="#ffca87"/><stop offset=".5" stop-color="white"/><stop offset=".64" stop-color="#ffca87"/><stop offset="1" stop-color="#ffbd73" stop-opacity="0"/></linearGradient>
    </defs><path id="lip" d="${rim}" fill="none" stroke="url(#edge)" stroke-width="3"/>
    <path id="ridge" d="${rock}" fill="none"/>
    <ellipse rx="139" ry="47" fill="url(#heat)"/><ellipse rx="114" ry="72" fill="url(#heat)"/></svg>`;
    const surfaces=['lip','ridge'].map((id,i)=>{
      const path=cup.querySelector('#'+id),len=path.getTotalLength(),light=cup.querySelectorAll('ellipse')[i];
      const skin=document.createElement('div');
      skin.style.cssText='position:absolute;inset:0;background:inherit;filter:brightness('+(i?5.2:4.6)+') saturate(.7);clip-path:polygon('+(i?'32% 85%,36% 82%,36.4% 79%,43.5% 80%,45% 74.6%,53% 75%,59% 79%,59% 81%,63% 80%,67% 84%,70% 91%,79% 94%,85% 100%,17% 100%,28% 88%':'18% 0,25% 14%,32% 22%,40% 29%,47% 32%,53% 32%,60% 29%,68% 22%,74% 15%,82% 0')+')';
      cup.prepend(skin);
      skin.style.maskImage='radial-gradient(ellipse 10% 16% at center,black 12%,transparent 60%)';
      skin.style.maskSize='200% 200%';
      return time=>{
        const small=innerWidth/innerHeight<.75;
        const point=path.getPointAtLength(len*(.5+(small?(i?.24:.195):.4)*Math.sin(time/(i?1840:1510)+(i?.7:0))));
        light.setAttribute('cx',point.x);light.setAttribute('cy',point.y);
        skin.style.maskPosition=(100-point.x/16.72)+'% '+(100-point.y/9.4)+'%';
        if(!i)cup.querySelector('#edge').setAttribute('gradientTransform','translate('+((point.x-410)/830-.24)+' 0) scale(.48 1)');
      };
    });
    function render(t){if(document.body.dataset.view==='home')surfaces.forEach(fn=>fn(t));if(motion && document.body.dataset.view==="home")requestAnimationFrame(render)}
    new MutationObserver(()=>{if(document.body.dataset.view==="home")render(performance.now())}).observe(document.body,{attributes:true,attributeFilter:["data-view"]});
    render(0);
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


