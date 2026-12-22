import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BadgeCheck, BriefcaseBusiness, Check, ChevronRight, CirclePlay, ClipboardCheck, MapPin, ShieldCheck, Sparkles, Star, TrendingUp, Zap } from 'lucide-react';

const Landing = () => {
  const navigate = useNavigate();
  return <div className="landing-page">
    <section className="hero-wrap">
      <div className="container hero-grid">
        <div className="hero-copy animate-fade-in">
          <div className="eyebrow"><span className="eyebrow-dot"/> THE PROOF-BASED WORKFORCE NETWORK</div>
          <h1>Skills deserve<br/><em>to be seen.</em></h1>
          <p className="hero-lede">The fastest way to find skilled local talent is to see them do the work. Meet verified workers through paid trials, then hire with confidence.</p>
          <div className="hero-actions">
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/demo/start')}>Find proven talent <ArrowRight size={18}/></button>
            <button className="btn btn-ghost btn-lg" onClick={() => navigate('/worker')}><CirclePlay size={18}/> Explore worker view</button>
          </div>
          <div className="hero-proof"><div className="avatar-stack"><span>RK</span><span>AS</span><span>DS</span></div><div><strong>Built around real work</strong><small>Practical proof. Fair paid trials. Better hires.</small></div><div className="proof-rating"><Star size={14} fill="currentColor"/> 4.9</div></div>
        </div>
        <div className="hero-visual">
          <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
          <div className="visual-label"><span className="live-pulse"/> LIVE TALENT SIGNAL</div>
          <div className="talent-card">
            <div className="talent-top"><div className="talent-avatar">RK</div><div><span className="verified-tag"><BadgeCheck size={13}/> PROOF VERIFIED</span><h3>Ravi Kumar</h3><p><MapPin size={13}/> Meerut, UP · Available today</p></div><span className="match-ring">94<small>%</small></span></div>
            <div className="talent-divider"/><div className="skill-title">SKILLS THAT SHOW UP ON SITE</div>
            <div className="skill-row"><div><span className="skill-icon solar-icon">☼</span><b>Solar installation</b></div><span className="skill-proof"><Check size={14}/> Site assessed</span></div>
            <div className="skill-row"><div><span className="skill-icon wire-icon">⌁</span><b>Electrical wiring</b></div><span className="skill-proof"><Check size={14}/> 14 jobs</span></div>
            <div className="work-proof"><div className="work-thumb"><Zap size={21}/></div><div><small>LATEST VERIFIED WORK</small><b>Rooftop panel mounting</b><span>Surya Solar Solutions · 5.0 <Star size={11} fill="currentColor"/></span></div><div className="proof-stamp"><ShieldCheck size={20}/></div></div>
          </div>
          <div className="floating-note note-top"><span className="note-icon"><Sparkles size={16}/></span><div><b>Proof beats promises</b><small>Real task history, not just a CV</small></div></div>
          <div className="floating-note note-bottom"><div className="mini-avatars"><span>V</span><span>R</span></div><div><b>Trusted by local teams</b><small>Meerut · Solar & construction</small></div></div>
          <div className="visual-caption">A better signal for the work that matters.</div>
        </div>
      </div>
      <div className="hero-metrics container"><div><strong>01</strong><span>Describe the work</span></div><div><strong>02</strong><span>See verified proof</span></div><div><strong>03</strong><span>Trial fairly. Hire confidently.</span></div><div className="metric-link" onClick={() => navigate('/employer')}><span>Explore the platform</span><ChevronRight size={15}/></div></div>
    </section>
    <section className="trust-strip"><div className="container trust-inner"><span>THE NEW STANDARD FOR LOCAL HIRING</span><div><ShieldCheck size={17}/> Skill proof</div><div><BriefcaseBusiness size={17}/> Paid trials</div><div><TrendingUp size={17}/> Portable reputation</div><div><ClipboardCheck size={17}/> Clear outcomes</div></div></section>
    <section className="story-section container"><div className="section-heading"><span className="eyebrow">THE TRUST GAP</span><h2>Hiring should start<br/>with <em>evidence.</em></h2><p>Certificates tell you what someone studied. Proofly shows what they can do, on the job that needs doing.</p></div><div className="story-cards"><article className="story-card old-card"><div className="story-number">01 / OLD WAY</div><h3>Hiring on a hunch.</h3><p>CVs and interviews leave small businesses guessing—and skilled people overlooked.</p><div className="old-flow"><span>Certificate</span><i>···</i><span>Interview</span><i>···</i><span className="muted-step">Uncertainty</span></div><div className="story-foot"><span className="cross-mark">×</span> Costly mis-hires. Hidden talent.</div></article><article className="story-card new-card"><div className="story-number">02 / PROOFLY</div><h3>Hiring with proof.</h3><p>A simple, fair path from a real work need to a trusted working relationship.</p><div className="new-flow"><span><BadgeCheck size={15}/> Verified skill</span><i><ArrowRight size={14}/></i><span><BriefcaseBusiness size={15}/> Paid trial</span><i><ArrowRight size={14}/></i><span><ShieldCheck size={15}/> Trusted hire</span></div><div className="story-foot"><Check size={16}/> Better outcomes for both sides.</div></article></div></section>
    <section className="cta-band"><div className="container cta-inner"><div><span className="eyebrow">YOUR NEXT GREAT HIRE IS CLOSER THAN YOU THINK</span><h2>Start with the work.<br/><em>Let proof lead.</em></h2></div><button className="btn btn-primary btn-lg" onClick={() => navigate('/demo/start')}>Run the live demo <ArrowRight size={18}/></button></div></section>
  </div>;
};
export default Landing;
