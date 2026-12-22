import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Briefcase, ClipboardCheck } from 'lucide-react';
import { createDemoJob } from '../data/demoStore';

export default function EmployerRequirement() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ skill: 'Solar Installation', location: 'Meerut', availability: 'Available tomorrow', duration: '1 Day', budget: 'Rs 800', title: 'Rooftop solar installation', taskBrief: '', successCriteria: '', safetyNotes: '' });
  const update = (key, value) => setForm(current => ({ ...current, [key]: value }));
  const submit = event => { event.preventDefault(); createDemoJob(form); navigate('/employer/matching', { state: { requirement: form } }); };
  return <div className="container py-8 animate-fade-in max-w-2xl"><div className="eyebrow">EMPLOYER WORKSPACE</div><h1 className="text-3xl font-bold mt-2">Create a work requirement</h1><p className="text-muted mt-2 mb-8">Set clear expectations for a fair, paid trial and find nearby workers who fit.</p><form className="card p-6 profile-form" onSubmit={submit}>
    <h2><Briefcase size={19}/> Task details</h2>
    <label className="field"><span>Task title *</span><input className="input" value={form.title} onChange={e => update('title', e.target.value)} required placeholder="e.g. Rooftop solar panel mounting"/></label>
    <label className="field"><span>Skill required *</span><select className="input" value={form.skill} onChange={e => update('skill', e.target.value)}><option>Solar Installation</option><option>Electrical Wiring</option><option>Switchboard Repair</option><option>Plumbing</option><option>General Maintenance</option></select></label>
    <div className="form-grid"><label className="field"><span>Work location *</span><select className="input" value={form.location} onChange={e => update('location', e.target.value)}><option>Meerut</option><option>Ghaziabad</option><option>Delhi</option></select></label><label className="field"><span>When needed?</span><select className="input" value={form.availability} onChange={e => update('availability', e.target.value)}><option>Available today</option><option>Available tomorrow</option><option>Flexible</option></select></label></div>
    <div className="form-grid"><label className="field"><span>Trial duration</span><select className="input" value={form.duration} onChange={e => update('duration', e.target.value)}><option>Half Day</option><option>1 Day</option><option>2 Days</option><option>1 Week</option></select></label><label className="field"><span>Paid trial budget (Rs) *</span><input className="input" type="number" min="0" step="50" value={form.budget.replace(/[^0-9]/g, '')} onChange={e => update('budget', `Rs ${e.target.value}`)} required/></label></div>
    <h2 className="form-subhead"><ClipboardCheck size={18}/> Paid trial brief</h2>
    <label className="field"><span>What should the worker do?</span><textarea className="input form-textarea" value={form.taskBrief} onChange={e => update('taskBrief', e.target.value)} placeholder="Describe the small, paid task in plain language"/></label>
    <label className="field"><span>How will you know it is done well?</span><textarea className="input form-textarea" value={form.successCriteria} onChange={e => update('successCriteria', e.target.value)} placeholder="List clear outcomes, such as secure mounting and a tested connection"/></label>
    <label className="field"><span>Safety requirements</span><textarea className="input form-textarea" value={form.safetyNotes} onChange={e => update('safetyNotes', e.target.value)} placeholder="PPE, site induction, tools, or hazards to know about"/></label>
    <button className="btn btn-primary btn-lg mt-4" type="submit">Find Matching Workers <ArrowRight size={18}/></button>
  </form></div>;
}
