import { useState } from 'react'
import { motion } from 'framer-motion'
import { me, projects, skills, internship, leadership, certs } from './data'

const icons = import.meta.glob('/node_modules/devicon/icons/{cplusplus,java,python,javascript,c,react,html5,css3,tailwindcss,flask,fastapi,nodejs,express,mysql,mongodb,git,github,vscode}/*-original.svg',{eager:true,query:'?url',import:'default'})
const alias = {'C++':'cplusplus','React.js':'react',HTML:'html5',CSS:'css3','Tailwind CSS':'tailwindcss','Node.js':'nodejs','Express.js':'express','VS Code':'vscode'}
const icon = n => { const s=alias[n]||n.toLowerCase(); return icons[`/node_modules/devicon/icons/${s}/${s}-original.svg`] }
const out = {target:'_blank',rel:'noopener noreferrer'}
const R = ({children,d=0,className=''}) => <motion.div className={className} initial={{opacity:0,y:36}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{type:'spring',stiffness:90,damping:18,delay:d}}>{children}</motion.div>
const Link = ({href,label,missing}) => href ? <a className="btn" href={href} {...out}>{label}</a> : <span className="btn empty">{missing}</span>
const Chips = ({list}) => <ul className="flex flex-wrap gap-2">{list.map(x=><li key={x} className="chip">{x}</li>)}</ul>
const spot = e => { const r=e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--x',e.clientX-r.left+'px'); e.currentTarget.style.setProperty('--y',e.clientY-r.top+'px') }

const looks = [['#EC6426',['Capture','Parse','Inspect','Rebuild flows']],['#F8A91F',['Upload','Chunk','LLaMA-3','Summary']],['#72AC43',['Article','Tokenise','TF-IDF','Classify']]]
function Work() {
  const [open,setOpen] = useState(null)
  return projects.map((p,i)=>{ const [c,flow]=looks[i]; return <R key={p.title}><article className="grid lg:grid-cols-12 gap-8 py-16 border-t border-white/10" style={{'--c':c}}>
    <figure className={`visual lg:col-span-7 ${i%2?'lg:order-2':''}`} onPointerMove={spot}>
      {p.image ? <img src={p.image} alt={`${p.title} screenshot`}/> : <><ol>{flow.map((s,n)=><motion.li key={s} initial={{opacity:0,x:-20}} whileInView={{opacity:1,x:0}} transition={{delay:.2+n*.12}} style={{marginLeft:`${n*9}%`}}>{s}</motion.li>)}</ol><figcaption>Concept diagram, not a product screenshot</figcaption></>}
    </figure>
    <div className="lg:col-span-5 space-y-5">
      <b className="num">0{i+1}</b><h3 className="serif text-3xl md:text-4xl">{p.title}</h3><p className="text-stone-300">{p.text}</p>
      <ul className="space-y-1">{p.features.map(f=><li key={f} className="feature">{f}</li>)}</ul><Chips list={p.tech}/>
      <div className="flex flex-wrap gap-3"><Link href={p.link} label="GitHub" missing="GitHub link to add"/>{p.demo&&<Link href={p.demo} label="Live demo"/>}
        <button className="btn" aria-expanded={open===i} onClick={()=>setOpen(open===i?null:i)}>{open===i?'Hide case study':'Read case study'}</button></div>
      {open===i&&<motion.dl initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} className="case">
        <dt>How it flows</dt><dd>{flow.join(', then ')}.</dd><dt>Problem</dt><dd>{p.problem||'[Add the problem you set out to solve]'}</dd>
        <dt>My role and challenges</dt><dd>{p.role||'[Add your role and a challenge you solved]'}</dd><dt>Outcome</dt><dd>{p.outcome||'[Add a real result]'}</dd></motion.dl>}
    </div></article></R> })
}
const About = () => <div className="grid md:grid-cols-12 gap-10">
  <R className="md:col-span-7"><p className="serif text-3xl md:text-5xl leading-tight">I like turning practical problems into working software.</p>
    <p className="mt-8 text-stone-300 max-w-xl">Third-year Computer Science Engineering student specialising in AI and ML, with a foundation in software development, DSA, OOP, DBMS and Operating Systems. Friends call me {me.short}.</p></R>
  <R d={.15} className="md:col-span-5">{me.photo?<img className="photo" src={me.photo} alt={me.name}/>:<div className="photo">Your photograph goes here</div>}</R>
  <R className="md:col-span-12 grid grid-cols-2 md:grid-cols-4 gap-6 border-y border-white/10 py-8">{[['9.70','CGPA'],['2','semesters with a 10.00 SGPA'],['3','featured projects'],['5','NPTEL courses']].map(([a,b])=><div key={b}><b className="num">{a}</b><p>{b}</p></div>)}</R>
  <R className="md:col-span-5"><h3>Studying</h3><p>B.Tech CSE (AI and ML), SRM Institute of Science and Technology, Kattankulathur, 2024–2028</p></R>
  <R className="md:col-span-7"><h3 className="mb-3">Interests</h3><Chips list={['Full-stack development','AI/ML technologies','Practical problem solving']}/></R></div>

const names = {Programming:'Programming languages',Frontend:'Frontend development',Backend:'Backend development',Tools:'Tools and platforms','Core CS':'Core computer science'}
const Skills = () => <div className="grid md:grid-cols-2 gap-x-12">{Object.entries(skills).map(([k,v],i)=><R key={k} d={(i%2)*.1} className="py-8 border-t border-white/10"><h3 className="serif text-2xl mb-5">{names[k]||k}</h3>
  <ul className="grid grid-cols-3 gap-3">{v.map(s=><motion.li key={s} className="tile" whileHover={{y:-6}}>{icon(s)?<img src={icon(s)} alt=""/>:<b>{s.split(' ').map(w=>w[0]).join('').slice(0,3)}</b>}<span>{s}</span></motion.li>)}</ul></R>)}</div>

const Time = ({items}) => <ol className="time">{items.map(([when,what,body])=><li key={what}><motion.i initial={{scale:0}} whileInView={{scale:1}}/><R className="grid md:grid-cols-4 gap-3"><span className="serif text-2xl text-[#F8A91F]">{when}</span><div className="md:col-span-3"><h3 className="text-2xl">{what}</h3>{body}</div></R></li>)}</ol>
const Education = () => <Time items={[['2024–2028','SRM Institute of Science and Technology',<><p>B.Tech CSE with AI and ML. CGPA 9.70.</p><div className="bars">{[9.41,10,9.4,10].map((g,n)=><div key={n}><b>{g.toFixed(2)}</b><motion.i initial={{height:0}} whileInView={{height:g*12}}/><span>Sem {n+1}</span></div>)}</div></>],['XII','Class XII',<p className="num">96%</p>],['X','Class X',<p className="num">93.6%</p>]]}/>
const Experience = () => <Time items={[[internship.dates,internship.org,<><p className="mb-4">{internship.role} (current internship)</p>{internship.points.map(p=><p key={p} className="case mb-3">{p}</p>)}</>]]}/>

const Certs = () => <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{certs.map((c,i)=>{ const m=c.match(/^(.*) \((.*)\)$/), name=m?m[1]:c, by=m?m[2]:'[Issuing organisation]'
  return <R key={c} d={(i%3)*.08}><motion.article whileHover={{y:-8}} className="cert"><div>Certificate image (optional)</div><h3>{name}</h3><p>{by}</p><p className="text-stone-500">[Year] · [Verification link]</p></motion.article></R>})}</div>
const Leadership = () => <div>{leadership.map((l,i)=><R key={l}><p className={`serif text-2xl md:text-4xl py-8 border-t border-white/10 ${i%2?'md:pl-40':''}`}>{l}</p></R>)}</div>

export function Contact({heading}) {
  const [done,setDone] = useState(false)
  return <div className="contact" onPointerMove={spot}>{heading&&<h2 className="serif text-4xl md:text-7xl max-w-3xl">Have something interesting in mind?</h2>}
    {[['Email',me.email,`mailto:${me.email}`],['LinkedIn','Connect with me',me.linkedin],['GitHub','See my code',me.github]].map(([a,b,h])=><a key={a} className="row" href={h} {...out}><span>{a}</span><small>{b}</small></a>)}
    <div className="flex flex-wrap gap-3 mt-6"><a className="btn solid" href={`mailto:${me.email}?subject=Let's talk`}>Let’s talk</a>
      <button className="btn" onClick={()=>navigator.clipboard?.writeText(me.email).then(()=>setDone(true))}>{done?'Email copied':'Copy email'}</button>
      {me.resume?<a className="btn" href={me.resume} download>Download resume</a>:<span className="btn empty">Resume to add</span>}
      <a className="btn" href={`tel:${me.phone.replace(/ /g,'')}`}>{me.phone}</a></div></div>
}
export const views = {work:Work,about:About,skills:Skills,experience:Experience,education:Education,certs:Certs,leadership:Leadership,contact:()=> <Contact heading/>}
