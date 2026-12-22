import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { matchWorkers } from '../matching/engine';
import { applyToJob, readDemo } from '../data/demoStore';
import WorkerCard from '../components/WorkerCard';
import { ArrowLeft, Users } from 'lucide-react';

const WorkerMatching = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const requirement = location.state?.requirement;
  const seekerProfileId = location.state?.profileId;
  const activeRequirement = seekerProfileId ? { profileId: seekerProfileId } : requirement;
  const data = readDemo();
  const [appliedIds, setAppliedIds] = useState(() => new Set((data.applications || []).filter(application => application.profileId === seekerProfileId).map(application => application.jobId)));
  const matches = activeRequirement ? matchWorkers(activeRequirement, data.workers, data.profiles || [], data.jobs || [], data.syntheticWorkers || [], data.proofRecords || []) : [];

  if (!activeRequirement) { navigate('/employer/job-creation'); return null; }

  const handleAssignTask = (workerId) => {
    navigate('/employer/trial-task', { 
      state: { 
        workerId, 
        requirement 
      } 
    });
  };
  const handleApply = jobId => { applyToJob(seekerProfileId, jobId); setAppliedIds(current => new Set([...current, jobId])); };

  if (!activeRequirement) return null;

  return (
    <div className="container py-8 animate-fade-in max-w-4xl">
      <button 
        className="btn btn-ghost btn-sm mb-4 px-0"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft size={16} /> Back to Requirements
      </button>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Matching Results</h1>
          <p className="text-muted">Found {matches.length} {seekerProfileId ? 'open jobs matching your skills and preferences' : `workers matching ${requirement.skill} in ${requirement.location}`}.</p>
        </div>
        
        <div className="bg-gray-100 px-4 py-2 rounded-lg text-sm flex items-center gap-2 font-medium">
          <Users size={16} className="text-secondary" />
          {seekerProfileId ? 'Skill and preference matching' : 'Verified, nearby, available'}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {matches.length === 0 ? (
          <div className="card p-8 text-center bg-gray-50 text-muted">
            {seekerProfileId ? 'No current openings match your profile yet. Update your skills or location preferences and check again.' : 'No workers found matching these criteria. Try adjusting the location or skill.'}
          </div>
        ) : (
          matches.map((match, idx) => (
            <WorkerCard 
              key={idx} 
              match={match} 
              onAssign={seekerProfileId ? undefined : handleAssignTask}
              onApply={seekerProfileId ? handleApply : undefined}
              applied={appliedIds.has(match.requirement?.id)}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default WorkerMatching;
