/**
 * Convert TVmaze show data
 * into Cineverse format.
 */

export function formatShow(show) {
    if (!show) {
        return null;
    }

    return {
        id: show.id,

        title: show.name || "Untitled",

        slug: createSlug(show.name),

        description:
            cleanSummary(show.summary) ||
            "No description available.",

        genres: show.genres || [],

        genre:
            show.genres?.[0] || "Entertainment",

        rating:
            show.rating?.average || 0,

        language:
            show.language || "Unknown",

        status:
            show.status || "Unknown",

        type:
            show.type || "Show",

        premiered:
            show.premiered || null,

        year:
            getYear(show.premiered),

        runtime:
            show.runtime || show.averageRuntime || null,

        poster:
            show.image?.original ||
            show.image?.medium ||
            null,

        thumbnail:
            show.image?.medium ||
            show.image?.original ||
            null,

        network:
            show.network?.name ||
            show.webChannel?.name ||
            null,

        officialSite:
            show.officialSite || null,

        url:
            show.url || null,
    };
}

/**
 * Convert HTML summary into plain text.
 */
function cleanSummary(summary) {
    if (!summary) {
        return "";
    }

    return summary
        .replace(/<[^>]*>/g, "")
        .replace(/&amp;/g, "&")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .trim();
}

/**
 * Extract year from date.
 */
function getYear(date) {
    if (!date) {
        return null;
    }

    return new Date(date).getFullYear();
}

/**
 * Create URL-friendly slug.
 */
function createSlug(title = "") {
    return title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-");
}