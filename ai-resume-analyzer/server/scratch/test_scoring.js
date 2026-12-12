// Local scoring script to verify programmatic scoring logic

const calculateScore = (text) => {
  const lower = text.toLowerCase();
  let score = 0;
  
  const breakdown = {
    education: 0,
    skills: 0,
    projects: 0,
    experience: 0,
    certifications: 0
  };

  // 1. Education (20 points)
  if (
    lower.includes('education') || 
    lower.includes('degree') || 
    lower.includes('b.tech') || 
    lower.includes('btech') || 
    lower.includes('college') || 
    lower.includes('university') || 
    lower.includes('bachelor') || 
    lower.includes('master') ||
    lower.includes('b.sc') ||
    lower.includes('bsc') ||
    lower.includes('m.tech') ||
    lower.includes('mtech')
  ) {
    breakdown.education = 20;
    score += 20;
  }

  // 2. Skills (25 points)
  if (
    lower.includes('skills') || 
    lower.includes('technologies') || 
    lower.includes('languages') || 
    lower.includes('javascript') || 
    lower.includes('python') || 
    lower.includes('react') || 
    lower.includes('node') || 
    lower.includes('html') || 
    lower.includes('css') ||
    lower.includes('java') ||
    lower.includes('c++') ||
    lower.includes('sql') ||
    lower.includes('mongodb')
  ) {
    breakdown.skills = 25;
    score += 25;
  }

  // 3. Projects (25 points)
  if (
    lower.includes('projects') || 
    lower.includes('project') || 
    lower.includes('github') || 
    lower.includes('portfolio') || 
    lower.includes('developed') || 
    lower.includes('built')
  ) {
    breakdown.projects = 25;
    score += 25;
  }

  // 4. Experience (20 points)
  const hasExperienceKeywords = 
    lower.includes('experience') || 
    lower.includes('intern') || 
    lower.includes('internship') || 
    lower.includes('employment') || 
    lower.includes('job') || 
    lower.includes('work history');

  const isFresher = 
    lower.includes('fresher') || 
    lower.includes('no experience') || 
    lower.includes('experience: fresher') || 
    lower.includes('experience:\nfresher') ||
    lower.includes('experience:\r\nfresher') ||
    lower.includes('experience: none');
  
  if (hasExperienceKeywords && !isFresher) {
    breakdown.experience = 20;
    score += 20;
  }

  // 5. Certifications (10 points)
  if (
    lower.includes('certification') || 
    lower.includes('certifications') || 
    lower.includes('certified') || 
    lower.includes('course') || 
    lower.includes('credential')
  ) {
    breakdown.certifications = 10;
    score += 10;
  }

  return { score, breakdown };
};

// Test Case 1: All sections checked except experience (Fresher)
const resume1 = `
Education:
B.Tech Computer Science from XYZ University.

Skills:
React, Node.js, Express, MongoDB, JavaScript.

Projects:
Build a personal portfolio website and hosted it on GitHub.
Developed a full stack Task Management application.

Experience:
Fresher

Certifications:
Certified Web Developer by Udemy.
`;

// Test Case 2: All sections checked including experience (has Internship)
const resume2 = `
Degree: Bachelor of Computer Science.
Skills: Java, Spring Boot, MySQL.
Projects: E-Commerce store.
Experience: Software Engineer Intern at ABC Tech.
Certifications: AWS Cloud Practitioner.
`;

// Test Case 3: Empty resume
const resume3 = `
Just some random text without any sections or keywords.
`;

console.log("Running Scoring Engine Tests...\n");

const res1 = calculateScore(resume1);
console.log("Test Case 1 (Fresher Resume):");
console.log(`Expected Score: 80. Calculated Score: ${res1.score}`);
console.log("Breakdown:", res1.breakdown);
console.log(res1.score === 80 ? "✓ PASS\n" : "✗ FAIL\n");

const res2 = calculateScore(resume2);
console.log("Test Case 2 (Experienced Resume):");
console.log(`Expected Score: 100. Calculated Score: ${res2.score}`);
console.log("Breakdown:", res2.breakdown);
console.log(res2.score === 100 ? "✓ PASS\n" : "✗ FAIL\n");

const res3 = calculateScore(resume3);
console.log("Test Case 3 (Empty/No Keywords Resume):");
console.log(`Expected Score: 0. Calculated Score: ${res3.score}`);
console.log("Breakdown:", res3.breakdown);
console.log(res3.score === 0 ? "✓ PASS\n" : "✗ FAIL\n");

console.log("Testing Complete.");
