import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { workers } from '../data/mockData';
import { confirmTrialSide, createTrialRecord, readDemo } from '../data/demoStore';
import { ArrowRight, Briefcase, CheckCircle2, ShieldCheck, UserRound, WalletCards } from 'lucide-react';

export const TrialTask = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const demo = readDemo();
  const workerId = location.state?.workerId;
  const requirement = location.state?.requirement;
  const worker = [...demo.workers, ...demo.syntheticWorkers].find(item => item.id === workerId) || workers.find(item => item.id === workerId);
  const [trial, setTrial] = useState(() => demo.trials.find(item => item.workerId === workerId && item.taskTitle === (requirement?.title || requirement?.skill) && item.status !== 'Completed') || null);
  if (!worker || !requirement) { navigate('/employer/job-creation'); return null; }

  const confirmEmployer = () => setTrial(createTrialRecord({ workerId, requirement }));
  const acceptWorker = () => setTrial(confirmTrialSide(trial.id, 'worker'));
  const continueToOutcome = () => navigate('/employer/feedback', { state: { workerId, requirement, trialId: trial.id } });
  const successCriteria = (requirement.successCriteria || '').split(/[\n;,]+/).map(item => item.trim()).filter(Boolean);

  return <div className="container py-12 animate-fade-in max-w-2xl"><div className="trial-studio-head"><div className="trial-studio-icon"><Briefcase size={25}/></div><div className="eyebrow">FAIR TRIAL STUDIO</div><h1 className="text-3xl font-bold mt-2">Agree the work before it starts</h1><p className="text-muted mt-2">Both sides review the same paid-trial plan. No hidden scope or surprise pay.</p></div>
    <div className="card p-6 trial-agreement"><div className="flex justify-between items-start gap-3"><div><span className="text-xs text-muted uppercase">Worker</span><h2 className="text-xl font-bold mt-1">{worker.name}</h2><span className={worker.synthetic ? 'badge badge-orange mt-2' : 'badge badge-green mt-2'}>{worker.synthetic ? 'Synthetic demo profile' : 'Registered worker'}</span></div><div className="trial-pay"><WalletCards size={18}/><span>Agreed trial pay</span><strong>{requirement.budget || 'Rs 500'}</strong></div></div>
      <div className="trial-facts"><div><small>SKILL</small><b>{requirement.skill}</b></div><div><small>LOCATION</small><b>{requirement.location}</b></div><div><small>DURATION</small><b>{requirement.duration || 'Half Day'}</b></div></div>
      <div className="trial-detail"><small>TASK SCOPE</small><p>{requirement.taskBrief || `Complete a short practical trial demonstrating ${requirement.skill}.`}</p></div>
      <div className="trial-detail"><small>SUCCESS CRITERIA</small>{successCriteria.length ? <ul>{successCriteria.map((criterion, index) => <li key={index}>{criterion}</li>)}</ul> : <p>Employer and worker should agree on observable outcomes before work begins.</p>}</div>
      {requirement.safetyNotes && <div className="trial-safety"><ShieldCheck size={17}/><div><small>SAFETY PLAN</small><p>{requirement.safetyNotes}</p></div></div>}
      <p className="text-xs text-muted mt-4">Demo record only: the agreed amount is recorded, but no payment is processed or held in escrow.</p>
    </div>
    <div className="card p-5 trial-confirmations mt-4"><h2 className="font-bold flex items-center gap-2"><CheckCircle2 size={18}/> Two-sided confirmation</h2><div className="confirmation-row"><span>Employer confirms scope and pay</span><b className={trial?.employerConfirmed ? 'confirmed' : ''}>{trial?.employerConfirmed ? 'Confirmed' : 'Needs confirmation'}</b></div><div className="confirmation-row"><span>Worker accepts the paid trial</span><b className={trial?.workerConfirmed ? 'confirmed' : ''}>{trial?.workerConfirmed ? 'Accepted' : 'Needs acceptance'}</b></div>
      {!trial && <button className="btn btn-primary btn-lg w-full mt-4" onClick={confirmEmployer}>Employer: confirm these terms <ArrowRight size={18}/></button>}
      {trial && !trial.workerConfirmed && <div className="worker-accept-box"><p className="text-sm"><UserRound size={15}/> Worker view: review the pay, scope and safety plan above before accepting.</p><button className="btn btn-primary w-full mt-3" onClick={acceptWorker}>Worker: accept paid trial terms <CheckCircle2 size={16}/></button></div>}
      {trial?.workerConfirmed && <div className="trial-accepted"><CheckCircle2 size={17}/> Both sides confirmed. The agreed terms are saved with the trial record.<button className="btn btn-primary w-full mt-3" onClick={continueToOutcome}>Record trial outcome <ArrowRight size={17}/></button></div>}
    </div>
  </div>;
};
