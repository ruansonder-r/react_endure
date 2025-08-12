/**
 * Calculate recommendation based on quiz answers and mappings
 * @param {Object} answers - User's quiz answers
 * @param {Array} mappings - Array of score-to-recommendation mappings
 * @returns {string} - Recommended fitness plan
 */
export const calculateRecommendation = (answers, mappings) => {
  // Calculate total score from answers
  let score = 0;
  Object.values(answers).forEach(answer => {
    score += parseInt(answer) || 0;
  });
  
  // Find recommendation based on score
  let recommendation = 'Beginner Fitness Plan'; // Default
  
  for (const mapping of mappings) {
    if (score >= mapping.minScore && score <= mapping.maxScore) {
      recommendation = mapping.recommendation;
      break;
    }
  }
  
  return recommendation;
};

/**
 * Validate quiz answers
 * @param {Object} answers - User's quiz answers
 * @param {Array} questions - Array of quiz questions
 * @returns {Object} - Validation result with isValid and errors
 */
export const validateQuizAnswers = (answers, questions) => {
  const errors = [];
  
  questions.forEach((question, index) => {
    if (!answers[question.id]) {
      errors.push(`Question ${index + 1} is required`);
    }
  });
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Calculate quiz progress percentage
 * @param {number} currentQuestion - Current question index (0-based)
 * @param {number} totalQuestions - Total number of questions
 * @returns {number} - Progress percentage (0-100)
 */
export const calculateProgress = (currentQuestion, totalQuestions) => {
  if (totalQuestions === 0) return 0;
  return Math.round(((currentQuestion + 1) / totalQuestions) * 100);
};
