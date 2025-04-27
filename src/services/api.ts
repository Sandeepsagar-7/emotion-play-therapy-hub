
import { toast } from 'sonner';
import { User, Child, EmotionData } from '@/types';

// Base API URL - replace with your actual backend URL when deployed
const API_URL = 'http://localhost:5000/api';

// Generic request handler with error management
async function handleRequest(url: string, options: RequestInit = {}) {
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'An error occurred');
    }

    return await response.json();
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    toast.error(errorMessage);
    throw error;
  }
}

// User Authentication APIs
export const authApi = {
  register: async (userData: Omit<User, 'id'>) => {
    return handleRequest(`${API_URL}/user/register`, {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },
};

// Emotion Detection APIs
export const emotionApi = {
  saveEmotion: async (emotionData: EmotionData & { gameId: string; childId: string }) => {
    return handleRequest(`${API_URL}/emotion/save`, {
      method: 'POST',
      body: JSON.stringify(emotionData),
    });
  },
  
  startDetection: async (gameId: string, childId: string) => {
    return handleRequest(`${API_URL}/start_detection?gameId=${gameId}&childId=${childId}`);
  },
  
  stopDetection: async () => {
    return handleRequest(`${API_URL}/stop_detection`);
  },
  
  getResults: async (gameId: string) => {
    return handleRequest(`${API_URL}/get_results?gameId=${gameId}`);
  },
};

// Therapist APIs
export const therapistApi = {
  reviewChild: async (reviewData: { 
    therapistId: string; 
    childId: string; 
    notes: string; 
    goals?: string;
  }) => {
    return handleRequest(`${API_URL}/therapist/review`, {
      method: 'POST',
      body: JSON.stringify(reviewData),
    });
  },
};

export default {
  auth: authApi,
  emotion: emotionApi,
  therapist: therapistApi,
};
