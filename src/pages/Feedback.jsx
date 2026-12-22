import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { workers } from '../data/mockData';
import { readDemo, saveDemoFeedback } from '../data/demoStore';
import { Star, MessageSquare } from 'lucide-react';

export const Feedback = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [criteriaMet, setCriteriaMet] = useState({});
  
  const workerId = location.state?.workerId;
  const demo = readDemo();
  const worker = [...demo.workers, ...demo.syntheticWorkers].find(w => w.id === workerId) || workers.find(w => w.id === workerId);
  const requirement = location.state?.requirement;
  const trial = demo.trials.find(item => item.id === location.state?.trialId);

  if (!worker) {
    navigate('/employer');
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const criteriaOutcomes = (trial?.successCriteria || []).map((criterion, index) => ({ criterion, met: Boolean(criteriaMet[index]) }));
    saveDemoFeedback({ workerId, requirement, rating, feedback, trialId: trial?.id, criteriaOutcomes });
    navigate('/worker/passport/' + workerId, { state: { 
      message: `Feedback saved. ${worker.name}'s Skill Passport now includes this verified task.`
    }});
  };

  return (
    <div className="container py-8 animate-fade-in max-w-2xl">
      <h1 className="text-3xl font-bold mb-2">Task Completion & Feedback</h1>
      <p className="text-muted mb-8">Record what you observed during the paid trial. Employer feedback stays separate from independent skill verification.</p>
      
      <div className="card p-6">
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {trial && <div className="p-4 bg-gray-50 rounded-lg"><div className="eyebrow">TRIAL RECORD · {trial.agreedPay} · {trial.duration}</div><h3 className="font-bold mt-2">{trial.taskTitle}</h3><p className="text-sm text-muted mt-1">{trial.taskBrief}</p>{trial.successCriteria.length > 0 && <fieldset className="mt-4 flex flex-col gap-2"><legend className="label">Observed outcomes</legend>{trial.successCriteria.map((criterion, index) => <label key={index} className="choice"><input type="checkbox" checked={Boolean(criteriaMet[index])} onChange={event => setCriteriaMet(current => ({ ...current, [index]: event.target.checked }))}/><span>{criterion} — mark if met</span></label>)}</fieldset>}</div>}
          
          <div>
            <label className="label mb-3">Rate their performance</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map(star => (
                <button 
                  key={star}
                  type="button"
                  className="bg-transparent"
                  onClick={() => setRating(star)}
                >
                  <Star 
                    size={32} 
                    className={star <= rating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"} 
                  />
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <label className="label mb-2 flex items-center gap-2"><MessageSquare size={16}/> Written Feedback</label>
            <textarea
              className="input h-32 resize-none"
              placeholder="How did they perform? Would you hire them again?"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              required
            ></textarea>
          </div>
          
          <div className="p-4 bg-blue-50 text-blue-800 text-sm rounded-lg border border-blue-100">
            <strong>Note:</strong> Your feedback updates {worker.name}'s proof-backed rating and portable work history on Proofly.
          </div>
          
          <button 
            type="submit" 
            className="btn btn-primary btn-lg mt-2 justify-center"
            disabled={rating === 0 || !feedback}
          >
            Submit Feedback & Release Payment
          </button>
        </form>
      </div>
    </div>
  );
};
