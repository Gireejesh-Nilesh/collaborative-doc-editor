const BASE_URL = "http://localhost:8081"; // Your Spring Boot port

export const apiRequest = async (endpoint, options = {}) => {
  const token = localStorage.getItem("token");

  // Set up standard headers
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  // If a JWT token exists in storage, automatically inject it as a Bearer token
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers,
  };

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, config);
    const data = await response.json().catch(() => null);

    if (!response.ok) {
      throw new Error(
        data?.message || `HTTP Request Failed: ${response.status}`,
      );
    }

    return data;
  } catch (error) {
    console.error(`API Error on ${endpoint}:`, error);
    throw error;
  }
};
