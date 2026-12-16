(() => {
  const section = document.querySelector('.journey-cinema');
  if (!section) return;
  const milestones = [
    {year:'2022',division:'Incorporation',title:'Where it all began',copy:'Eneric began as a partnership firm, bringing experienced professionals together with a vision for India’s energy infrastructure.'},
    {year:'2024',division:'Achievement · Green Energy',green:true,title:'First major renewable project',copy:'Eneric received its first major renewable-energy project from MEIL.'},
    {year:'FY 24–25',division:'Growth milestone',title:'A ₹5 crore milestone',copy:'Eneric achieved ₹5 crore turnover in FY 2024–25.'},
    {year:'2025',division:'Achievement · Green Energy',green:true,title:'Second major renewable project',copy:'Eneric received its second major renewable project from Arvensis Energy.'},
    {year:'FY 25–26',division:'Growth milestone',title:'₹10 crore. 100% growth.',copy:'Eneric reached ₹10 crore turnover in FY 2025–26, achieving 100% year-on-year growth.'},
    {year:'2026',division:'Company restructuring',title:'A stronger foundation',copy:'Eneric restructured from a partnership firm into Eneric Power Private Limited.'},
    {year:'2026',division:'Divisional restructuring',title:'Two focused energy divisions',copy:'Execution was organised into Green Energy for renewable projects and Blue Energy for evacuation and power infrastructure.'},
    {year:'2026',division:'Blue Energy',ongoing:true,title:'A landmark transmission project',copy:'Eneric is executing a 400 kV transmission line of approximately 56 km in Solapur, Maharashtra, as execution partner to Arvensis Energy.'},
    {year:'Ongoing',division:'Green Energy',green:true,ongoing:true,title:'200 MW FDRE solar project',copy:'Eneric is an execution partner to Tata Power Renewable Energy Limited on its 200 MW project in Kurnool, Andhra Pradesh, under a blanket order.'},
    {year:'Ongoing',division:'Project Management',ongoing:true,title:'132 kV transmission line stringing',copy:'Eneric provides project management services to Arvensis Energy for the NERES-XXIII second-circuit stringing project in Arunachal Pradesh.'}
  ];
  const nodes=section.querySelector('.jc-nodes'), content=section.querySelector('.jc-content'), previous=section.querySelector('.jc-prev'), next=section.querySelector('.jc-next');
  let index=0;
  milestones.forEach((item,i)=>{const button=document.createElement('button');button.type='button';button.className='jc-node';button.dataset.ongoing=String(!!item.ongoing);button.setAttribute('aria-label',`${item.year}: ${item.title}${item.ongoing?' — ongoing':''}`);const label=document.createElement('span');label.textContent=item.year;button.appendChild(label);button.addEventListener('click',()=>show(i));nodes.appendChild(button);});
  function show(i){index=Math.max(0,Math.min(milestones.length-1,i));const m=milestones[index];section.classList.toggle('green',!!m.green);section.querySelector('.jc-category').textContent=m.division;section.querySelector('.jc-year').textContent=m.year;section.querySelector('.jc-title').textContent=m.title;section.querySelector('.jc-copy').textContent=m.copy;section.querySelector('.jc-badge').hidden=!m.ongoing;section.querySelector('.jc-counter').textContent=`${String(index+1).padStart(2,'0')} / ${milestones.length}`;previous.disabled=index===0;next.disabled=index===milestones.length-1;nodes.querySelectorAll('button').forEach((button,n)=>button.setAttribute('aria-pressed',String(n===index)));content.style.animation='none';void content.offsetWidth;content.style.animation='';}
  previous.addEventListener('click',()=>show(index-1));next.addEventListener('click',()=>show(index+1));section.addEventListener('keydown',event=>{if(event.key==='ArrowRight'){event.preventDefault();show(index+1)}if(event.key==='ArrowLeft'){event.preventDefault();show(index-1)}});
  let start;section.addEventListener('touchstart',event=>{start={x:event.changedTouches[0].clientX,y:event.changedTouches[0].clientY}},{passive:true});section.addEventListener('touchend',event=>{if(!start)return;const dx=event.changedTouches[0].clientX-start.x,dy=event.changedTouches[0].clientY-start.y;if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy))show(index+(dx<0?1:-1));start=null},{passive:true});show(0);
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false, hovering = false, timer;
  const stop = () => { window.clearInterval(timer); timer = undefined; };
  const startCycle = () => { stop(); if (visible && !hovering && !section.contains(document.activeElement) && !document.hidden && !motionPreference.matches) timer = window.setInterval(() => show((index + 1) % milestones.length), 7000); };
  section.addEventListener('mouseenter', () => { hovering = true; stop(); });
  section.addEventListener('mouseleave', () => { hovering = false; startCycle(); });
  section.addEventListener('focusin', stop);
  section.addEventListener('focusout', () => window.setTimeout(startCycle, 0));
  section.addEventListener('click', startCycle);
  document.addEventListener('visibilitychange', startCycle);
  motionPreference.addEventListener?.('change', startCycle);
  if ('IntersectionObserver' in window) new IntersectionObserver(entries => { visible = entries[0].isIntersecting; startCycle(); }, {threshold: .15}).observe(section);
  else { visible = true; startCycle(); }
})();
