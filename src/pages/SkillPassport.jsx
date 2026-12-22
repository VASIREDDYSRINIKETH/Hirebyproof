import React, { useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { workers } from '../data/mockData';
import { readDemo, respondToProofRecord } from '../data/demoStore';
import PassportCard from '../components/PassportCard';
import { ArrowLeft, CheckCircle2, Copy, Share2 } from 'lucide-react';

const SkillPassport = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [demo, setDemo] = useState(readDemo());
  const [selectedProofIds, setSelectedProofIds] = useState([]);
  const [shareUrl, setShareUrl] = useState('');
  const worker = [...demo.workers, ...demo.syntheticWorkers].find(w => w.id === id) || workers.find(w => w.id === id);

  const successMessage = location.state?.message;
  const sharedIds = new URLSearchParams(location.search).get('proof')?.split(',').filter(Boolean);
  const sharedView = Boolean(sharedIds?.length);
  const proofRecords = demo.proofRecords.filter(record => record.workerId === id && (!sharedView || sharedIds.includes(record.id)));
  const toggleProof = recordId => setSelectedProofIds(current => current.includes(recordId) ? current.filter(item => item !== recordId) : [...current, recordId]);
  const shareSelected = async () => {
    if (!selectedProofIds.length) return;
    const url = `${window.location.origin}/worker/passport/${id}?proof=${selectedProofIds.join(',')}`;
    setShareUrl(url);
    try { await navigator.clipboard.writeText(url); } catch { /* Keep the URL visible for manual copying. */ }
  };
  const respond = (recordId, response, note) => setDemo(respondToProofRecord(recordId, response, note));

  if (!worker) {
    return (
      <div className="container py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">Worker Not Found</h2>
        <button className="btn btn-primary" onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  return (
    <div className="container py-8 animate-fade-in max-w-4xl">
      <button 
        className="btn btn-ghost btn-sm mb-4 px-0"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft size={16} /> Back
      </button>

      {successMessage && (
        <div className="mb-6 bg-green-50 text-green-800 p-4 rounded-lg border border-green-200 flex items-center gap-3 animate-fade-in">
          <CheckCircle2 className="text-green" />
          {successMessage}
        </div>
      )}

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-primary">Skill Passport</h1>
        <p className="text-muted">A verified record of practical abilities and work history.</p>
        {worker.synthetic && <span className="badge badge-orange mt-2">Synthetic demo profile — not a registered worker</span>}
      </div>

      <PassportCard worker={worker} proofRecords={proofRecords} onRespond={respond} selectedProofIds={selectedProofIds} onToggleProof={sharedView ? undefined : toggleProof} sharedView={sharedView}/>
      {!sharedView && <div className="share-proof-tools"><div><h3 className="font-bold flex items-center gap-2"><Share2 size={17}/> Share selected proof</h3><p className="text-xs text-muted mt-1">Choose the trial records to include. The share link opens a filtered proof view.</p></div><button className="btn btn-primary" onClick={shareSelected} disabled={!selectedProofIds.length}><Copy size={15}/> Copy proof link ({selectedProofIds.length})</button>{shareUrl && <input className="input share-url" readOnly value={shareUrl} aria-label="Shareable passport link" onFocus={event => event.target.select()}/>}</div>}
      
      <div className="mt-8 text-center">
        <p className="text-sm text-muted">
          Skill proof verified by Proofly partner assessors in Meerut.
        </p>
      </div>
    </div>
  );
};

export default SkillPassport;
