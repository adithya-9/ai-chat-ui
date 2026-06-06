import { FormData } from '../types';

const API_BASE_URL = 'https://ai-chat-backend-production-ef56.up.railway.app';

export const generateCoverLetter = async (formData: FormData) => {
  const response = await fetch(`${API_BASE_URL}/ai/v2/cover-letter`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData),
  });

  if (!response.ok) {
    throw new Error(`Error: ${response.statusText}`);
  }

  return response.text();
};

export const askAssistant = async (message: string) => {
  const response = await fetch(`${API_BASE_URL}/ai/v2/ask`, {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain',
    },
    body: message,
  });

  if (!response.ok) {
    throw new Error('Failed to get response');
  }

  return response.text();
};
