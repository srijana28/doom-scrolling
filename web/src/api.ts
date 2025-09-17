import axios from 'axios';

function resolveBaseUrl(): string {
  // localStorage override from Settings page
  try {
    const ls = localStorage.getItem('apiBase');
    if (ls) return ls;
  } catch {}
  return (import.meta.env.VITE_API_BASE as string) || 'http://localhost:8000';
}

export const api = axios.create({ baseURL: resolveBaseUrl() });

// Update baseURL if user changes settings without reload
api.interceptors.request.use((config) => {
  config.baseURL = resolveBaseUrl();
  return config;
});

export type StatsResponse = {
  total_events: number;
  avg_sentiment: number | null;
  patterns: string[];
};

export async function fetchStats(): Promise<StatsResponse> {
  const { data } = await api.get('/stats');
  return data;
}

export type NudgeResponse = {
  message: string;
  reason: string;
  mood?: string | null;
  sentiment?: number | null;
};

export async function requestNudge(userId: string, recentText?: string, pattern?: string): Promise<NudgeResponse> {
  const { data } = await api.post('/nudge', { user_id: userId, recent_text: recentText, pattern });
  return data;
}


