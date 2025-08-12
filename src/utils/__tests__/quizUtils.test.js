import { calculateRecommendation } from '../quizUtils';

describe('Quiz Utils', () => {
  describe('calculateRecommendation', () => {
    const mockMappings = [
      { minScore: 0, maxScore: 5, recommendation: 'Beginner Fitness Plan' },
      { minScore: 6, maxScore: 10, recommendation: 'Intermediate Fitness Plan' },
      { minScore: 11, maxScore: 15, recommendation: 'Advanced Fitness Plan' },
    ];

    it('returns beginner plan for low scores', () => {
      const answers = { q1: '0', q2: '1', q3: '0' };
      const score = 1;
      
      const result = calculateRecommendation(answers, mockMappings);
      expect(result).toBe('Beginner Fitness Plan');
    });

    it('returns intermediate plan for medium scores', () => {
      const answers = { q1: '2', q2: '2', q3: '2' };
      const score = 6;
      
      const result = calculateRecommendation(answers, mockMappings);
      expect(result).toBe('Intermediate Fitness Plan');
    });

    it('returns advanced plan for high scores', () => {
      const answers = { q1: '4', q2: '4', q3: '4' };
      const score = 12;
      
      const result = calculateRecommendation(answers, mockMappings);
      expect(result).toBe('Advanced Fitness Plan');
    });

    it('returns default plan when no mapping matches', () => {
      const answers = { q1: '5', q2: '5', q3: '5' };
      const score = 20;
      
      const result = calculateRecommendation(answers, mockMappings);
      expect(result).toBe('Beginner Fitness Plan');
    });

    it('handles empty answers', () => {
      const answers = {};
      const score = 0;
      
      const result = calculateRecommendation(answers, mockMappings);
      expect(result).toBe('Beginner Fitness Plan');
    });

    it('handles empty mappings', () => {
      const answers = { q1: '2', q2: '2' };
      const score = 4;
      
      const result = calculateRecommendation(answers, []);
      expect(result).toBe('Beginner Fitness Plan');
    });
  });
});
