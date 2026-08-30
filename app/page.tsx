"use client";
import {motion} from 'framer-motion';
import {ArrowRight,ArrowUpRight,BarChart3,BrainCircuit,Check,Globe2,MousePointerClick,Search,ShieldCheck,Sparkles,Target,TrendingUp} from 'lucide-react';
import SiteShell from '../components/SiteShell';
import {services,siteContent} from '../lib/data';
import {useEffect,useState} from 'react';

const serviceIcons=[MousePointerClick,Search,BrainCircuit,Globe2,ShieldCheck,BarChart3,TrendingUp,Target];
const steps=[['01','Discover','Understand the business, audience, economics and existing performance.'],['02','Design','Turn insight into a focused strategy, experience and measurement plan.'],['03','Launch','Build the campaigns, content, tracking and pages that bring the plan to life.'],['04','Learn','Use real signals and experiments to improve what works and cut what does not.']];

export default function Home(){
 const [content,setContent]=useState(siteContent);
 useEffect(()=>{try{const saved=JSON.parse(localStorage.getItem('solvexart-content')||'null');if(saved)setContent({...siteContent,...saved})}catch{}},[]);
 return <SiteShell>
  <section className="op-hero">
   <div className="op-hero-main wrap">
    <div className="op-hero-copy">
      <motion.p initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} className="eyebrow op-kicker"><span className="pulse-dot"/>{content.heroKicker}</motion.p>
      <motion.h1 initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{delay:.08}} className="op-hero-title">{content.heroHeadline}</motion.h1>
      <motion.p initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{delay:.16}} className="op-hero-text">{content.heroDesc}</motion.p>
      <div className="op-actions"><a className="btn btn-dark" href="/contact">{content.primaryCta}<ArrowUpRight size={17}/></a><a className="text-link" href="/case-studies">{content.secondaryCta}<ArrowRight size={17}/></a></div>
    </div>
    <div className="op-hero-art" aria-hidden="true">
      <div className="art-grid"/><div className="art-glow glow-one"/><div className="art-glow glow-two"/>
      <div className="experience-window">
        <div className="window-top"><span>GROWTH EXPERIENCE</span><span className="window-status">● LIVE</span></div>
        <div className="window-body"><div className="window-metric">+38.4%</div><div className="window-label">qualified growth signal</div><div className="window-bars">{[35,52,45,64,58,82,70,94].map((h,i)=><i key={i} style={{height:`${h}%`}}/>)}</div></div>
        <div className="window-footer"><span>Search</span><span>Experience</span><span>Measure</span></div>
      </div>
      <div className="art-pill pill-a"><Sparkles size={15}/> Ideas → action</div><div className="art-pill pill-b"><TrendingUp size={15}/> Learn → improve</div>
    </div>
   </div>
  </section>

  <section className="op-trust"><div className="wrap op-trust-inner"><span>{content.trustLabel}</span><div>{content.trustItems.map(x=><b key={x}>{x}</b>)}</div></div></section>

  <section className="section wrap">
   <div className="op-split-head"><div><p className="eyebrow">{content.problemEyebrow}</p><h2 className="op-section-title">{content.problemTitle}</h2></div><p>{content.problemText}</p></div>
   <div className="op-stat-row"><div><strong>01</strong><span>Strategy</span><p>Priorities tied to business outcomes, not channel checklists.</p></div><div><strong>02</strong><span>Experience</span><p>Pages and campaigns designed around what customers actually need.</p></div><div><strong>03</strong><span>Measurement</span><p>Reliable signals that make optimization faster and more confident.</p></div></div>
  </section>

  <section className="op-platform"><div className="wrap"><div className="op-platform-head"><div><p className="eyebrow">The Solvexart growth stack</p><h2 className="op-section-title">{content.platformTitle}</h2></div><p>{content.platformText}</p></div>
   <div className="op-service-grid">{services.map((s,i)=>{const Icon=serviceIcons[i%serviceIcons.length];return <a href={'/services/'+s.slug} className="op-service" key={s.slug}><div className="op-service-top"><span>0{String(i+1).padStart(2,'0')}</span><Icon size={19}/></div><h3>{s.title}</h3><p>{s.description}</p><span className="op-service-link">Explore <ArrowUpRight size={16}/></span></a>})}</div>
  </div></section>

  <section className="section wrap"><div className="op-split-head"><div><p className="eyebrow">{content.processTitle}</p><h2 className="op-section-title">{content.processText}</h2></div><a className="btn btn-light" href="/how-we-work">See how we work <ArrowRight size={17}/></a></div>
   <div className="op-process">{steps.map(([n,t,d])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
  </section>

  <section className="op-proof"><div className="wrap op-proof-inner"><div><p className="eyebrow">{content.resultsEyebrow}</p><h2>{content.resultsTitle}</h2></div><div><p>{content.resultsText}</p><div className="op-checks"><span><Check size={16}/> Clear priorities</span><span><Check size={16}/> Reliable measurement</span><span><Check size={16}/> Continuous learning</span></div></div></div></section>

  <section className="op-cta"><div className="wrap"><p className="eyebrow">Start with the problem</p><h2>{content.ctaTitle}</h2><p>{content.ctaText}</p><a className="btn btn-dark" href="/contact">Let's talk <ArrowUpRight size={18}/></a></div></section>
 </SiteShell>
}
