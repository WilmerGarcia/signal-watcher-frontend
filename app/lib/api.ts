const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const setToken = (token: string) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("access_token", token);
  }
};

const getToken = (): string | null => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("access_token");
  }
  return null;
};

const setUser = (user: object) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("user", JSON.stringify(user));
  }
};

// Helper de fetch con headers comunes
async function apiFetch(endpoint: string, options: RequestInit = {}) {
  const token = getToken();

  try {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });

    if (!res.ok) {
      const error = await res.json().catch(() => ({ error: `Error en ${endpoint}` }));
      throw new Error(error.error || `Error en ${endpoint}`);
    }

    return res.json();
  } catch (error) {
    console.error(`❌ Error en la llamada a ${endpoint}:`, error);
    throw error;  // Relanzamos el error para que sea manejado por el código que llame la función
  }
}

// Register
export async function register(email: string, password: string, role: string = "USER", name: string) {
  return apiFetch("/api/auth/register", {
    method: "POST",
    body: JSON.stringify({ email, password, role, name }),
  });
}

// Login
export async function login(email: string, password: string) {
  const data = await apiFetch("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  if (data.access_token) {
    setToken(data.access_token);
    setUser(data.user);
  }
  return data;
}

// API AI
export async function analyzeText(text: string) {
  return apiFetch("/api/analize", {
    method: "POST",
    body: JSON.stringify({ text }),
  });
}

// Create events with AI
export async function simulateEvent() {
  return apiFetch("/api/analize/simulation", {
    method: "POST",
  });
}

// Get events
export async function getEvents(params: {
  label?: string;
  severity?: string;
  watchListId?: string;
  page?: number;
  limit?: number;
} = {}) {
  const query = new URLSearchParams(params as Record<string, string>).toString();
  return apiFetch(`/api/events?${query}`);
}

// Create WatchList
export async function createWatchList(name: string, keywords: string[]) {
  return apiFetch("/api/watchlists", {
    method: "POST",
    body: JSON.stringify({ name, keywords }),
  });
}

// Get WatchList
export async function getWatchLists(page = 1, limit = 10) {
  return apiFetch(`/api/watchlists?page=${page}&limit=${limit}`);
}

// Update Watchlist
export async function updateWatchList(id: string, name: string, keywords: string[]) {
  return apiFetch(`/api/watchlists/${id}`, {
    method: "PUT",
    body: JSON.stringify({ name, keywords }),
  });
}

// Delete Watchlist
export async function deleteWatchList(id: string) {
  return apiFetch(`/api/watchlists/${id}`, {
    method: "DELETE",
  });
}

export async function updateEvent(id: string, state?: string) {
  return apiFetch(`/api/events/${id}`, {
    method: "PUT",
    body: JSON.stringify({ state }),
  });
}
