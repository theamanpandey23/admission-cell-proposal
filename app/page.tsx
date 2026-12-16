import SpotlightCard from "@/components/SpotlightCard";
import Image from "next/image";
import {ArrowDown, ArrowUpRight, BadgeCheck, BookOpen, Building2, TrendingUp, Headset, Megaphone, MessagesSquare, Award, ChevronDown, IndianRupee, Landmark, Laptop, Layers, Plus, Stethoscope} from "lucide-react";
import {nav,universities,others,benefits,amount,terms} from "./data";
import {Header,Logo,Partner,Showcase,Enquiry,Title,Disclosure,Modes,Preview,Steps,Gallery,Marquee,Gold} from "./interactive";

function Heading({tag,children}:{tag:string,children:React.ReactNode}){
 return <><div className="tag">{tag}</div><h2>{children}</h2></>
}
function Hero(){
 return <section id="home" data-nav="home" className="dark hero"><div className="wrap">
 <div className="split">
 <div><div className="tag">Your strategic education partner</div>
 <Title/>
 <p>Expand your admission business with Wizard-Tech Admission Cell. Access our university network, dedicated counselling support, marketing resources and transparent growth opportunities through one powerful partnership.</p>
 <div className="flex flex-wrap gap-4"><Partner/><a href="#benefits" className="btn secondary">Explore Partner Benefits <ArrowDown size={17}/></a></div></div>
 <Showcase/></div>
 <div className="highlights">
 <a href="#benefits"><BadgeCheck/><span><b>10 Powerful</b> Partner Benefits</span></a>
 <a href="#universities"><Landmark/><span><b>Multiple University</b> Opportunities</span></a>
 <a href="#courses"><Layers/><span><b>Regular, Online &amp; Distance</b> Modes</span></a>
 </div></div></section>
}
function About(){
 return <section id="about" data-nav="about" className="pad wrap">
 <div className="pair"><div className="facade"><Image src="/images/building.jpg" alt="Wizard-Tech Admission Cell building in Chapra" fill sizes="(max-width:960px) 88vw, (max-width:1480px) 42vw, 608px"/><Image src="/images/office img1.jpg" alt="Meeting space" width={300} height={400} sizes="(max-width:960px) 37vw, 260px"/></div>
 <div><Heading tag="About us">Wizard-Tech<br/>Admission Cell</Heading>
 <p>We support career counselling, university admissions and enrolment from our office in Chapra, Bihar.</p>
 <p>Education consultants, admission associates and training institutes work with us to match students with universities and courses that fit their requirements, budget and career goals.</p>
 <a className="link" href="#office">Explore our office <ArrowUpRight/></a></div></div>
 </section>
}

const values=[
 [TrendingUp,"Expand your business","Add university admission services to your existing education business. Give your centre more ways to support students through regular, online and distance programs.","courses"],
 [Landmark,"More university options","Offer a wider choice of universities to match each student’s budget and career goals.","universities"],
 [Headset,"Shared workload","Share counselling and administrative work with our team, from course guidance to admission follow-ups.","support"],
 [Megaphone,"Marketing materials","Promote your centre with university banners, handbills and personalised WhatsApp creatives.","marketing"],
 [MessagesSquare,"Enquiry support","Pass student enquiries to a dedicated counsellor and receive updates after follow-ups.","support"],
 [IndianRupee,"Clear incentives","Understand the applicable incentive and eligibility terms before each admission.","growth"],
 [Award,"Partner recognition","Build credibility with an authorization letter or partner recognition certificate.","recognition"]
] as const;

function PartnerValue(){
 return <section className="why dark" aria-labelledby="why-heading"><div className="wrap">
 <div className="tag">Partner advantages</div>
 <h2 id="why-heading">Why partner <span>with us?</span></h2>
 <p>Expand what your centre offers while our team helps with counselling, promotion and admissions.</p>
 <div className="values">{values.map(([Icon,title,description,target],index)=>
 <div className="value" key={title}>
 <SpotlightCard className="value-surface" spotlightColor={index?"#ffc400":"#ffffff"} intensity={.13} borderGlow={.85} proximity={0} flare={false}>
 <a href={"#"+target}>
 <span className="value-icon"><Icon aria-hidden="true"/></span>
 <ArrowUpRight className="value-arrow" size={20} aria-hidden="true"/>
 <h3>{title}</h3><p>{description}</p>
 {index===0&&<svg className="value-chart" viewBox="0 0 180 145" aria-hidden="true">
 {[28,55,44,85,117].map((height,j)=><rect key={j} x={j*36+4} y={145-height} width="24" height={height} rx="3" fill="currentColor" opacity={.08+j*.045}/>)}
 <path d="M6 99 51 65 85 77 165 9 M135 9H165V39" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
 </svg>}
 </a></SpotlightCard></div>)}</div>
 </div></section>
}
function Network(){
 return <section id="universities" data-nav="universities" className="pad light"><div className="wrap">
 <Heading tag="University network">Our university network</Heading>
 <p>Explore the proposed course options for your centre. Program availability and applicable approvals are subject to confirmation.</p>
 <Marquee/><div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 items-start mt-9">
 {universities.map(([name,courses])=><details key={name}><summary><Landmark/><h3>{name}</h3><span>Course details <Plus size={18}/></span></summary>
 <Modes courses={courses}/></details>)}</div>
 <details className="more"><summary>More institutions in our network <ChevronDown/></summary>
 <ul className="grid gap-4 md:grid-cols-2 mt-6">{others.map(s=><li key={s}>{s}</li>)}</ul></details>
 <div id="courses" className="pt-20"><Heading tag="Course portfolio">Programs your centre can offer</Heading>
 <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7 mt-10">
 {([[Building2,"Regular Programs","Campus-based options in engineering, commerce, management, law and other fields."],[Laptop,"Online Programs","Online degrees such as BBA, BCA, MBA and MCA."],[BookOpen,"Distance Education","Undergraduate and postgraduate options in arts, science, commerce and more."],[Stethoscope,"Special Professional Programs","B.Ed and D.El.Ed · B.Sc Nursing, GNM and ANM · B.Pharm and D.Pharm"]] as const).map(([Icon,title,body])=><article key={title} className="course"><Icon/><h3>{title}</h3><p>{body}</p></article>)}
 </div></div></div></section>
}
function Benefits(){
 return <section id="benefits" data-nav="benefits" className="dark pad"><div className="wrap">
 <Heading tag="Partner benefits"><Gold text="10 Powerful"/> Partnership Benefits</Heading>
 <div className="bento">{benefits.map(([Icon,title,lines],i)=><SpotlightCard key={title} id={i===6?"recognition":undefined} className="perk" spotlightColor="#ffc400" intensity={0.17} borderGlow={0.9} spotlightSize={290} proximity={30} flare={false}>
 <article><div className="perktop"><Icon/><small>{String(i+1).padStart(2,"0")}</small></div><Disclosure title={title}>
 {lines.map(s=><p key={s}>{s}</p>)}
 {i===0&&<div className="chips"><span>Directory</span><span>Proposals</span><span>Follow-ups</span></div>}
 {i===3&&<div className="chips"><span>2–4 enquiries daily</span><span>2–3 day follow-ups</span></div>}
 {[0,1,2,3,4,5,8].includes(i)&&<a className="jump" href={i===0?"#portal":i===1||i===2?"#marketing":i===3||i===4?"#support":"#growth"}>{i===0?"Preview portal":i===1||i===2?"View materials":i===3||i===4?"See workflow":"Explore incentives"} <ArrowUpRight size={16}/></a>}
 </Disclosure></article></SpotlightCard>)}</div>
 </div></section>
}
function Portal(){
 return <section id="portal" className="pad wrap pair portal"><div><Heading tag="Portal experience">Admission Cell Online Portal</Heading>
 <p>Look up course options, prepare a proposal and keep track of the next conversation with each student. Your team can also find promotional creatives for the centre.</p>
 <Partner/></div>
 <Preview/></section>
}
function Support(){
 return <section className="light pad" id="marketing"><div className="wrap pair">
 <div className="materials">
 <Image width={260} height={368} src="/images/1797228920861.jpg" alt="University network handbill"/>
 <div className="phone"><b>Marketing team</b><Image width={200} height={283} src="/images/1797228920853.jpg" alt="Special programs promotional creative"/><small>Daily WhatsApp creative</small></div>
 </div>
 <div><Heading tag="Marketing support">From your centre to WhatsApp</Heading><p>Display university banners in your centre, share handbills during counselling and post daily creatives personalised with your business name and contact number.</p>
 <div id="support"><h3>Counselling on your behalf</h3><Steps support/></div></div>
 </div></section>
}
function Growth(){
 return <section className="dark pad growth" id="growth" data-nav="growth"><div className="wrap pair">
 <div><Heading tag="Growth opportunities">Partnership growth and incentives</Heading><p>Review the incentive applicable to each admission. As your admission volume grows, so can your opportunities under the partnership terms. Income is not guaranteed.</p></div>
 <div className="advance"><IndianRupee/><svg className="curve" viewBox="0 0 210 80" aria-hidden="true"><path d="M0 76L48 55L74 63L130 27L155 39L201 6M178 6H201V29" fill="none" stroke="currentColor" strokeWidth="3"/></svg><h2><Gold text={amount}/></h2><b>Advance per eligible regular-course admission</b><p>Applies to eligible Bihar Student Credit Card or cash-mode admissions. {terms}</p></div></div></section>
}
function Journey(){
 return <section className="wrap pad"><Heading tag="How it works">Your partnership journey</Heading>
 <Steps/>
 <div id="office" className="office-heading"><Heading tag="Chapra, Bihar">Our office and infrastructure</Heading><Gallery/></div></section>
}
function Contact(){
 return <><section className="light pad" id="enquiry" data-nav="contact"><div className="wrap pair"><div><Heading tag="Partnership enquiry">Become a Partner</Heading><p>Tell us about your business and the support you’re looking for. Prepare your enquiry to share during a visit or through our social channels.</p><a className="link" href="#contact">Visit our Chapra office <ArrowDown/></a></div><Enquiry/></div></section>
 <footer className="dark" id="contact" data-nav="contact"><div className="wrap grid sm:grid-cols-2 lg:grid-cols-4 gap-10"><div><Logo/><Partner/></div>
 <div><h3>Explore</h3>{nav.map(([s,id])=><a key={id} href={"#"+id}>{s}</a>)}</div>
 <div><h3>Visit our office</h3><address>Wizard-Tech Admission Cell<br/>Salempur, Lah Bazar, Chapra,<br/>Bihar – 841301</address><a href="https://www.admissioncell.online">www.admissioncell.online</a></div>
 <div><h3>Connect with us</h3>{[["YouTube","youtube.com/@admissioncellofficial"],["Facebook","facebook.com/admissioncell.online"],["Instagram","instagram.com/wizardtechadmissioncell"]].map(([name,url])=><a key={name} href={"https://www."+url}>{name} <ArrowUpRight size={15}/></a>)}</div></div></footer></>
}
export default function Page(){
 return <><Header/><main><Hero/><About/><PartnerValue/><Network/><Benefits/><Portal/><Support/><Growth/><Journey/></main><Contact/></>
}
