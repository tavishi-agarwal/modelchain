const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// --- Types ---
export interface User {
  id: number;
  username: string;
  email: string;
  created_at: string;
}

export interface AIModel {
  id: number;
  name: string;
  slug: string;
  description: string;
  markdown_readme?: string;
  category: string;
  task: string;
  params_count: string;
  downloads: number;
  rating: number;
  status: string;
  user_id: number;
  created_at: string;
  owner: User;
}

export interface InferenceResponse {
  label: string;
  score: number;
  latency_ms: number;
  timestamp: string;
}

export interface MetricSparkline {
  labels: string[];
  values: number[];
}

export interface DashboardMetric {
  value: string;
  change: string;
  change_type: "positive" | "negative" | "neutral";
  sparkline: MetricSparkline;
}

export interface DashboardAnalytics {
  total_inferences: DashboardMetric;
  average_latency: DashboardMetric;
  api_costs: DashboardMetric;
  success_rate: DashboardMetric;
}

// --- Fetch Wrapper with Error Handling ---
async function fetcher<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${API_URL}${endpoint}`;
  
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options?.headers || {}),
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.detail || `API request failed with status ${response.status}`);
    }

    return await response.json() as T;
  } catch (error: any) {
    console.error(`API Fetch Error [${endpoint}]:`, error);
    throw error;
  }
}

// --- API Service Calls ---
export const api = {
  // Fetch marketplace models
  getModels: async (category?: string, search?: string): Promise<AIModel[]> => {
    let query = "/api/models?";
    if (category) query += `category=${encodeURIComponent(category)}&`;
    if (search) query += `q=${encodeURIComponent(search)}`;
    return fetcher<AIModel[]>(query);
  },

  // Fetch specific model details by ID or slug
  getModel: async (idOrSlug: string | number): Promise<AIModel> => {
    return fetcher<AIModel>(`/api/models/${idOrSlug}`);
  },

  // Register a new model entry
  createModel: async (modelData: {
    name: string;
    description: string;
    category: string;
    task: string;
    params_count: string;
    markdown_readme?: string;
  }): Promise<AIModel> => {
    return fetcher<AIModel>("/api/models/", {
      method: "POST",
      body: JSON.stringify(modelData),
    });
  },

  // Run PyTorch sentiment or toxicity classification forward pass
  runInference: async (modelId: number, text: string): Promise<InferenceResponse> => {
    return fetcher<InferenceResponse>(`/api/inference/${modelId}`, {
      method: "POST",
      body: JSON.stringify({ input_text: text }),
    });
  },

  // Fetch Dashboard Analytics aggregated from postgres logs
  getAnalytics: async (): Promise<DashboardAnalytics> => {
    return fetcher<DashboardAnalytics>("/api/analytics/");
  }
};
