import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Briefcase, UserRound, GraduationCap, Wrench, BadgeCheck } from 'lucide-react';
import { createJobSeekerProfile } from '../data/demoStore';
import { readDemo } from '../data/demoStore';

const skillsList = ['Solar Installation', 'Electrical Wiring', 'Switchboard Repair', 'Plumbing', 'General Maintenance'];
const rolesList = ['Solar Installer', 'Electrician', 'Maintenance Technician', 'Plumber', 'Construction Helper'];
const initial = { fullName: '', phone: '', email: '', age: '', education: '', fieldOfStudy: '', skills: [], experienceYears: '0', experienceSummary: '', certifications: '', preferredRoles: [], preferredLocation: '', maxTravelKm: '10', salaryExpectation: '', availability: '' };

export default function JobCreation() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(() => ({ ...initial, ...(readDemo().profiles?.[0] || {}) }));
  const [error, setError] = useState('');
  const update = (field, value) => setProfile(current => ({ ...current, [field]: value }));
  const toggle = (field, value) => setProfile(current => ({ ...current, [field]: current[field].includes(value) ? current[field].filter(item => item !== value) : [...current[field], value] }));
  const handleSubmit = (event) => {
    event.preventDefault(); setError('');
    if (!profile.skills.length) { setError('Choose at least one practical skill so we can find relevant work.'); return; }
    if (!profile.preferredRoles.length) { setError('Choose at least one preferred job role.'); return; }
    const savedProfile = createJobSeekerProfile(profile);
    navigate('/worker/matching', { state: { profileId: savedProfile.id } });
  };
  return <div className="container py-8 animate-fade-in max-w-4xl">
    <div className="mb-8"><div className="eyebrow">JOB SEEKER PROFILE</div><h1 className="text-3xl font-bold mb-2 mt-2">Tell us about yourself</h1><p className="text-muted">Fill in your details so we can connect you with suitable local work. Fields marked * are required.</p></div>
    <form onSubmit={handleSubmit} className="profile-form">
      <section className="card p-6 form-section"><h2><UserRound size={19}/> Personal information</h2><p className="form-help">How employers can identify and contact you.</p><div className="form-grid">
        <label className="field"><span>Full name *</span><input className="input" autoComplete="name" value={profile.fullName} onChange={e => update('fullName', e.target.value)} required placeholder="Your full name"/></label>
        <label className="field"><span>Phone number *</span><input className="input" type="tel" autoComplete="tel" pattern="[0-9+() -]{8,16}" value={profile.phone} onChange={e => update('phone', e.target.value)} required placeholder="e.g. 98765 43210"/><small>Enter a number where employers can reach you.</small></label>
        <label className="field"><span>Email (optional)</span><input className="input" type="email" autoComplete="email" value={profile.email} onChange={e => update('email', e.target.value)} placeholder="you@example.com"/></label>
        <label className="field"><span>Age *</span><input className="input" type="number" min="18" max="70" value={profile.age} onChange={e => update('age', e.target.value)} required placeholder="18 or older"/></label>
      </div></section>
      <section className="card p-6 form-section"><h2><GraduationCap size={20}/> Education</h2><p className="form-help">Share your highest completed education level.</p><div className="form-grid"><label className="field"><span>Highest qualification *</span><select className="input" value={profile.education} onChange={e => update('education', e.target.value)} required><option value="">Choose qualification</option><option>Below Class 10</option><option>Class 10</option><option>Class 12</option><option>ITI / Trade certificate</option><option>Diploma</option><option>Bachelor's degree</option><option>Other</option></select></label><label className="field"><span>Subject or trade</span><input className="input" value={profile.fieldOfStudy} onChange={e => update('fieldOfStudy', e.target.value)} placeholder="e.g. Electrical trade"/></label></div></section>
      <section className="card p-6 form-section"><h2><Wrench size={19}/> Skills and experience</h2><p className="form-help">Select every practical skill you can demonstrate.</p><fieldset className="choice-grid"><legend>Technical skills *</legend>{skillsList.map(skill => <label className="choice" key={skill}><input type="checkbox" checked={profile.skills.includes(skill)} onChange={() => toggle('skills', skill)}/><span>{skill}</span></label>)}</fieldset><div className="form-grid form-gap"><label className="field"><span>Years of experience *</span><select className="input" value={profile.experienceYears} onChange={e => update('experienceYears', e.target.value)}><option value="0">New to this work</option><option value="1">About 1 year</option><option value="2">2 years</option><option value="3">3 years</option><option value="4">4 years</option><option value="5">5+ years</option></select></label><label className="field"><span>Work experience (optional)</span><textarea className="input form-textarea" value={profile.experienceSummary} onChange={e => update('experienceSummary', e.target.value)} placeholder="Briefly describe jobs or tasks you have done"/></label><label className="field"><span>Certifications (optional)</span><input className="input" value={profile.certifications} onChange={e => update('certifications', e.target.value)} placeholder="e.g. ITI Electrician, safety training"/></label></div></section>
      <section className="card p-6 form-section"><h2><Briefcase size={19}/> Work preferences</h2><p className="form-help">Tell us what kind of opportunity works for you.</p><fieldset className="choice-grid"><legend>Preferred job roles *</legend>{rolesList.map(role => <label className="choice" key={role}><input type="checkbox" checked={profile.preferredRoles.includes(role)} onChange={() => toggle('preferredRoles', role)}/><span>{role}</span></label>)}</fieldset><div className="form-grid form-gap"><label className="field"><span>Preferred location *</span><select className="input" value={profile.preferredLocation} onChange={e => update('preferredLocation', e.target.value)} required><option value="">Choose a location</option><option>Meerut</option><option>Ghaziabad</option><option>Delhi</option><option>Flexible / nearby areas</option></select></label><label className="field"><span>How far can you travel?</span><select className="input" value={profile.maxTravelKm} onChange={e => update('maxTravelKm', e.target.value)}><option value="5">Up to 5 km</option><option value="10">Up to 10 km</option><option value="25">Up to 25 km</option><option value="50">Up to 50 km</option><option value="100">Up to 100 km</option></select></label><label className="field"><span>Expected pay per day (Rs) *</span><input className="input" type="number" min="0" step="50" value={profile.salaryExpectation} onChange={e => update('salaryExpectation', e.target.value)} required placeholder="e.g. 800"/></label><label className="field"><span>Availability *</span><select className="input" value={profile.availability} onChange={e => update('availability', e.target.value)} required><option value="">Choose availability</option><option>Available now</option><option>Available tomorrow</option><option>Within one week</option><option>Flexible</option></select></label></div></section>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="form-submit-note"><BadgeCheck size={17}/> Your profile stays in this demo browser and is used to match you with suitable jobs.</div>
      <button type="submit" className="btn btn-primary btn-lg form-submit">Save profile & find matching work <ArrowRight size={18}/></button>
    </form>
  </div>;
}
