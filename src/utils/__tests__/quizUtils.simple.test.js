import { calculateRecommendation, validateQuizAnswers, calculateProgress } from '../quizUtils';

describe('Quiz Utils', () => {
  describe('calculateRecommendation', () => {
    const mockMappings = [
      { minScore: 0, maxScore: 5, recommendation: 'Beginner Fitness Plan' },
      { minScore: 6, maxScore: 10, recommendation: 'Intermediate Fitness Plan' },
      { minScore: 11, maxScore: 15, recommendation: 'Advanced Fitness Plan' },
    ];

    it('returns beginner plan for low scores', () => {
      const answers = { q1: '0', q2: '1', q3: '0' };
      
      const result = calculateRecommendation(answers, mockMappings);
      expect(result).toBe('Beginner Fitness Plan');
    });

    it('returns intermediate plan for medium scores', () => {
      const answers = { q1: '2', q2: '2', q3: '2' };
      
      const result = calculateRecommendation(answers, mockMappings);
      expect(result).toBe('Intermediate Fitness Plan');
    });

    it('returns advanced plan for high scores', () => {
      const answers = { q1: '4', q2: '4', q3: '4' };
      
      const result = calculateRecommendation(answers, mockMappings);
      expect(result).toBe('Advanced Fitness Plan');
    });

    it('returns default plan when no mapping matches', () => {
      const answers = { q1: '6', q2: '6', q3: '6' };
      
      const result = calculateRecommendation(answers, mockMappings);
      expect(result).toBe('Beginner Fitness Plan');
    });

    it('handles empty answers', () => {
      const answers = {};
      
      const result = calculateRecommendation(answers, mockMappings);
      expect(result).toBe('Beginner Fitness Plan');
    });

    it('handles empty mappings', () => {
      const answers = { q1: '2', q2: '2' };
      
      const result = calculateRecommendation(answers, []);
      expect(result).toBe('Beginner Fitness Plan');
    });
  });

  describe('validateQuizAnswers', () => {
    const mockQuestions = [
      { id: 'q1', question: 'Question 1' },
      { id: 'q2', question: 'Question 2' },
      { id: 'q3', question: 'Question 3' },
    ];

    it('returns valid for complete answers', () => {
      const answers = { q1: '0', q2: '1', q3: '2' };
      
      const result = validateQuizAnswers(answers, mockQuestions);
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('returns invalid for incomplete answers', () => {
      const answers = { q1: '0', q2: '1' };
      
      const result = validateQuizAnswers(answers, mockQuestions);
      expect(result.isValid).toBe(false);
      expect(result.errors).toHaveLength(1);
      expect(result.errors[0]).toContain('Question 3');
    });

    it('returns invalid for empty answers', () => {
      const answers = {};
      
      const result = validateQuizAnswers(answers, mockQuestions);
      expect(result.isValid).toBe(false);
      expect(result.errors).toHaveLength(3);
    });
  });

  describe('calculateProgress', () => {
    it('calculates progress correctly', () => {
      expect(calculateProgress(0, 5)).toBe(20);
      expect(calculateProgress(2, 5)).toBe(60);
      expect(calculateProgress(4, 5)).toBe(100);
    });

    it('handles edge cases', () => {
      expect(calculateProgress(0, 0)).toBe(0);
      expect(calculateProgress(0, 1)).toBe(100);
    });
  });
});
