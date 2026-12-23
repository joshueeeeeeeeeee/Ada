const notes=["I love your smile","I love your eyes","I love your laugh","I love your personality","I love you"];
const sky=document.getElementById('sky');
const title=sky.querySelector('h1');
const words=title.textContent.split(' ');
title.setAttribute('aria-label',title.textContent);
title.textContent='';
let m=0;
words.forEach(word=>{
  const w=document.createElement('span');
  w.className='word';
  w.setAttribute('aria-hidden','true');
  for(const c of word){
    const s=document.createElement('span');
    s.className='letter';
    s.textContent=c;
    s.style.animationDelay=m*0.09+'s,'+(1.5+m*0.12)+'s';
    m++;
    w.appendChild(s);
  }
  title.append(w,' ');
});
let n=0;
sky.addEventListener('click',e=>{
  if(e.target.closest('#go'))return;
  const r=sky.getBoundingClientRect(),l=document.createElement('span');
  const onButton=e.target.closest('button');
  l.className='lantern';
  l.style.left=(onButton?Math.random()*(r.width-40):e.clientX-r.left-17)+'px';
  l.style.top=(onButton?r.height-90:e.clientY-r.top-23)+'px';
  l.onanimationend=()=>l.remove();
  sky.appendChild(l);
  showNote(notes[n++%notes.length]);
  if(n>=5){
    document.getElementById('go').hidden=false;
    document.getElementById('release').style.display='none';
    startFireworks();
  }
});
function showNote(text){
  const line=document.getElementById('line');
  line.textContent='';
  text.split(' ').forEach((word,i)=>{
    const s=document.createElement('span');
    s.className='pop';
    s.textContent=word;
    s.style.animationDelay=i*0.12+'s,'+(0.9+i*0.12)+'s';
    line.append(s,' ');
  });
  for(let i=0;i<12;i++){
    const b=document.createElement('i'),angle=i/12*Math.PI*2;
    b.className='burst';
    b.setAttribute('aria-hidden','true');
    b.textContent=i%2?'\u2726':'\u2665';
    b.style.setProperty('--x',Math.cos(angle)*140+'px');
    b.style.setProperty('--y',Math.sin(angle)*80+'px');
    b.onanimationend=()=>b.remove();
    line.appendChild(b);
  }
}
let fireworks=false;
function startFireworks(){
  if(fireworks||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  fireworks=true;
  const c=document.getElementById('fw'),ctx=c.getContext('2d');
  const rockets=[],sparks=[],hues=[330,350,40,20,280];
  let next=0;
  function dot(x,y,size,hue,alpha){
    ctx.fillStyle='hsla('+hue+',100%,72%,'+alpha+')';
    ctx.beginPath();
    ctx.arc(x,y,size,0,Math.PI*2);
    ctx.fill();
  }
  function frame(t){
    requestAnimationFrame(frame);
    const w=c.clientWidth,h=c.clientHeight;
    if(!w)return;
    if(c.width!==w||c.height!==h){c.width=w;c.height=h;}
    ctx.clearRect(0,0,w,h);
    if(t>next){
      rockets.push({x:w*(.1+Math.random()*.8),y:h,top:h*(.12+Math.random()*.4),hue:hues[Math.floor(Math.random()*hues.length)]});
      next=t+350+Math.random()*500;
    }
    for(let i=rockets.length-1;i>=0;i--){
      const r=rockets[i];
      r.y-=h/70;
      for(let j=0;j<6;j++)dot(r.x,r.y+j*7,3-j*.4,r.hue,1-j*.16);
      if(r.y<=r.top){
        for(let j=0;j<60;j++){
          const a=Math.random()*Math.PI*2,v=1+Math.random()*3.5;
          sparks.push({x:r.x,y:r.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:1,hue:r.hue});
        }
        rockets.splice(i,1);
      }
    }
    for(let i=sparks.length-1;i>=0;i--){
      const s=sparks[i];
      s.x+=s.vx;
      s.y+=s.vy;
      s.vx*=.98;
      s.vy=s.vy*.98+.04;
      s.life-=.014;
      if(s.life<=0)sparks.splice(i,1);
      else dot(s.x,s.y,2.2,s.hue,s.life);
    }
  }
  requestAnimationFrame(frame);
}
function particles(id,count,symbols){
  const box=document.getElementById(id);
  for(let i=0;i<count;i++){
    const s=document.createElement('span'),size=Math.random();
    const symbol=symbols[i%symbols.length];
    s.className='p';
    s.setAttribute('aria-hidden','true');
    if(symbol){
      s.textContent=symbol;
      s.style.fontSize=12+size*18+'px';
      s.style.color=['#d9758f','#b44d6c','#fffaf2'][i%3];
    }else{
      s.classList.add('dot');
      s.style.width=s.style.height=2+size*4+'px';
    }
    s.style.left=Math.random()*95+'%';
    s.style.top=Math.random()*95+'%';
    s.style.animationDuration=10+Math.random()*12+'s';
    s.style.animationDelay=-Math.random()*22+'s';
    box.appendChild(s);
  }
}
particles('sky',45,['']);
particles('mail',28,['\u2665','\u2740','\u2726']);

const env=document.getElementById('env');
const mail=document.getElementById('mail'),letter=document.getElementById('letter');
document.getElementById('go').addEventListener('click',()=>document.body.classList.add('arrived'));
let timer;
function closeLetter(){
  clearTimeout(timer);
  mail.classList.remove('reading');
  letter.classList.remove('show');
  env.classList.remove('open');
  env.setAttribute('aria-expanded','false');
}
env.addEventListener('click',()=>{
  if(env.classList.contains('open'))return;
  env.classList.add('open');
  env.setAttribute('aria-expanded','true');
  timer=setTimeout(()=>{
    mail.classList.add('reading');
    letter.classList.add('show');
  },700);
});
document.getElementById('close').addEventListener('click',closeLetter);
document.getElementById('back').addEventListener('click',()=>{
  closeLetter();
  document.body.classList.remove('arrived');
});
const yes=document.getElementById('yes'),no=document.getElementById('no'),reply=document.getElementById('reply');
const pleas=['Are you sure?','Think about it again, please.','Even with all my love?','The yes button is waiting for you.'];
let tries=0,celebrated=false;
document.getElementById('next').addEventListener('click',()=>document.body.classList.replace('arrived','asking'));
document.getElementById('back2').addEventListener('click',()=>document.body.classList.replace('asking','arrived'));
no.addEventListener('click',()=>{
  reply.textContent=pleas[tries++%pleas.length];
  const grow=Math.min(tries,6);
  if(tries>=6)no.style.display='none';
  yes.style.fontSize=(1+grow*.3)+'rem';
  yes.style.padding=(12+grow*5)+'px '+(34+grow*14)+'px';
});
yes.addEventListener('click',()=>{
  reply.textContent='Yayyy! I love you, Ada. Mahal na mahal kita \u2665';
  no.style.display='none';
  if(!celebrated)particles('ask',24,['\u2665','\u2726']);
  celebrated=true;
});