const express = require('express');
const router = express.Router();
const { GoogleGenerativeAI } = require('@google/generative-ai');
const Resume = require('../models/Resume');
const { protect } = require('../middleware/auth');

// Calculate rule-based score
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
  // Check if contains experience keywords but isn't just a fresher flag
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

// Generate high quality mock analysis for testing without API key
const generateMockAnalysis = (text, score) => {
  const lower = text.toLowerCase();
  const strengths = [];
  const weaknesses = [];
  const suggestions = [];

  // Strengths based on resume text
  if (lower.includes('react') || lower.includes('javascript') || lower.includes('html') || lower.includes('css')) {
    strengths.push('Good frontend development fundamentals (HTML, CSS, JavaScript, React).');
  } else {
    strengths.push('Clear presentation of technical details.');
  }

  if (lower.includes('project') || lower.includes('portfolio')) {
    strengths.push('Demonstrates practical application through projects.');
  }

  if (lower.includes('education') || lower.includes('b.tech') || lower.includes('college')) {
    strengths.push('Proper academic background details listed.');
  }

  // Weaknesses based on resume text
  if (lower.includes('fresher') || (!lower.includes('experience') && !lower.includes('intern'))) {
    weaknesses.push('Lacks formal internship or industry work experience.');
  }
  if (!lower.includes('certification') && !lower.includes('certified')) {
    weaknesses.push('No professional certifications highlighted.');
  }
  if (text.length < 200) {
    weaknesses.push('The resume content is too brief. Missing professional summary and project details.');
  }

  // Suggestions
  if (weaknesses.some(w => w.includes('internship'))) {
    suggestions.push('Apply for frontend/backend internship roles to gain industry exposure.');
  }
  suggestions.push('Add links to GitHub repositories and live deployments for all listed projects.');
  suggestions.push('Create a professional summary at the beginning of the resume to highlight your career goals.');
  if (lower.includes('react') && !lower.includes('node')) {
    suggestions.push('Learn backend technologies like Node.js and Express to transition to a Full-Stack developer.');
  }

  const careerAdvice = `Based on your score of ${score}/100, you have a solid starting point for a fresher software developer position. Focus on building and deploying 2-3 full-stack projects, and start contributing to open-source to make your GitHub profile stand out. Dedicate time to learning Data Structures and Algorithms (DSA) for placements.`;

  return {
    strengths: strengths.length > 0 ? strengths : ['Structured layout and clear text.'],
    weaknesses: weaknesses.length > 0 ? weaknesses : ['Could benefit from more detail in project descriptions.'],
    suggestions: suggestions,
    careerAdvice
  };
};

// @desc    Analyze resume text, score it and query Gemini
// @route   POST /api/resumes/analyze
// @access  Private
router.post('/analyze', protect, async (req, res) => {
  try {
    const { resumeText } = req.body;

    if (!resumeText || resumeText.trim() === '') {
      return res.status(400).json({ success: false, message: 'Please provide resume content' });
    }

    // 1. Calculate Score
    const { score } = calculateScore(resumeText);

    // 2. Gemini Analysis
    let analysisResult;
    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey && apiKey.trim() !== '') {
      try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

        const prompt = `Analyze this resume for a fresher software developer role. Provide the feedback in structured JSON format. 
Your output must be a valid JSON object matching this schema:
{
  "strengths": ["strength 1", "strength 2", ...],
  "weaknesses": ["weakness 1", "weakness 2", ...],
  "suggestions": ["suggestion 1", "suggestion 2", ...],
  "careerAdvice": "detailed career recommendation / guidance for software engineering role"
}

Resume text:
${resumeText}`;

        const result = await model.generateContent({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: 'application/json'
          }
        });

        const responseText = result.response.text();
        analysisResult = JSON.parse(responseText);
      } catch (geminiError) {
        console.error('Gemini API Error, falling back to rule-based analysis:', geminiError);
        analysisResult = generateMockAnalysis(resumeText, score);
      }
    } else {
      console.log('No GEMINI_API_KEY found. Using rule-based mock analysis.');
      analysisResult = generateMockAnalysis(resumeText, score);
    }

    // 3. Save to DB
    const resumeAnalysis = new Resume({
      userId: req.user._id,
      resumeText,
      score,
      strengths: analysisResult.strengths,
      weaknesses: analysisResult.weaknesses,
      suggestions: analysisResult.suggestions,
      careerAdvice: analysisResult.careerAdvice || analysisResult.careerRecommendations
    });

    await resumeAnalysis.save();

    res.status(201).json({
      success: true,
      analysis: resumeAnalysis
    });
  } catch (error) {
    console.error('Analyze error:', error);
    res.status(500).json({ success: false, message: 'Server error during analysis' });
  }
});

// @desc    Get user's resumes
// @route   GET /api/resumes/my-resumes
// @access  Private
router.get('/my-resumes', protect, async (req, res) => {
  try {
    const resumes = await Resume.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json({
      success: true,
      count: resumes.length,
      resumes
    });
  } catch (error) {
    console.error('Fetch resumes error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @desc    Get single resume details
// @route   GET /api/resumes/:id
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, userId: req.user._id });

    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume analysis not found' });
    }

    res.json({
      success: true,
      resume
    });
  } catch (error) {
    console.error('Fetch single resume error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
