
document.getElementById('year').textContent=new Date().getFullYear();const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

// Interactive preview of the new RIFET features
const tourData=[{label:'Início e calendário',sub:'Visualize sua rotina e seus treinos da semana.',image:'imagens/5c77b9f8c71e.png'},{label:'Divisão de treinos',sub:'Organize grupos musculares e exercícios.',image:'imagens/85a9c959f08d.png'},{label:'Cardio e corrida',sub:'Cronometre corridas e registre a distância.',image:'imagens/e8bdfe16ad8e.png'},{label:'Peso e metas',sub:'Acompanhe pesagens e metas pessoais.',image:'imagens/e8aabb4e8875.png'},{label:'Ajustes e backup',sub:'Personalize creatina, lembretes e backups.',image:'imagens/4bbb11601232.png'}];let tourIndex=0;let tourTimer;document.querySelectorAll('.tour-choice').forEach(btn=>btn.addEventListener('click',()=>{const i=Number(btn.dataset.tour);if(i===tourIndex)return;tourIndex=i;const image=document.getElementById('tour-img');image.classList.add('changing');clearTimeout(tourTimer);tourTimer=setTimeout(()=>{image.src=tourData[i].image;image.alt='Prévia do RIFET: '+tourData[i].label;document.getElementById('tour-title').textContent=tourData[i].label;document.getElementById('tour-sub').textContent=tourData[i].sub;image.classList.remove('changing')},180);document.querySelectorAll('.tour-choice').forEach((item,j)=>{item.classList.toggle('selected',j===i);item.setAttribute('aria-pressed',String(j===i))})}));


/* Raios decorativos de fundo. Independentes do conteudo e sem bibliotecas. */
(function(){
  const layer=document.getElementById('rifet-lightning');
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  if(!layer||reduced.matches)return;
  const ns='http://www.w3.org/2000/svg';
  function bolt(){
    if(document.hidden||reduced.matches)return;
    const svg=document.createElementNS(ns,'svg');
    svg.setAttribute('viewBox','0 0 100 200');
    svg.setAttribute('aria-hidden','true');
    svg.classList.add('rifet-bolt');
    svg.style.left=(5+Math.random()*80)+'%';
    svg.style.top=(-15+Math.random()*70)+'%';
    svg.style.transform='rotate('+(-25+Math.random()*50)+'deg)';
    let x=48+Math.random()*10,points=[[x,0]];
    for(let y=20;y<=200;y+=20){x=Math.max(10,Math.min(90,x+(Math.random()-.5)*42));points.push([x,y]);}
    const d=points.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1]).join(' ');
    for(const glow of [true,false]){
      const path=document.createElementNS(ns,'path');
      path.setAttribute('d',d);
      if(glow)path.setAttribute('class','bolt-glow');
      svg.appendChild(path);
    }
    layer.appendChild(svg);
    svg.addEventListener('animationend',()=>svg.remove(),{once:true});
    setTimeout(()=>svg.remove(),1400);
  }
  bolt();
  const timer=setInterval(bolt,1150);
  reduced.addEventListener?.('change',()=>{if(reduced.matches){clearInterval(timer);layer.replaceChildren();}});
})();


/* RIFET landing enhancements: all demos are local and illustrative. */
(()=>{const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;const loader=document.getElementById('rifet-loader');const finish=()=>{if(loader)loader.classList.add('done');try{sessionStorage.setItem('rifet-intro-seen','1')}catch(e){}};const loaderStart=performance.now();const pct=document.getElementById('loader-percent');if(document.documentElement.classList.contains('rifet-intro-seen')){if(loader)loader.classList.add('done')}else{const progressTimer=setInterval(()=>{const elapsed=performance.now()-loaderStart;const value=Math.min(100,Math.floor(elapsed/30));if(pct)pct.textContent=value+'%';if(elapsed>=3000){clearInterval(progressTimer);finish()}},30)};const current=document.getElementById('current-fill');function updateScroll(){const max=Math.max(1,document.documentElement.scrollHeight-innerHeight);current.style.height=Math.min(100,scrollY/max*100)+'%'}addEventListener('scroll',updateScroll,{passive:true});updateScroll();
const tabs=[...document.querySelectorAll('.play-tab')];tabs.forEach(t=>t.addEventListener('click',()=>{tabs.forEach(x=>{x.classList.toggle('active',x===t);x.setAttribute('aria-selected',String(x===t))});document.querySelectorAll('.play-panel').forEach(p=>{p.hidden=p.id!==t.dataset.panel;p.classList.toggle('active',!p.hidden)})}));const cal=document.getElementById('mini-calendar');for(let i=1;i<=28;i++){const b=document.createElement('button');b.type='button';b.className='mini-day';b.textContent=i;b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>{b.classList.toggle('marked');b.setAttribute('aria-pressed',String(b.classList.contains('marked')));document.getElementById('demo-count').textContent=cal.querySelectorAll('.marked').length});cal.appendChild(b)}
let start=0,elapsed=0,running=false,interval;const timer=document.getElementById('demo-timer'),toggle=document.getElementById('timer-toggle');function format(ms){const t=Math.floor(ms/1000);return [Math.floor(t/3600),Math.floor(t%3600/60),t%60].map(v=>String(v).padStart(2,'0')).join(':')}function tick(){timer.textContent=format(elapsed+(running?performance.now()-start:0))}toggle.addEventListener('click',()=>{if(running){elapsed+=performance.now()-start;running=false;clearInterval(interval);toggle.textContent='▶ Continuar'}else{start=performance.now();running=true;interval=setInterval(tick,100);toggle.textContent='Ⅱ Pausar'}tick()});document.getElementById('timer-reset').addEventListener('click',()=>{running=false;clearInterval(interval);elapsed=0;toggle.textContent='▶ Iniciar';tick()});const goal=document.getElementById('demo-goal');goal.addEventListener('input',()=>document.getElementById('demo-goal-value').textContent=goal.value+' '+(goal.value==='1'?'dia':'dias'));
const gallery=[...document.querySelectorAll('.gallery-slide')];const names=['Início','Treinos','Cardio','Evolução','Ajustes'];let index=2;function drawGallery(){gallery.forEach((b,i)=>{b.classList.remove('is-active','is-prev','is-next');if(i===index)b.classList.add('is-active');if(i===(index+gallery.length-1)%gallery.length)b.classList.add('is-prev');if(i===(index+1)%gallery.length)b.classList.add('is-next')});document.getElementById('gallery-label').textContent=names[index]}document.getElementById('gallery-prev').addEventListener('click',()=>{index=(index+gallery.length-1)%gallery.length;drawGallery()});document.getElementById('gallery-next').addEventListener('click',()=>{index=(index+1)%gallery.length;drawGallery()});gallery.forEach((b,i)=>b.addEventListener('click',()=>{index=i;drawGallery()}));drawGallery();
})();

/* Hide navigation as soon as the visitor starts scrolling. */
(()=>{const header=document.querySelector('body > header');if(!header)return;const update=()=>header.classList.toggle('nav-hidden',window.scrollY>12);window.addEventListener('scroll',update,{passive:true});window.addEventListener('pageshow',update);update()})();
