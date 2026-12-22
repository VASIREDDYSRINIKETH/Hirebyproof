// Deterministic Matching Engine

const cityDistanceKm = (from, to) => {
  if (!from || !to || from === 'Flexible / nearby areas' || from.toLowerCase() === to.toLowerCase()) return 0;
  const pair = [from.toLowerCase(), to.toLowerCase()].sort().join('|');
  return ({ 'delhi|ghaziabad': 25, 'ghaziabad|meerut': 50, 'delhi|meerut': 70 })[pair] ?? Infinity;
};

const workerAvailabilityFits = (worker, requested) => {
  if (!requested || requested === 'Flexible') return true;
  if (requested === 'Available today') return worker.availability === 'Available';
  if (requested === 'Available tomorrow') return worker.availability === 'Available' || worker.availability === 'Available tomorrow';
  return worker.availability === 'Available' || worker.availability === 'Available tomorrow';
};

const seekerAvailabilityFits = (availability, requested) => {
  if (!requested || requested === 'Flexible') return true;
  if (requested === 'Available today') return availability === 'Available now' || availability === 'Flexible';
  if (requested === 'Available tomorrow') return availability === 'Available now' || availability === 'Available tomorrow' || availability === 'Flexible';
  return availability === 'Within one week' || availability === 'Flexible' || availability === 'Available now';
};

export const matchWorkers = (requirement, workers, profiles = [], jobs = [], syntheticWorkers = [], proofRecords = []) => {
  if (requirement.profileId) {
    const profile = profiles.find(item => item.id === requirement.profileId);
    if (!profile) return [];
    return jobs.filter(job => job.status === 'Open').map(job => {
      const skillMatch = profile.skills.includes(job.skill);
      const roleMatch = profile.preferredRoles.some(role => `${job.title} ${job.skill}`.toLowerCase().includes(role.split(' ')[0].toLowerCase()));
      const jobDistance = cityDistanceKm(profile.preferredLocation, job.location);
      const locationMatch = jobDistance <= Number(profile.maxTravelKm || 0);
      const availabilityMatch = seekerAvailabilityFits(profile.availability, job.availability);
      const isEligible = skillMatch && locationMatch && availabilityMatch;
      const reasons = [];
      if (skillMatch) reasons.push('Matches one of your selected skills');
      if (roleMatch) reasons.push('Related to your preferred role');
      if (locationMatch) reasons.push(jobDistance === 0 ? `In ${job.location}` : `${jobDistance} km from your preferred area`);
      if (availabilityMatch) reasons.push('Fits your availability');
      return { worker: { id: job.id, name: job.title, location: job.location, availability: job.availability || 'Flexible', skills: [job.skill], verification: { status: 'Unverified' }, stats: { averageRating: 0, tasksCompleted: 0 }, profile: { education: profile.education, fieldOfStudy: profile.fieldOfStudy, experienceYears: profile.experienceYears, salaryExpectation: profile.salaryExpectation } }, requirement: job, score: Math.min(100, (skillMatch ? 45 : 0) + (locationMatch ? 25 : 0) + (availabilityMatch ? 15 : 0) + (roleMatch ? 15 : 0)), reasons, isEligible };
    }).filter(match => match.isEligible).sort((a, b) => b.score - a.score);
  }
  const candidates = [...workers, ...syntheticWorkers];
  return candidates
    .map(worker => {
      let score = 0;
      let reasons = [];
      let isEligible = true;

      // 1. Location Match (Critical)
      const workerDistance = cityDistanceKm(worker.location, requirement.location);
      const travelRadius = Number(worker.profile?.maxTravelKm || 0);
      if (workerDistance === 0 || workerDistance <= travelRadius) {
        score += workerDistance === 0 ? 30 : 22;
        reasons.push(workerDistance === 0 ? `Available in ${worker.location}` : `Travels ${workerDistance} km from ${worker.location}`);
      } else {
        isEligible = false;
      }

      // 2. Skill Match (Critical)
      if (worker.skills.includes(requirement.skill)) {
        score += 40;
        reasons.push(`${requirement.skill} skills verified`);
      } else {
        isEligible = false;
      }

      // 3. Availability (Critical)
      if (workerAvailabilityFits(worker, requirement.availability)) {
        score += 10;
        reasons.push('Availability fits the task timing');
      } else {
        isEligible = false;
      }

      // 4. Verification Bonus
      if (worker.verification.status === 'Verified') {
        score += 10;
        reasons.push('Practically Verified');
      }

      // 5. Rating Bonus
      if (worker.stats.averageRating >= 4.5) {
        score += 10;
        reasons.push(`${worker.stats.averageRating}/5 average rating`);
      } else if (worker.stats.averageRating >= 4.0) {
        score += 5;
        reasons.push(`${worker.stats.averageRating}/5 average rating`);
      }

      // 6. Experience Bonus
      if (worker.stats.tasksCompleted > 0) {
        // cap at 10 for score calculation
        score += Math.min(worker.stats.tasksCompleted, 10);
        reasons.push(`${worker.stats.tasksCompleted} completed tasks`);
      }

      const relatedProof = proofRecords.filter(record => record.workerId === worker.id && record.skill === requirement.skill);
      if (relatedProof.length) {
        score += Math.min(8, relatedProof.length * 4);
        reasons.push(`${relatedProof.length} employer-reported trial record${relatedProof.length === 1 ? '' : 's'} for this skill`);
      }
      if (relatedProof.some(record => record.workerResponse === 'Confirmed by worker')) reasons.push('At least one trial record confirmed by worker');

      if (worker.profile?.preferredRoles?.length) reasons.push(`Interested in ${worker.profile.preferredRoles.join(', ')}`);

      return {
        worker,
        score: Math.min(score, 100), // Cap at 100
        reasons,
        isEligible
      };
    })
    .filter(match => match.isEligible)
    .sort((a, b) => b.score - a.score); // Highest score first
};
