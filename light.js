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
    function ray(path,time,phase,size,rock=false){
      return `<g><animateMotion path="${path}" dur="${time}s" begin="-${phase}s" rotate="auto" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keyPoints="${size>1 && matchMedia("(max-aspect-ratio: 3/4)").matches?(rock?".23;.84;.23":".26;.74;.26"):"0;1;0"}" keySplines=".42 0 .58 1;.42 0 .58 1"/>
      <g transform="scale(${size})"><ellipse rx="112" ry="${rock?65:size<1?17:41}" fill="url(#flare)"/>
      <ellipse rx="65" ry="${rock?24:size<1?4:5}" fill="url(#spark)"/>
      <ellipse rx="${rock?13:34}" ry="${rock?5:1.6}" fill="url(#spark)"/></g></g>`;
    }
    const defs=`<defs>
    <radialGradient id="flare"><stop stop-color="#fffad7"/><stop offset=".22" stop-color="#ffb650" stop-opacity=".65"/><stop offset="1" stop-color="#fc6728" stop-opacity="0"/></radialGradient>
    <radialGradient id="spark"><stop stop-color="white"/><stop offset=".45" stop-color="#fffbd9" stop-opacity=".93"/><stop offset="1" stop-color="#ffcd7a" stop-opacity="0"/></radialGradient>
    <radialGradient id="shade"><stop stop-color="#291510" stop-opacity=".54"/><stop offset="1" stop-color="#120c0b" stop-opacity="0"/></radialGradient></defs>`;
    sky.insertAdjacentHTML('afterbegin',`<svg class="track orbit" viewBox="0 0 1600 900" aria-hidden="true">${defs}
      ${ray('M370 500A430 430 0 0 1 1230 500',13,2,.52)}
      ${ray('M800 930A430 430 0 0 0 1070 165.34',8,1,.55)}
      ${ray('M-100 740Q800 -850 1700 740',15,5,.57)}
      ${ray('M-100 300Q800 1900 1700 300',16,1,.5)}
    </svg>`);
    function fitLights(){
      const mobile=matchMedia('(max-aspect-ratio:3/4)').matches;
      cup.querySelectorAll('animateMotion').forEach((m,i)=>{if(i<2)m.setAttribute('keyPoints',mobile?(i?'.23;.84;.23':'.26;.74;.26'):'0;1;0')});
    }
    matchMedia('(max-aspect-ratio:3/4)').addEventListener('change',fitLights);
    cup.innerHTML=`<svg class="track" viewBox="0 0 1672 940" aria-hidden="true">
      <ellipse cx="836" cy="297" rx="220" ry="77" fill="url(#shade)"/>
      <ellipse cx="948" cy="739" rx="160" ry="66" fill="url(#shade)"/>
      <g style="mix-blend-mode:screen">
      ${ray('M469 156 C575 235 739 297 836 300 C943 300 1100 239 1200 157',8,2,1.44)}
      ${ray('M617 785 L658 766 L714 758 L755 708 L802 718 L849 710 L920 725 L967 737 L1014 758 L1071 752 L1117 804',9,3,1.14,true)}
      ${ray('M383 527 A449 449 0 0 1 525 199',6,1,.61)}
      ${ray('M1195 264 A449 449 0 0 1 1224 744',7,3,.57)}
      ${ray('M1180 116 Q1320 126 1560 203',6,2,.54)}
      </g></svg>`;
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


