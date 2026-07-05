document.addEventListener('DOMContentLoaded',()=>{
    document.getElementById('yr').textContent=new Date().getFullYear();
    const nb=document.getElementById('navbar');
    window.addEventListener('scroll',()=>{nb.classList.toggle('scrolled',window.scrollY>40)},{passive:true});
    const mb=document.getElementById('menu-btn'),mo=document.getElementById('mobile-overlay');
    if(mb&&mo){mb.addEventListener('click',()=>{mb.classList.toggle('active');mo.classList.toggle('active');document.body.style.overflow=mo.classList.contains('active')?'hidden':''});mo.querySelectorAll('a').forEach(l=>l.addEventListener('click',()=>{mb.classList.remove('active');mo.classList.remove('active');document.body.style.overflow=''}))}
    const io=new IntersectionObserver(e=>{e.forEach(el=>{if(el.isIntersecting)el.target.classList.add('visible')})},{threshold:.12,rootMargin:'0px 0px -60px 0px'});
    document.querySelectorAll('.anim-scroll').forEach(el=>io.observe(el));
    document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',function(e){e.preventDefault();const id=this.getAttribute('href');if(id==='#')return;const t=document.querySelector(id);if(t)window.scrollTo({top:t.getBoundingClientRect().top+window.pageYOffset-nb.offsetHeight-10,behavior:'smooth'})})});
    const f=document.getElementById('al-form');
    if(f){f.addEventListener('submit',e=>{e.preventDefault();const b=f.querySelector('.submit-btn'),o=b.textContent;b.textContent='Sending...';b.disabled=true;b.style.opacity='.7';setTimeout(()=>{b.textContent='✓ Sent!';b.style.background='#14b8a6';setTimeout(()=>{f.reset();b.textContent=o;b.disabled=false;b.style.opacity='';b.style.background=''},3000)},1500)})}
    // Flying birds background
    const cv=document.getElementById('birds-bg');if(cv){const ctx=cv.getContext('2d');let w,h;function rs(){w=cv.width=innerWidth;h=cv.height=innerHeight}rs();addEventListener('resize',rs);
    const birds=[];for(let i=0;i<15;i++)birds.push({x:Math.random()*w,y:Math.random()*h*.5+50,vx:Math.random()*1+.5,vy:Math.sin(Math.random()*Math.PI)*.2,s:Math.random()*8+6,o:Math.random()*.12+.03,wingPhase:Math.random()*Math.PI*2});
    let t=0;
    function drawBird(x,y,s,o,wingA){
        ctx.save();ctx.translate(x,y);ctx.globalAlpha=o;ctx.strokeStyle='rgba(249,115,22,1)';ctx.lineWidth=1.5;ctx.lineCap='round';
        ctx.beginPath();ctx.moveTo(-s,Math.sin(wingA)*s*.4);ctx.quadraticCurveTo(-s*.3,-s*.2,0,0);ctx.stroke();
        ctx.beginPath();ctx.moveTo(s,Math.sin(wingA+.5)*s*.4);ctx.quadraticCurveTo(s*.3,-s*.2,0,0);ctx.stroke();
        ctx.restore()
    }
    function dr(){ctx.clearRect(0,0,w,h);t+=.03;birds.forEach(b=>{b.x+=b.vx;b.y+=Math.sin(t+b.wingPhase)*.3;if(b.x>w+30){b.x=-30;b.y=Math.random()*h*.5+50}
    drawBird(b.x,b.y,b.s,b.o,t*3+b.wingPhase)});requestAnimationFrame(dr)}dr()}
});
