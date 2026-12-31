document.addEventListener('DOMContentLoaded',()=>{
  const menu=document.querySelector('.menu');
  const nav=document.querySelector('.nav');
  const closeMenu=()=>{if(!menu||!nav)return;nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'};
  if(menu&&nav){
    menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'});
    nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
    document.addEventListener('click',event=>{if(nav.classList.contains('open')&&!nav.contains(event.target)&&!menu.contains(event.target))closeMenu()});
    document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu()});
  }
  document.querySelectorAll('[data-year]').forEach(node=>node.textContent=new Date().getFullYear());

  // Subtle reveal animation as content enters the viewport.
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealTargets=document.querySelectorAll('.hero .eyebrow,.hero h1,.hero .lead,.hero .actions,.section .eyebrow,.section h2,.section>.wrap>p,.grid .card,.page .eyebrow,.page h1,.page .lead,.steps .step,.contactbox');
  if(!reduceMotion&&'IntersectionObserver' in window){
    document.documentElement.classList.add('reveal-ready');
    revealTargets.forEach(node=>node.classList.add('reveal'));
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
    revealTargets.forEach(node=>observer.observe(node));
  }

  // Reading progress indicator for longer pages.
  const progress=document.createElement('div');progress.className='page-progress';progress.setAttribute('aria-hidden','true');document.body.appendChild(progress);
  let ticking=false;
  const updateProgress=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?Math.min(100,window.scrollY/max*100):0)+'%';ticking=false};
  window.addEventListener('scroll',()=>{if(!ticking){window.requestAnimationFrame(updateProgress);ticking=true}},{passive:true});
  updateProgress();
});
