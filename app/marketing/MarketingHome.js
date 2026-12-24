'use client';
import { useEffect, useRef } from 'react';
const steps = [
 ['◷','15 min','Talk it through','The call informs intake and the draft scope.','Scope draft · nothing has started'],
 ['▤','Before kickoff','Approve and hand off','We confirm files and access with your project owner.','Scope approved · waiting on test access'],
 ['▶','As little as 72 hours','Start the sprint','The clock starts once the scope is approved and the handoff is ready.','Ready to start · access confirmed'],
 ['✓','4-week sprint','Get your outcome','See where learners got stuck and what to fix first.','Delivered · clips and prioritized fixes'],
];
export default function MarketingHome({ markup }) {
 const ref = useRef(null);
 useEffect(() => {
  const root = ref.current, abort = new AbortController();
  const byId = name => root.querySelector('#journey-' + name);
  const views = [...root.querySelectorAll('[data-view]')];
  const tabs = [...root.querySelectorAll('[data-step]')];
  const jumps = [...root.querySelectorAll('[data-jump]')];
  let index=0;
  const next=byId('next'), back=byId('back');
  const render = n => {
   index=n;
   ['icon','time','title','detail','status'].forEach((name,k) => { byId(name).textContent=steps[n][k]; });
   byId('count').textContent='0'+(n+1)+' / 04';
   back.disabled=n===0;
   next.textContent=n===steps.length-1?'Replay':'Next';
   jumps.forEach((j,k)=>k===n ? j.setAttribute('aria-current','step') : j.removeAttribute('aria-current'));
  };
  const on=(node,fn)=>node.addEventListener('click',fn,{signal:abort.signal});
  tabs.forEach(tab=>on(tab,()=>{
   tabs.forEach(other=>other.setAttribute('aria-pressed',String(other===tab)));
   views.forEach(v=>{v.hidden=v.dataset.view!==tab.dataset.step;});
  }));
  on(back,()=>render(Math.max(0,index-1)));
  on(next,()=>render((index+1)%steps.length));
  jumps.forEach((jump,k)=>on(jump,()=>render(k)));
  const visual=root.querySelector('.hero-visual');
  const seen=new IntersectionObserver(([entry])=>visual.classList.toggle('hv-wait',!entry.isIntersecting),{threshold:Math.min(.85,.8*window.innerHeight/visual.offsetHeight)});
  seen.observe(visual);
  // Skip the wait: every part of the opening is timed from the 2.4s mark.
  on(visual.querySelector('.hv-open'),()=>visual.getAnimations({subtree:true}).forEach(a=>{a.currentTime=Math.max(Number(a.currentTime),2400);}));
  return ()=>{abort.abort();seen.disconnect();};
 }, [markup]);
 return <div className="ws-release-home" ref={ref} dangerouslySetInnerHTML={{ __html: markup }} />;
}
