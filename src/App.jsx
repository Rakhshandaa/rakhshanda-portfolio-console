import { useEffect, useRef, useState } from 'react'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import art from './assets/device-reference.png'
import { me } from './data'
import { views, Contact } from './Sections'

const titles = {work:'Selected work',about:'About me',skills:'Technical skills',experience:'Experience',education:'Education',certs:'Certifications',leadership:'Leadership',contact:"Let's talk"}
const hints = {work:'Three projects: networks, AI and ML.',about:'CSE student, AI and ML.',skills:'Languages, frameworks and core CS.',experience:'Interning at AU Small Finance Bank.',education:'SRMIST, CGPA 9.70.',certs:'Courses and hackathons.',leadership:'Clubs and teamwork.',contact:'Email, LinkedIn and GitHub.'}
const O='#EC6426,#AD4017', A='#F8A91F,#BC7512', K='#E4A5CA,#B76F9B', ink='#66271B', cream='#FDE3CF'
// letter, label, section, face+base, ink, centre x, centre y, width, height
const keys = [['P','Projects','work',O,ink,379,590,156,130],['O','About','about',A,ink,580,580,156,130],['R','Skills','skills','#FDE3CF,#CAA58A',ink,782,570,156,130],['T','Experience','experience','#2E573A,#193A23',cream,982,559,156,130],['F','Education','education','#72AC43,#487A26',ink,1184,548,156,130],
['O','Certificates','certs',K,ink,355,783,98,108],['L','Leadership','leadership','#66271B,#40150E',cream,479,776,98,108],['I','Skills','skills',O,ink,602,770,98,108],['O','Say hello','contact',A,ink,728,763,98,108],['✦','Portfolio','work',K,ink,852,756,98,108],['↵',"Let's talk",'contact','#252525,#101010','#fff',1135,745,374,112]]
const out = {target:'_blank',rel:'noopener noreferrer'}
const Social = () => <span className="flex gap-4"><a href={me.github} {...out}>GitHub</a><a href={me.linkedin} {...out}>LinkedIn</a><a href={`mailto:${me.email}`} {...out}>Email</a></span>
export default function App() {
  const reduce = useReducedMotion(), dlg = useRef(null), [closing,setClosing] = useState(false)
  const welcome = `${me.name.split(' ')[0]}'s portfolio`
  const [hot,setHot] = useState(null), [open,setOpen] = useState(null), [typed,setTyped] = useState(''), [wave,setWave] = useState(0)
  const title = hot ? (hot[1]==='Portfolio'?'Explore my portfolio':titles[hot[2]]) : welcome
  useEffect(()=>{ if(reduce){setTyped(title);return} setTyped(''); let i=0,t
    const step=()=>{setTyped(title.slice(0,++i)); if(i<title.length)t=setTimeout(step,110)}
    t=setTimeout(step,350); return ()=>clearTimeout(t) },[title,reduce])
  useEffect(()=>{ if(reduce||hot||open)return; const t=setInterval(()=>!document.hidden&&setWave(w=>w+1),7000); return ()=>clearInterval(t) },[reduce,hot,open])
  useEffect(()=>{ if(!open)return; if(!dlg.current.open)dlg.current.showModal(); dlg.current.scrollTop=0; document.body.style.overflow='hidden'; return ()=>{document.body.style.overflow=''} },[open])
  const close = () => setClosing(true)
  const finish = () => { if(!closing)return; dlg.current.close(); setClosing(false); setOpen(null); setHot(null) }
  const View = open && views[open]
  const leave = useRef()
  const enter = k => { clearTimeout(leave.current); setHot(k) }
  const exit = () => { leave.current=setTimeout(()=>{ if(!document.activeElement?.classList.contains('key'))setHot(null) },350) }
  const nav = ['work','about','skills','experience','education','certs','leadership']

  return <MotionConfig reducedMotion="user"><div className="shell max-w-[1320px] mx-auto min-h-[100dvh] flex flex-col">
    <header className="flex flex-col gap-2.5 pt-[max(1rem,env(safe-area-inset-top))] pb-2 lg:flex-row lg:items-center lg:justify-between lg:gap-3 lg:py-5">
      <nav className="flex flex-nowrap items-center gap-5 overflow-x-auto whitespace-nowrap w-full py-1 pr-6 no-scrollbar nav-fade lg:w-auto lg:gap-4 lg:overflow-visible lg:py-0 lg:pr-0">{nav.map(s=><button key={s} className="shrink-0 py-1 lg:py-0" onClick={()=>setOpen(s)}>{titles[s]}</button>)}</nav>
      <div className="flex justify-start lg:justify-end text-sm lg:text-base"><Social/></div>
    </header>
    <main className="flex-1">
      <section className="text-center pt-5 pb-6 sm:pt-6 sm:pb-0">
        <h1 className="text-[clamp(1.7rem,7.2vw,2.5rem)] sm:text-5xl md:text-6xl font-bold leading-[1.15] md:leading-none tracking-tight md:tracking-normal text-balance">Hi, I’m <span className="text-[#E4A5CA]">{me.name}</span></h1>
        <p className="text-stone-400 mt-3 text-sm sm:text-base max-w-[34ch] sm:max-w-none mx-auto leading-relaxed">Computer Science student specialising in AI and ML, building full-stack applications.</p>
        <div className="device mt-4 sm:mt-0 w-[calc(100%+1rem)] -mx-2 sm:w-full sm:mx-auto">
          <img src={art} alt="" />
          <div className="screen"><small><b>{typed===title?'READY':'TYPING'}</b></small>
            <h2 aria-label={title}><span aria-hidden="true">{typed}<i/></span></h2><small>{hot?hints[hot[2]]:'A curious mind. A world of possibilities.'}</small></div>
          {keys.map((k,n)=>{ const [ch,label,id,col,fg,x,y,w,h]=k, [face,base]=col.split(',')
            return <button key={n} className="key" aria-label={`${label}: ${titles[id]}`} onMouseEnter={()=>enter(k)} onMouseLeave={exit} onFocus={()=>enter(k)} onBlur={exit} onClick={()=>setOpen(id)}
              style={{left:`${(x-w/2)/15.36}%`,top:`${(y-h/2)/10.24}%`,width:`${w/15.36}%`,height:`${h/10.24}%`,background:base}}>
              <motion.span key={wave} className="lift" style={{color:fg}}
                animate={{y:wave&&!hot?['-6%','-32%','-2%','-11%','-6%']:hot===k?'-23%':'-6%'}} whileTap={{y:'0%'}}
                transition={wave&&!hot?{duration:1.1,delay:n*.085}:{type:'spring',stiffness:500,damping:18}}>
                <span className="cap" style={{background:face}}><b>{ch}</b><em>{label}</em></span></motion.span></button>})}
        </div>
      </section>
      <section className="border-t border-white/10 py-10 sm:py-16 grid md:grid-cols-2 gap-6">
        <h2 className="text-3xl sm:text-4xl font-bold">Good code starts with hello.</h2>
        <div><Contact/></div>
      </section>
    </main>
    <footer className="border-t border-white/10 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] flex flex-wrap justify-between gap-3 text-sm sm:text-base text-stone-400"><span>{me.name}, The Portfolio Console</span><Social/></footer>
    {open && <dialog ref={dlg} aria-label={titles[open]} onCancel={e=>{e.preventDefault();close()}}>
      <motion.div className="stage" initial={{opacity:0,y:80,scale:.96,filter:'blur(10px)'}} animate={closing?{opacity:0,y:60,scale:.97,filter:'blur(8px)'}:{opacity:1,y:0,scale:1,filter:'blur(0px)'}} transition={{duration:reduce?0:.45,ease:[.22,1,.36,1]}} onAnimationComplete={finish}>
        <div className="bar"><nav>{[...nav,'contact'].map(n=><button key={n} className="shrink-0" aria-current={n===open} onClick={()=>setOpen(n)}>{titles[n]}</button>)}</nav><button className="btn solid shrink-0" onClick={close}>Back</button></div>
        <motion.div key={open} className="max-w-6xl mx-auto px-4 sm:px-5 pb-[calc(5rem+env(safe-area-inset-bottom))]" initial={{opacity:0}} animate={{opacity:1}}>
          {open!=='contact'&&<motion.h2 className="title serif" initial={{y:50,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:.15}}>{titles[open]}</motion.h2>}
          <View/></motion.div></motion.div></dialog>}
    </div></MotionConfig>
}
