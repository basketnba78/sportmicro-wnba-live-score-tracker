import fetch from 'node-fetch';

const API_BASE_URL = 'https://basketball.sportmicro.com';

export const fetchSportmicroData = async (endpoint: string, options: RequestInit = {}) => {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      ...options.headers,
      'Accept': 'application/json',
    }
  });
  if (!response.ok) {
    throw new Error(`Error fetching data: ${response.statusText}`);
  }
  return response.json();
};
