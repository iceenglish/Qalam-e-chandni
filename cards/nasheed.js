// The nasheed for every card. Keep nasheed.js and nasheed.m4a in the same folder as the card.
// It starts with the guest's first tap, because phones do not allow sound before that.
// On the website all demos share one player, so the nasheed is downloaded only once.
{
const me=document.currentScript,file=new URL('nasheed.m4a',me.src).href;let home=window;try{if(parent!==window&&parent.document)home=parent}catch(e){}
const song=home.qalamNasheed||(home.qalamNasheed=new home.Audio(file));if(home!==window){song.pause();song.currentTime=0;addEventListener('pagehide',()=>song.pause())}else song.preload='none';song.loop=true;song.volume=.7;
let b=document.getElementById(me.dataset.button||''),want=true,started=false,resume=false;
if(!b){b=document.createElement('button');b.style.cssText='position:fixed;z-index:120;left:max(12px,calc(50% - 248px));bottom:calc('+(me.dataset.bottom||'14px')+' + env(safe-area-inset-bottom,0px));width:46px;height:46px;padding:0;border:1px solid #ffffff80;border-radius:50%;background:#1a1220b8;color:#fff;font:600 20px/1 Georgia,serif;cursor:pointer';b.textContent='♪';document.body.append(b)}
b.type='button';
const show=()=>{const on=!song.paused;b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Pause nasheed':'Play nasheed');b.style.opacity=on?1:.65;b.style.textDecoration=on?'none':'line-through'};
const play=()=>song.play().then(()=>{started=true},()=>{});
song.onplay=song.onpause=show;song.onerror=()=>{b.hidden=true;b.style.display='none'};show();
const first=e=>{if(started||!want){stop();return}if(b.contains(e.target))return;play().then(()=>started&&stop())},EV=['pointerup','click','keydown'],stop=()=>EV.forEach(n=>removeEventListener(n,first,true));
EV.forEach(n=>addEventListener(n,first,true));
for(const n of['pointerdown','pointerup'])b.addEventListener(n,e=>e.stopPropagation());
b.addEventListener('click',e=>{e.stopPropagation();want=song.paused;want?play():song.pause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){resume=!song.paused;song.pause()}else if(resume)play()});
}
