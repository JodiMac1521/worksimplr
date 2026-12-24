'use client';

import { useEffect, useRef, useState } from 'react';

const paths = [
  {
    "color": "#ff983e",
    "d": "M341 92C335 98 314 139 305 132C295 125 288 49 285 47C281 46 292 116 285 125C278 134 223 109 242 101C262 94 396 73 403 78C410 82 302 133 285 127C268 121 287 45 303 42C319 40 393 100 382 110C371 120 242 96 235 104C228 112 334 163 337 159C341 155 244 83 254 79C264 75 406 133 398 135C391 138 223 100 209 93C195 86 308 90 314 93C320 95 245 110 246 108C247 106 320 70 320 81C320 92 257 153 248 172C238 191 260 189 262 196C264 203 262 209 262 212"
  },
  {
    "color": "#ffd0a6",
    "d": "M419 100C380 103 193 123 182 118C172 112 336 66 357 66C378 67 329 123 307 121C285 119 208 53 226 55C244 56 414 123 414 129C414 136 245 99 226 94C207 89 294 96 301 99C308 102 274 120 268 110C261 101 259 39 263 43C266 48 288 132 287 138C287 144 266 76 262 79C258 82 268 156 264 156C260 157 222 97 240 83C259 68 373 62 375 69C378 77 269 123 254 127C240 131 286 87 290 94C295 102 282 155 280 172C278 189 280 189 280 196C280 203 280 209 280 212"
  },
  {
    "color": "#8fb8e6",
    "d": "M208 154C223 139 280 75 299 67C318 60 336 101 320 110C304 119 218 130 202 121C186 112 210 51 224 56C238 61 296 143 286 151C275 158 142 110 160 101C178 92 388 90 395 97C401 103 210 146 197 139C185 133 320 66 322 58C323 49 200 81 207 89C214 96 355 98 363 103C371 108 265 121 255 118C245 115 297 86 302 85C308 84 302 116 290 110C278 104 224 47 230 48C237 48 314 91 328 111C341 132 317 158 312 172C307 186 300 189 298 196C296 203 298 209 298 212"
  }
];
const labels = [
  {
    "text": "SCOPE",
    "delay": 1.1,
    "x": -90,
    "y": -87,
    "a": -13,
    "color": "#ffd0a6"
  },
  {
    "text": "ONBOARD",
    "delay": 1.6300000000000001,
    "x": 65,
    "y": -90,
    "a": 10,
    "color": "#8fb8e6"
  },
  {
    "text": "TRAIN",
    "delay": 2.16,
    "x": -110,
    "y": 70,
    "a": -8,
    "color": "#ff983e"
  },
  {
    "text": "GET PAID",
    "delay": 2.6900000000000004,
    "x": 153,
    "y": -8,
    "a": 14,
    "color": "#ffd0a6"
  },
  {
    "text": "MANAGE",
    "delay": 3.22,
    "x": -122,
    "y": 12,
    "a": -12,
    "color": "#8fb8e6"
  },
  {
    "text": "CHECK THE WORK",
    "delay": 3.7500000000000004,
    "x": 106,
    "y": 86,
    "a": 5,
    "color": "#ffd0a6"
  }
];
const colors = ['#ff983e','#ffd0a6','#8fb8e6'];

const animationCSS = `
.ws-about-motion{position:relative;margin:26px auto 0;background:#0a2342;border:1px solid rgba(255,255,255,.10);border-radius:22px;padding:18px 22px 20px;overflow:hidden;text-align:center}
.ws-about-motion svg{width:100%;height:auto;display:block;overflow:visible}
.ws-about-motion .mm-mobile{display:none}
.ws-about-motion .mm-draw{stroke-dasharray:1;stroke-dashoffset:0}
.ws-about-motion .mm-burst{opacity:0;transform-origin:0 0;paint-order:stroke fill;stroke:#0a2342;stroke-width:1.5px;stroke-linejoin:round;letter-spacing:.4px}
.ws-about-motion .mm-playing .mm-draw{stroke-dashoffset:1;animation:mmDraw var(--dur,1s) var(--delay,0s) ease-out forwards}
.ws-about-motion .mm-playing .mm-in{--dur:.74s}
.ws-about-motion .mm-playing .mm-0{--dur:1.64s;--delay:.74s}
.ws-about-motion .mm-playing .mm-1{--dur:1.64s;--delay:.98s}
.ws-about-motion .mm-playing .mm-2{--dur:1.64s;--delay:1.73s}
.ws-about-motion .mm-playing .mm-exit{--delay:3.12s;--dur:.53s}
.ws-about-motion .mm-playing .mm-straight{--delay:3.53s;--dur:1.02s}
.ws-about-motion .mm-playing .mm-burst{animation:mmPop .49s var(--delay) both}
.ws-about-motion .mm-playing .mm-brand{opacity:0;animation:mmAppear .33s 3.32s forwards}
.ws-about-motion .mm-playing .mm-result{opacity:0;animation:mmAppear .49s 4.30s forwards}
.ws-about-motion .mm-playing .mm-arrow{opacity:0;animation:mmAppear .12s 4.55s forwards}
@keyframes mmDraw{to{stroke-dashoffset:0}}
@keyframes mmAppear{from{opacity:0}to{opacity:1}}
@keyframes mmPop{0%{opacity:0;transform:translate(0,0) scale(.18) rotate(-12deg)}16%{opacity:1;transform:translate(calc(var(--dx)*.6),calc(var(--dy)*.6)) scale(1.12) rotate(var(--angle))}42%{opacity:1;transform:translate(var(--dx),var(--dy)) scale(1) rotate(var(--angle))}76%{opacity:.85;transform:translate(calc(var(--dx)*.55),calc(var(--dy)*.55)) scale(.85) rotate(var(--angle))}100%{opacity:0;transform:translate(0,0) scale(.15) rotate(12deg)}}
.ws-about-motion .mm-replay-surface{appearance:none;display:block;width:100%;font:inherit;border:0!important;background:transparent!important;color:inherit;padding:0!important;margin:0;cursor:pointer}
.ws-about-motion .mm-replay-surface:focus-visible{outline:2px solid #ff983e;outline-offset:4px;border-radius:12px}
.ws-about-motion .mm-replay-surface>span{display:block}
@media(max-width:620px){.ws-about-motion{padding:14px 8px 16px}.ws-about-motion .mm-desktop{display:none}.ws-about-motion .mm-mobile{display:block}}
@media(prefers-reduced-motion:reduce){.ws-about-motion .mm-playing *{animation:none!important;opacity:1!important;stroke-dashoffset:0!important}.ws-about-motion .mm-playing .mm-burst{opacity:0!important}}
`;

function Diagram({ mobile }) {
  const transform = mobile ? 'translate(30 36)' : 'translate(150 45)';
  const origin = mobile ? 'translate(315 147)' : 'translate(435 156)';
  const exitPaths = mobile
    ? ['M292 248C292 266 314 273 314 280','M310 248C310 267 314 274 314 280','M328 248C328 266 314 273 314 280']
    : ['M412 257C412 291 448 298 523 298','M430 257C430 291 448 298 523 298','M448 257C448 289 469 298 523 298'];
  return (
    <svg className={mobile ? 'mm-mobile' : 'mm-desktop'} viewBox={mobile ? '0 0 620 425' : '0 0 1000 360'} aria-hidden="true" focusable="false">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4">
        <path className="mm-draw mm-in" pathLength="1" stroke={colors[0]} d={mobile ? 'M26 144H186C206 144 210 143 224 139' : 'M55 153H250C272 153 280 151 312 146'} />
        <circle cx={mobile ? '26' : '55'} cy={mobile ? '144' : '153'} r="4.8" fill={colors[0]} />
        <g transform={transform}>{paths.map((p,i) => <path key={i} className={'mm-draw mm-'+i} pathLength="1" stroke={p.color} d={p.d}/>)}</g>
        {exitPaths.map((d,i) => <path key={i} className="mm-draw mm-exit" pathLength="1" stroke={colors[i]} d={d}/>)}
        <path className="mm-draw mm-straight" pathLength="1" stroke={colors[0]} d={mobile ? 'M314 280V337' : 'M523 298H941'} />
        <path className="mm-arrow" stroke={colors[0]} d={mobile ? 'M300 324L314 337L328 324' : 'M925 281L941 298L925 315'} />
      </g>
      <text x={mobile ? '26' : '55'} y={mobile ? '116' : '125'} fill="#f5f1e8" fontSize={mobile ? '28' : '24'} fontWeight="700">Find talent.</text>
      <g transform={origin}>{labels.map(label => <text key={label.text} className="mm-burst" style={{'--delay':(label.delay*.82)+'s','--dx':(mobile ? label.x*.78 : label.x)+'px','--dy':label.y+'px','--angle':label.a+'deg'}} x="0" y="0" textAnchor="middle" dominantBaseline="middle" fill={label.color} fontSize={mobile ? '29' : '25'} fontWeight="800">{label.text}</text>)}</g>
      <g className="mm-brand">
        <rect x={mobile ? '205' : '530'} y={mobile ? '274' : '274'} width={mobile ? '218' : '172'} height="48" rx="24" fill="#ff983e"/>
        <text x={mobile ? '314' : '616'} y={mobile ? '305' : '304'} textAnchor="middle" fill="#0a2342" fontSize={mobile ? '26' : '20'} fontWeight="700">Work Simplr</text>
      </g>
      <g className="mm-result">
        <text x={mobile ? '314' : '936'} y={mobile ? '371' : '232'} textAnchor={mobile ? 'middle' : 'end'} fill="#fff" fontSize={mobile ? '32' : '29'} fontWeight="700">We clear your plate.</text>
        <text x={mobile ? '314' : '936'} y={mobile ? '407' : '263'} textAnchor={mobile ? 'middle' : 'end'} fill="#ff983e" fontSize={mobile ? '29' : '23'} fontStyle="italic" fontWeight="700">You make the call.</text>
      </g>
    </svg>
  );
}

export default function MessyMiddle() {
  const ref = useRef(null);
  const [run, setRun] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) {
      setPlaying(true); setRun(n=>n+1); return;
    }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(e=>e.isIntersecting)) {
        setPlaying(true); setRun(n=>n+1); observer.disconnect();
      }
    }, {threshold:.22});
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <figure className="ws-about-motion" ref={ref} aria-label="Find talent. Scope, onboard, train, pay, manage and check the work. Work Simplr manages the messy middle. We clear your plate. You make the call.">
      <style>{animationCSS}</style>
      <button className="mm-replay-surface" type="button" aria-label="Replay the messy-middle animation" title="Replay animation" onClick={()=>{setPlaying(true);setRun(n=>n+1)}}>
        <span key={run} className={playing ? 'mm-playing' : ''}><Diagram mobile={false}/><Diagram mobile={true}/></span>
      </button>
    </figure>
  );
}


const boxCSS = `
.ws-about-openbox{margin:0;width:100%;text-align:center}
.ws-about-openbox svg{display:block;width:100%;height:auto;overflow:visible}
.ws-about-openbox .box-lid-closed{opacity:0}
.ws-about-openbox .box-replay-surface{appearance:none;background:transparent!important;border:0!important;width:100%;display:block;color:inherit;font:inherit;cursor:pointer;padding:0!important;margin:0}
.ws-about-openbox .box-replay-surface:focus-visible{outline:2px solid #ff983e;outline-offset:4px;border-radius:12px}
.ws-about-openbox .box-waiting .box-lid-closed{opacity:1}
.ws-about-openbox .box-waiting .box-flap,.ws-about-openbox .box-waiting .box-word,.ws-about-openbox .box-waiting .box-rays{opacity:0}
.ws-about-openbox .box-flap{transform-box:fill-box;transform-origin:center bottom}
.ws-about-openbox .box-word{transform-origin:0 0}
.ws-about-openbox .box-playing .box-lid-closed{opacity:1;animation:boxClosed .55s .6s ease-in forwards}
.ws-about-openbox .box-playing .box-flap{opacity:0;animation:boxOpen .65s .8s cubic-bezier(.2,.75,.3,1) forwards}
.ws-about-openbox .box-playing .box-word{opacity:0;animation:boxReveal .70s var(--delay) cubic-bezier(.2,.75,.3,1) forwards}
.ws-about-openbox .box-playing .box-rays{opacity:0;animation:boxRay .5s 1.5s forwards}
@keyframes boxClosed{to{opacity:0}}
@keyframes boxOpen{from{opacity:0;transform:scaleY(.08)}to{opacity:1;transform:scaleY(1)}}
@keyframes boxReveal{from{opacity:0;transform:translateY(var(--rise)) scale(.5)}to{opacity:1;transform:translateY(0) scale(1)}}
@keyframes boxRay{to{opacity:.5}}
@media(prefers-reduced-motion:reduce){.ws-about-openbox .box-waiting .box-flap,.ws-about-openbox .box-waiting .box-word{opacity:1!important}.ws-about-openbox .box-waiting .box-rays{opacity:.5!important}.ws-about-openbox .box-waiting .box-lid-closed{opacity:0!important}.ws-about-openbox .box-playing .box-flap,.ws-about-openbox .box-playing .box-word{animation:none!important;opacity:1!important;transform:none} .ws-about-openbox .box-playing .box-rays{animation:none!important;opacity:.5!important}.ws-about-openbox .box-playing .box-lid-closed{opacity:0!important}}
`;

const boxWords = [
 {text:'Scope',x:142,y:49,angle:-8,color:'#ffd0a6',delay:1.45},
 {text:'Recruit',x:260,y:39,angle:0,color:'#ff983e',delay:1.59},
 {text:'Train',x:378,y:55,angle:8,color:'#ffd0a6',delay:1.23},
 {text:'Manage',x:138,y:102,angle:-5,color:'#8fb8e6',delay:1.87},
 {text:'Pay / EOR',x:260,y:110,angle:0,color:'#ffd0a6',delay:2.01},
 {text:'Quality checks',x:380,y:105,angle:7,color:'#8fb8e6',delay:2.15}
];

export function OpenBox() {
  const ref=useRef(null);
  const [phase,setPhase]=useState('static');
  const [run,setRun]=useState(0);
  useEffect(()=>{
    const el=ref.current;
    if(!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setPhase('waiting');
    if(!('IntersectionObserver' in window)){setPhase('playing');return;}
    const observer=new IntersectionObserver(entries=>{
      if(entries.some(e=>e.isIntersecting&&e.intersectionRatio>=.60)){
        setPhase('playing');setRun(n=>n+1);observer.disconnect();
      }
    },{threshold:.6});
    observer.observe(el);
    return ()=>observer.disconnect();
  },[]);
  const replay=()=>{setPhase('playing');setRun(n=>n+1)};
  return (
    <figure className="ws-about-openbox" ref={ref} aria-label="The Work Simplr black box opens to reveal scoping, recruiting, training, managing, payment and quality checks.">
      <style>{boxCSS}</style>
      <button className="box-replay-surface" type="button" aria-label="Replay the black box animation" title="Replay animation" onClick={replay}>
      <svg key={run} className={phase==='playing'?'box-playing':phase==='waiting'?'box-waiting':''} viewBox="0 0 520 330" aria-hidden="true" focusable="false">
        <g fill="none" stroke="#ff982f" strokeWidth="2.2" strokeLinejoin="round">
          <path fill="#000000" d="M96 183 259 132 421 183 259 240Z"/>
          <path fill="#000000" d="M96 183 259 240 259 313 96 254Z"/>
          <path fill="#080808" d="M259 240 421 183 421 254 259 313Z"/>
          <path className="box-flap" fill="#101010" d="M96 183 45 138 201 82 259 132Z"/>
          <path className="box-flap" fill="#0b0b0b" d="M259 132 319 83 477 138 421 183Z"/>
          <path className="box-lid-closed" fill="#141414" d="M96 183 259 132 421 183 259 240Z"/>
          <g className="box-rays" opacity=".5" strokeDasharray="4 7">
            <path d="M259 154V62"/><path d="M214 166 150 52"/><path d="M303 166 377 53"/>
          </g>
        </g>
        {boxWords.map(w=><g key={w.text} transform={`translate(${w.x} ${w.y}) rotate(${w.angle})`}><text x="0" y="0" className="box-word" textAnchor="middle" fontWeight="700" fontSize="19" fill={w.color} style={{'--rise':(160-w.y)+'px','--delay':w.delay+'s'}}>{w.text}</text></g>)}
        <text x="173" y="235" fill="#ff983e" fontSize="20" fontWeight="700" textAnchor="middle" transform="rotate(20 173 235)">Work</text>
        <text x="338" y="241" fill="#ff983e" fontSize="20" fontWeight="700" textAnchor="middle" transform="rotate(-20 338 241)">Simplr</text>
      </svg>
      </button>
    </figure>
  );
}


export function StudentPayCount(){
  const ref=useRef(null);
  const [amount,setAmount]=useState(1000000);
  useEffect(()=>{
    const el=ref.current;
    if(!el||window.matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
    let animation=0,observer;
    setAmount(0);
    const start=()=>{
      let started=0;
      const tick=(now)=>{
        if(!started)started=now;
        const progress=Math.min((now-started)/1400,1);
        const eased=1-Math.pow(1-progress,2);
        setAmount(progress===1?1000000:Math.floor(eased*1000)*1000);
        if(progress<1)animation=requestAnimationFrame(tick);
      };
      animation=requestAnimationFrame(tick);
    };
    observer=new IntersectionObserver(entries=>{
      if(entries.some(e=>e.isIntersecting&&e.intersectionRatio>=.6)){observer.disconnect();start();}
    },{threshold:.6});
    observer.observe(el);
    return ()=>{observer.disconnect();if(animation)cancelAnimationFrame(animation);};
  },[]);
  return <strong ref={ref} style={{fontVariantNumeric:'tabular-nums',minHeight:'1.2em'}}>
    <span className="about-sr-only">$1M+</span>
    <span aria-hidden="true" style={{fontFamily:'inherit',fontSize:'inherit',color:'inherit'}}>{amount>=1000000?'$1M+':amount===0?'$0':'$'+Math.round(amount/1000)+'K'}</span>
  </strong>;
}
