import 'server-only';

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

export async function tmdbFetch<T>(endpoint: string): Promise<T | null> {
  const token = process.env.TMDB_ACCESS_TOKEN;

  if (!token) {
    throw new Error('TMDB_ACCESS_TOKEN is not defined');
  }

  const response = await fetch(`${TMDB_BASE_URL}${endpoint}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      accept: 'application/json'
    },
    next: {
      revalidate: 3600
    }
  });

  if (!response.ok) {
    if (!response.ok && response.status === 404) return null;
    throw new Error(`TMDB request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
}
