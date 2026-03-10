const API_BASE = 'http://localhost:3001/api';

export interface WealthData {
    name: string;
    netWorthUsd: number;
    growthRate: number;
    earningsPerSecondUsd: number;
    verdict: string;
    holdings: Array<{
        name: string;
        valueUsd: number;
        type: 'Company' | 'Asset' | 'Real Estate' | 'Other';
    }>;
}

export interface PredictionEntry {
    id: number;
    userName: string;
    predictions: string[];
    createdAt: string;
}

export interface TopFiveEntry {
    name: string;
    netWorthUsd: number;
    change: string;
}

export interface AuthResponse {
    token: string;
    user: {
        id: number;
        username: string;
        email: string;
    };
    error?: string;
}

export const fetchWealthData = async (query: string): Promise<WealthData> => {
    const response = await fetch(`${API_BASE}/wealth/${encodeURIComponent(query)}`);
    const data = await response.json();
    if (!data.success) throw new Error(data.error);
    return data.data;
};

export const fetchPredictions = async (): Promise<PredictionEntry[]> => {
    const response = await fetch(`${API_BASE}/predictions`);
    const data = await response.json();
    if (!data.success) throw new Error(data.error);
    return data.data;
};

export const submitPrediction = async (userName: string, predictions: string[]): Promise<void> => {
    const response = await fetch(`${API_BASE}/predictions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userName, predictions })
    });
    const data = await response.json();
    if (!data.success) throw new Error(data.error);
};

export const fetchTopFive = async (): Promise<TopFiveEntry[]> => {
    const response = await fetch(`${API_BASE}/wealth/top-5`);
    const data = await response.json();
    if (!data.success) throw new Error(data.error);
    return data.data;
};

export const loginUser = async (email: string, password: string): Promise<AuthResponse> => {
    const response = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    });
    return response.json();
};

export const signupUser = async (username: string, email: string, password: string): Promise<AuthResponse> => {
    const response = await fetch(`${API_BASE}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password })
    });
    return response.json();
};
