const API_URL = 'http://localhost:3001/api';

async function fetchWithAuth(endpoint, options = {}) {
  let token = null;
  if (typeof window !== 'undefined') {
    token = localStorage.getItem('token');
  }
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  let data;
  const contentType = response.headers.get("content-type");
  if (contentType && contentType.indexOf("application/json") !== -1) {
    data = await response.json();
  } else {
    data = { message: await response.text() };
  }

  if (!response.ok) {
    throw new Error(data.error || data.message || 'API Error');
  }
  return data;
}

export const api = {
  login: (email, password) => fetchWithAuth('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  }),
  register: (email, password, name) => fetchWithAuth('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ email, password, name }),
  }),
  getMe: () => fetchWithAuth('/auth/me'),
  getCourses: () => fetchWithAuth('/content/courses'),
  getLesson: (id) => fetchWithAuth(`/content/lessons/${id}`),
  generateExercise: (topic, difficulty) => fetchWithAuth('/content/generate-exercise', {
    method: 'POST',
    body: JSON.stringify({ topic, difficulty }),
  }),
  submitExercise: (exerciseId, code) => fetchWithAuth('/content/exercises/submit', {
    method: 'POST',
    body: JSON.stringify({ exerciseId, code }),
  }),
  // Quiz endpoints
  getQuizzes: () => fetchWithAuth('/quiz/quizzes'),
  getQuiz: (id) => fetchWithAuth(`/quiz/quizzes/${id}`),
  submitQuiz: (quizId, answers) => fetchWithAuth('/quiz/quizzes/submit', {
    method: 'POST',
    body: JSON.stringify({ quizId, answers }),
  }),
  getLeaderboard: () => fetchWithAuth('/quiz/leaderboard'),
  getMyQuizzes: () => fetchWithAuth('/quiz/my-quizzes'),
  seedQuizzes: () => fetchWithAuth('/quiz/seed-quizzes', { method: 'POST' }),
  generateAIQuiz: (topic, difficulty, stage) => fetchWithAuth('/quiz/generate-ai-quiz', {
    method: 'POST',
    body: JSON.stringify({ topic, difficulty, stage }),
  }),
  getLearningRoadmap: () => fetchWithAuth('/quiz/learning-roadmap'),
  // Code challenge endpoints
  getCodeChallenges: () => fetchWithAuth('/code/challenges'),
  getCodeChallenge: (id) => fetchWithAuth(`/code/challenges/${id}`),
  submitCode: (challengeId, code) => fetchWithAuth('/code/submit', {
    method: 'POST',
    body: JSON.stringify({ challengeId, code }),
  }),
  generateAIChallenge: (topic, difficulty) => fetchWithAuth('/code/generate-challenge', {
    method: 'POST',
    body: JSON.stringify({ topic, difficulty }),
  }),
  getEnhancedLeaderboard: () => fetchWithAuth('/code/enhanced-leaderboard'),
  // Manual seed endpoints (no API required)
  seedCodeChallenges: () => fetchWithAuth('/code/seed-challenges', { method: 'POST' }),
  seedQuiz: () => fetchWithAuth('/code/seed-quiz', { method: 'POST' }),
};
