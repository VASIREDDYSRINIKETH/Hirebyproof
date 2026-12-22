import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import WorkerDashboard from './pages/WorkerDashboard';
import SkillPassport from './pages/SkillPassport';
import EmployerDashboard from './pages/EmployerDashboard';
import JobCreation from './pages/JobCreation';
import EmployerRequirement from './pages/EmployerRequirement';
import WorkerMatching from './pages/WorkerMatching';
import { TrialTask } from './pages/TrialTask';
import { Feedback } from './pages/Feedback';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-[var(--color-bg-light)]">
        <Navbar />
        <main className="flex-1">
          <Routes>
            {/* Public */}
            <Route path="/" element={<Landing />} />
            
            {/* Demo Route */}
            <Route path="/demo/start" element={<Navigate to="/employer/job-creation?demo=true" replace />} />
            
            {/* Worker Flow */}
            <Route path="/worker" element={<WorkerDashboard />} />
            <Route path="/worker/profile" element={<JobCreation />} />
            <Route path="/worker/matching" element={<WorkerMatching />} />
            <Route path="/worker/passport/:id" element={<SkillPassport />} />
            
            {/* Employer Flow */}
            <Route path="/employer" element={<EmployerDashboard />} />
            <Route path="/employer/job-creation" element={<EmployerRequirement />} />
            <Route path="/employer/matching" element={<WorkerMatching />} />
            <Route path="/employer/trial-task" element={<TrialTask />} />
            <Route path="/employer/feedback" element={<Feedback />} />
          </Routes>
        </main>
        
        <footer className="site-footer">
          <p>Copyright {new Date().getFullYear()} Proofly. Proof for work that matters.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
