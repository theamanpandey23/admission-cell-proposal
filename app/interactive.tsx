"use client";
import {useState,useEffect,useRef,useSyncExternalStore} from "react";
import LogoLoop from "@/components/LogoLoop";
import {motion as m, AnimatePresence, useScroll, useSpring, useMotionValueEvent} from "motion/react";
import SplitText from "@/components/SplitText";
import ShinyText from "@/components/ShinyText";
import {Plus,Pause,Play,Landmark,BookOpen,FileText,Users,ListChecks,ImageIcon,Handshake,MessagesSquare,Package,Headset,ZoomIn} from "lucide-react";
import Image from "next/image";
import { ArrowUpRight,Menu,X,ChevronLeft,ChevronRight,MapPin,Copy,Check,PhoneCall,Mail } from "lucide-react";
import {nav,photos,universities} from "./data";

const motionQuery = "(prefers-reduced-motion: reduce)";
function subscribeMotion(update:()=>void){
 const media=window.matchMedia(motionQuery);
 media.addEventListener("change",update);
 return ()=>media.removeEventListener("change",update);
}
function useReducedMotion(){
 return useSyncExternalStore(subscribeMotion,()=>window.matchMedia(motionQuery).matches,()=>false);
}

export function Logo({navbar=false}:{navbar?:boolean}){
 return <a href="#home" className="brand" aria-label="Wizard-Tech Admission Cell home">
 {navbar ? (
  <Image src="/images/admission-cell-navbar.png" alt="Wizard-Tech Admission Cell" width={1600} height={290} unoptimized loading="eager" className="min-[1101px]:-translate-x-[14px]" style={{width:"min(214px, calc(92vw - 136px))",height:"auto"}}/>
 ) : (<>
 <svg viewBox="0 0 58 48" width="52" aria-hidden="true"><path fill="#ffc400" d="M0 15 31 3l26 10-30 11zM11 21v12l4 2V22zM3 18v15l-2 6h6l-2-6V19z"/><path fill="white" d="m16 23 8 3 1 8 6-9 5-2 1 9 8-12 7-3-14 24-6 2-1-10-7 11-5-2z"/></svg>
 <span>Wizard-Tech<strong>Admission <em>Cell</em></strong></span>
 </>)}</a>
}
export function Partner(){return <a className="btn" href="#enquiry">Become a Partner <ArrowUpRight size={18}/></a>}
function ContactActions(){
 return <div className="contact-actions">
  <a href="tel:+917050109112" aria-label="Call +91 70501 09112" title="Call +91 70501 09112">
   <span><PhoneCall size={14} aria-hidden="true"/></span>+91 70501 09112
  </a>
  <a href="mailto:info@wtca.in" aria-label="Email info@wtca.in" title="Email info@wtca.in">
   <span><Mail size={14} aria-hidden="true"/></span>info@wtca.in
  </a>
 </div>
}
export function Header(){
 const [open,setOpen]=useState(false);
 const toggle=useRef<HTMLButtonElement>(null);
 useEffect(()=>{
 if(!open)return;
 const outside=(e:Event)=>{if(!(e.target as Element)?.closest?.("header"))setOpen(false)};
 const resize=()=>{if(window.innerWidth>1100)setOpen(false)};
 document.addEventListener("pointerdown",outside);
 document.addEventListener("focusin",outside);
 window.addEventListener("resize",resize);
 return ()=>{document.removeEventListener("pointerdown",outside);document.removeEventListener("focusin",outside);window.removeEventListener("resize",resize)};
 },[open]);
 const [active,setActive]=useState("home");
 useEffect(()=>{
 // Reset outside the entrance travel distance so the reveal itself cannot retrigger it.
 const observer=new IntersectionObserver(entries=>{
 for(const {target,intersectionRatio,isIntersecting,boundingClientRect} of entries){
 if(!isIntersecting||intersectionRatio<.16&&boundingClientRect.height<innerHeight*5)continue;
 target.classList.remove("waiting");
 target.classList.add("entered");
 }
 },{threshold:[0,.16]});
 const reset=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
 if(isIntersecting)continue;
 target.classList.remove("entered");
 target.classList.add("waiting");
 }
 },{rootMargin:"48px 0px"});
 document.querySelectorAll(".pad h2,.perk,details,.course,.gallery button,.advance,.preview,.facade,.why h2,.value,.materials,.steps,form,footer .wrap").forEach(el=>{
 observer.observe(el);
 reset.observe(el);
 });
 const sections=Array.from(document.querySelectorAll<HTMLElement>("[data-nav]"));
 const update=()=>setActive(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2?"contact":sections.filter(s=>s.getBoundingClientRect().top<160).pop()?.dataset.nav||"home");
 update(); window.addEventListener("scroll",update,{passive:true});
 return ()=>{observer.disconnect();reset.disconnect();window.removeEventListener("scroll",update)};
 },[]);
 return <header onKeyDown={e=>{if(e.key==="Escape"&&open){setOpen(false);toggle.current?.focus()}}}><div className="wrap flex items-center justify-between" onClick={e=>{if((e.target as Element).closest("a"))setOpen(false)}}>
 <Logo navbar/><nav id="navigation" className={open?"open":""}>{nav.map(([name,id])=><a key={id} aria-current={active===id?"location":undefined} href={"#"+id}>{name}</a>)}<Partner/></nav>
 <Partner/><ContactActions/><button ref={toggle} className="toggle" aria-controls="navigation" aria-expanded={open} aria-label={open?"Close menu":"Open menu"} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
 </div><Progress/></header>
}
export function Showcase(){
 const [i,select]=useState(0);
 const reduce=useReducedMotion();
 return <figure className="showcase" aria-label="Office photographs">
 <div className="slide"><AnimatePresence initial={false}><m.div key={i} className="absolute inset-0" initial={{opacity:0,scale:1.045}} animate={{opacity:1,scale:1}} exit={{opacity:0}} transition={{duration:reduce?0:.9,ease:[.22,1,.36,1]}}><Image src={"/images/"+photos[i][0]} alt={photos[i][1]} fill sizes="(max-width:960px) 88vw, (max-width:1480px) 41vw, 594px" loading="eager" fetchPriority="high"/></m.div></AnimatePresence>
 <span className="counter">0{i+1} / 0{photos.length}</span><div className="controls">{[-1,1].map(d=><button key={d} aria-label={(d<0?"Previous":"Next")+" office photo"} onClick={()=>select((i+d+photos.length)%photos.length)}>{d<0?<ChevronLeft/>:<ChevronRight/>}</button>)}</div></div>
 <figcaption aria-live="polite"><MapPin/><span><strong>{i===0?"Wizard-Tech Admission Cell":photos[i][1]}</strong>Chapra, Bihar</span></figcaption></figure>
}
const fields=[
 ["Full name","text"],["Business or institute name","text"],["Mobile number","tel"],["Email","email"],["City or district","text"],
 ["Existing business type","select",["Education consultancy","Admission associate","Coaching institute","Computer training institute","Other education business","New business","Other"]],
 ["Partnership interest","select",["Become an associate","Explore university options","Counselling and marketing support","Discuss incentives and onboarding","Other"]]
] as const;
export function Enquiry(){
 const [draft,setDraft]=useState("");
 const [status,setStatus]=useState("");
 return <form className="grid gap-5 sm:grid-cols-2" onChange={()=>{setDraft("");setStatus("")}} onSubmit={e=>{
 e.preventDefault();
 const values=new FormData(e.currentTarget);
 setDraft(Array.from(values,([key,val])=>key+": "+String(val).trim()).join("\n"));
 setStatus("Draft ready. No details have been sent.");
 }}>
 {fields.map(([label,type,choices])=><label className={label==="Partnership interest"?"sm:col-span-2":""} key={label}>{label}
 {choices?<select required name={label} defaultValue=""><option disabled value="">Select an option</option>{choices.map(c=><option key={c}>{c}</option>)}</select>:
 <input name={label} type={type} autoComplete={({"Full name":"name","Business or institute name":"organization","City or district":"address-level2"} as Record<string,string>)[label]||type} required maxLength={120} pattern={type==="tel"?"(?:[+]91 ?|0)?[6-9][0-9]{9}":type==="text"?".*\\S.*":undefined} title={type==="tel"?"Enter a 10-digit Indian mobile number, optionally with +91":undefined}/>}</label>)}
 <label className="sm:col-span-2">Message (optional)<textarea rows={3} name="Message" maxLength={1500}/></label>
 <div className="sm:col-span-2"><button className="btn">Prepare enquiry <ArrowUpRight size={18}/></button>
 <p role="status" className="mt-3 text-sm">{status||"Review and copy your details here. This form does not send enquiries."}</p>
 {draft&&<><textarea aria-label="Enquiry draft" rows={7} readOnly value={draft} onFocus={e=>e.target.select()}/><button type="button" className="flex items-center gap-2 mt-3" onClick={async()=>{try{await navigator.clipboard.writeText(draft);setStatus("Copied to clipboard. No details have been sent.")}catch{setStatus("Select the draft and copy it manually.")}}}>{status.startsWith("Copied")?<Check/>:<Copy/>}Copy enquiry</button></>}</div>
 </form>
}

export function Title(){
 const [motion,setMotion]=useState(false);
 useEffect(()=>{
 const media=matchMedia("(prefers-reduced-motion: reduce)");
 const sync=()=>setMotion(!media.matches);
 sync();media.addEventListener("change",sync);
 return ()=>media.removeEventListener("change",sync);
 },[]);
 return <h1>{["Partner With Us.","Grow Beyond Limits."].map((line,i)=><span key={line} className="headline">{motion?<SplitText tag="span" text={line} textAlign="left" trigger="load" splitType="words" duration={.82} delay={110} color={i?"#ffc400":"white"}/>:line}</span>)}</h1>
}
export function Gold({text}:{text:string}){
 return <ShinyText text={text} color="#ffc400" shineColor="#fff2be" speed={2.8} delay={4} trigger="view"/>
}
const names=universities.map(([name])=>({node:<span className="institution"><Landmark/>{name}</span>,title:name}));
export function Marquee(){
 const [paused,pause]=useState(false);
 const reduce=useReducedMotion();
 return reduce?null:<div className="marquee"><div><LogoLoop logos={names} speed={paused?0:42} logoHeight={28} gap={48} pauseOnHover draggable={false} ariaLabel="University network"/></div>
 <button aria-label={paused?"Play university names":"Pause university names"} onClick={()=>pause(!paused)}>{paused?<Play/>:<Pause/>}</button></div>
}
const screens=[
 [Landmark,"University directory",universities.slice(0,3).map(([s,c])=>[s,Object.keys(c).join(" · ")])],
 [BookOpen,"Course information",[["Jaipur National University","Online programs"],["Business administration","BBA · MBA"],["Computer applications","BCA · MCA"]]],
 [FileText,"Proposal generator",[["University","Mangalayatan University"],["Program","BCA · Online"],["Partner proposal","Draft for review"]]],
 [Users,"Student leads",[["Enquiry A · BBA","Awaiting counselling"],["Enquiry B · BCA","Follow-up due"],["Enquiry C · MBA","Proposal shared"]]],
 [ListChecks,"Follow-up tracking",[["First conversation","Discuss budget and career goals"],["After 2–3 days","Review course options"],["Partner update","Share the student’s response"]]],
 [ImageIcon,"Promotional creatives",[["University network","Handbill"],["Special programs","WhatsApp creative"]]]
] as const;
export function Preview(){
 const [i,set]=useState(0);
 return <div className="preview"><div className="flex gap-2 items-center"><Landmark/> Admission Cell <small className="ml-auto">Illustrative preview</small></div>
 <div className="screen"><div role="tablist" aria-label="Portal features">{screens.map(([Icon,label],j)=><button key={label} id={"tab"+j} role="tab" aria-controls="panel" aria-selected={i===j} tabIndex={i===j?0:-1} onClick={()=>set(j)} onKeyDown={e=>{
 if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key))return;
 e.preventDefault();const next=(j+(/Left|Up/.test(e.key)?5:1))%6;set(next);document.getElementById("tab"+next)?.focus();
 }}><Icon size={16}/>{label}</button>)}</div>
 <div role="tabpanel" id="panel" aria-labelledby={"tab"+i} tabIndex={0}><div key={i} className="swap"><div className="tabprogress"><i style={{transform:"scaleX("+((i+1)/screens.length)+")"}}/></div><b>{screens[i][1]}</b>
 {screens[i][2].map(([title,desc],j)=><div key={title} className="row">{i===5&&<Image src={j?"/images/1797228920853.jpg":"/images/1797228920861.jpg"} width={44} height={62} alt=""/>}{title}<small>{desc}</small></div>)}</div></div></div></div>
}
const journey=[
 [Handshake,"Connect","Connect with Wizard-Tech Admission Cell."],
 [MessagesSquare,"Discuss","Discuss the partnership and onboarding process."],
 [Package,"Get resources","Receive your applicable partner resources."],
 [Users,"Share enquiries","Generate and share student enquiries."],
 [Headset,"Receive support","Get counselling, admission and incentive support."]
] as const;
const workflow=[
 [Users,"Refer","Share 2–4 student enquiries daily with your dedicated counsellor."],
 [Headset,"Counsel","We discuss courses, fees and university options on your behalf."],
 [ListChecks,"Follow up","We follow up every 2–3 days until admission or a clear response."],
 [MessagesSquare,"Update","Receive updates on every enquiry and retain your applicable incentive."]
] as const;
export function Steps({support=false}){
 const [i,set]=useState(0);
 const list:readonly (readonly [typeof Users,string,string])[]=support?workflow:journey;
 const ref=useRef<HTMLDivElement>(null);
 const reduce=useReducedMotion();
 const {scrollYProgress}=useScroll({target:ref,offset:["start 84%","end 44%"]});
 useMotionValueEvent(scrollYProgress,"change",v=>{
 if(!reduce&&!ref.current?.matches(":focus-within")&&ref.current?.classList.contains("entered"))set(Math.round(Math.max(0,Math.min(1,v))*(list.length-1)));
 });
 return <div ref={ref} className={support?"steps compact":"steps"}>
 <div className="rail"><i style={{transform:"scaleX("+i/(list.length-1)+")"}}/></div>
 <div className="nodes">{list.map(([Icon,name],j)=><button key={name} aria-pressed={i===j} className={j<=i?"done":""} onClick={()=>set(j)}><Icon/><span>0{j+1} · {name}</span></button>)}</div>
 <div className="explain" aria-live="polite"><span key={i} className="swap">{list[i][2]}</span><button aria-label="Next step" onClick={()=>set((i+1)%list.length)}><ChevronRight/></button></div></div>
}
export function Gallery(){
 const [viewing,show]=useState(false);
 const dialog=useRef<HTMLDialogElement>(null);
 const [i,set]=useState(0);
 const move=(d:number)=>set(v=>(v+d+photos.length)%photos.length);
 return <><div className="gallery">{[1,0,2,3,4].map(j=><button key={j} onClick={()=>{set(j);show(true);dialog.current?.showModal()}}><Image src={"/images/"+photos[j][0]} alt="" fill sizes="(max-width:700px) 88vw, (max-width:1480px) 34vw, 500px"/><span>{photos[j][1]}<ZoomIn/></span></button>)}</div>
 <dialog onClose={()=>show(false)} ref={dialog} aria-label="Office gallery" onClick={e=>{if(e.target===dialog.current)dialog.current.close()}} onKeyDown={e=>{if(e.key==="ArrowRight")move(1);if(e.key==="ArrowLeft")move(-1)}}>
 <div className="photo">{viewing&&<Image key={i} src={"/images/"+photos[i][0]} alt={photos[i][1]} fill sizes="(max-width:1174px) 92vw, 1080px" loading="eager"/>}</div>
 <div className="viewer"><button aria-label="Previous image" onClick={()=>move(-1)}><ChevronLeft/></button><span aria-live="polite">{photos[i][1]}</span><button aria-label="Next image" onClick={()=>move(1)}><ChevronRight/></button><button aria-label="Close preview" onClick={()=>dialog.current?.close()}><X/></button></div></dialog></>
}

function Progress(){
 const {scrollYProgress}=useScroll();
 const scaleX=useSpring(scrollYProgress,{stiffness:180,damping:30});
 return <m.div className="reading" aria-hidden="true" style={{scaleX:useReducedMotion()?scrollYProgress:scaleX}}/>
}

export function Disclosure({title,children}:{title:string,children:React.ReactNode}){
 const [open,set]=useState(true);
 const ref=useRef<HTMLHeadingElement>(null);
 useEffect(()=>{
 const card=ref.current?.closest<HTMLElement>(".perk");
 if(!card?.id)return;
 const expandTarget=()=>{if(location.hash==="#"+card.id)set(true)};
 expandTarget();
 window.addEventListener("hashchange",expandTarget);
 return ()=>window.removeEventListener("hashchange",expandTarget);
 },[]);
 useEffect(()=>{
 const card=ref.current?.closest<HTMLElement>(".perk");
 if(!card||!matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches)return;
 const icon=card.querySelector<SVGElement>(".perktop svg")!;
 const move=(e:PointerEvent)=>{
 const rect=card.getBoundingClientRect();
 icon.style.translate=((e.clientX-rect.left)/rect.width-.5)*14+"px "+((e.clientY-rect.top)/rect.height-.5)*14+"px";
 };
 const reset=()=>{icon.style.translate=""};
 card.addEventListener("pointermove",move);
 card.addEventListener("pointerleave",reset);
 return ()=>{card.removeEventListener("pointermove",move);card.removeEventListener("pointerleave",reset)};
 },[]);
 return <><h3 ref={ref}><button aria-expanded={open} onClick={()=>set(!open)}>{title}<Plus size={20}/></button></h3>
 <div className="fold" aria-hidden={!open} inert={!open}><div>{children}</div></div></>
}

export function Modes({courses}:{courses:Record<string,string>}){
 const [mode,set]=useState(Object.keys(courses)[0]);
 return <div className="modes"><div className="flex flex-wrap gap-2">{Object.keys(courses).map(name=><button key={name} aria-pressed={name===mode} onClick={()=>set(name)}>{name}</button>)}</div>
 <div aria-live="polite"><p className="swap" key={mode}>{courses[mode]}</p></div></div>
}
