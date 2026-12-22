const skills = ['Solar Installation', 'Electrical Wiring', 'Switchboard Repair', 'Plumbing', 'General Maintenance'];
const cities = ['Meerut', 'Ghaziabad', 'Delhi'];
const firstNames = ['Neeraj', 'Pooja', 'Imran', 'Kavita', 'Sanjay', 'Farah', 'Deepa', 'Arjun', 'Nisha', 'Manoj', 'Ritika', 'Salim', 'Anjali', 'Vikas', 'Meena'];
const lastNames = ['Sharma', 'Khan', 'Verma', 'Yadav', 'Singh', 'Kumar', 'Gupta', 'Ali', 'Rana', 'Joshi'];
const qualifications = ['Class 10', 'Class 12', 'ITI / Trade certificate', 'Diploma', 'Below Class 10'];
const roles = ['Solar Installer', 'Electrician', 'Maintenance Technician', 'Plumber', 'Construction Helper'];
const salaryBands = [600, 700, 800, 900, 1000];

// Six clearly synthetic demo profiles for each supported skill and city.
export const syntheticWorkers = skills.flatMap((skill, skillIndex) => cities.flatMap((location, cityIndex) =>
  Array.from({ length: 6 }, (_, index) => {
    const personIndex = (skillIndex * 7 + cityIndex * 3 + index) % firstNames.length;
    const years = (index + skillIndex + cityIndex) % 6;
    const rating = Number((4.1 + ((index + cityIndex) % 9) / 10).toFixed(1));
    return {
      id: `synthetic-${skillIndex}-${cityIndex}-${index}`,
      name: `${firstNames[personIndex]} ${lastNames[(personIndex + skillIndex + cityIndex) % lastNames.length]}`,
      location,
      availability: index === 5 ? 'Available tomorrow' : 'Available',
      skills: [skill],
      verification: { status: index === 3 ? 'Unverified' : 'Verified', badge: index < 2 ? 'Gold' : 'Silver', practicalAssessment: index === 3 ? 'Assessment pending' : `Passed (${skill} practical assessment)`, verifier: index === 3 ? null : `Proofly demo assessor, ${location}`, date: '2026-10-12' },
      stats: { tasksCompleted: years * 2 + index, averageRating: rating, repeatAssignments: index % 3 },
      history: [],
      avatarUrl: `https://api.dicebear.com/7.x/notionists/svg?seed=demo-${skillIndex}-${cityIndex}-${index}`,
      synthetic: true,
      profile: { education: qualifications[(index + skillIndex) % qualifications.length], fieldOfStudy: skill, skills: [skill], experienceYears: years, preferredRoles: [roles[skillIndex]], preferredLocation: location, maxTravelKm: [5, 10, 15, 20, 25, 10][index], salaryExpectation: salaryBands[(index + skillIndex) % salaryBands.length], availability: index === 5 ? 'Available tomorrow' : 'Available now', certifications: index % 2 ? '' : `${skill} safety and practice certificate` }
    };
  })
));
