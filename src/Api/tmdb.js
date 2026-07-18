const ACCESS_TOKEN = import.meta.env.VITE_TMDB_ACCESS_TOKEN;

export const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${ACCESS_TOKEN}`,
  },
};

export const TMDB_BASE_URL = "https://api.themoviedb.org/3";

export const fetchFromTMDB = async (endpoint) => {
  const response = await fetch(`${TMDB_BASE_URL}${endpoint}`, API_OPTIONS);

  if (!response.ok) {
    throw new Error(`TMDB Error: ${response.status}`);
  }

  return response.json();
};