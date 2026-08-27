const TVMAZE_BASE_URL = "https://api.tvmaze.com";

/**
 * Generic TVmaze API request
 */
async function tvmazeRequest(endpoint) {
  const response = await fetch(
    `${TVMAZE_BASE_URL}${endpoint}`
  );

  if (!response.ok) {
    throw new Error(
      `TVmaze API Error: ${response.status} ${response.statusText}`
    );
  }

  return response.json();
}

/**
 * Get shows
 */
export async function getShows(page = 0) {
  return tvmazeRequest(`/shows?page=${page}`);
}

/**
 * Search shows
 */
export async function searchShows(query) {
  if (!query.trim()) {
    return [];
  }

  const data = await tvmazeRequest(
    `/search/shows?q=${encodeURIComponent(query)}`
  );

  return data;
}

/**
 * Get single show
 */
export async function getShow(showId) {
  return tvmazeRequest(`/shows/${showId}`);
}

/**
 * Get show with episodes
 */
export async function getShowWithEpisodes(showId) {
  return tvmazeRequest(
    `/shows/${showId}?embed=episodes`
  );
}

/**
 * Get show cast
 */
export async function getShowCast(showId) {
  return tvmazeRequest(
    `/shows/${showId}/cast`
  );
}

/**
 * Get show images
 */
export async function getShowImages(showId) {
  return tvmazeRequest(
    `/shows/${showId}/images`
  );
}

/**
 * Get today's schedule
 */
export async function getSchedule(
  country = "US"
) {
  return tvmazeRequest(
    `/schedule?country=${country}`
  );
}