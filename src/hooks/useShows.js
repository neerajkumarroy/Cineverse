import { useCallback, useEffect, useState } from "react";

import {
    getShows,
    searchShows,
} from "../services/tvmazeApi";

import { formatShow } from "../utils/formatShow";

function useShows() {
    const [shows, setShows] = useState([]);

    const [searchResults, setSearchResults] = useState([]);

    const [loading, setLoading] = useState(false);

    const [searchLoading, setSearchLoading] =
        useState(false);

    const [error, setError] = useState(null);

    /**
     * Load all shows
     */
    const loadShows = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const data = await getShows(0);

            const formattedShows = data
                .map(formatShow)
                .filter(Boolean);

            setShows(formattedShows);

            console.log(
                "✅ Formatted Shows:",
                formattedShows
            );
        } catch (err) {
            console.error(
                "❌ Failed to load shows:",
                err
            );

            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    /**
     * Search shows
     */
    const search = useCallback(async (query) => {
        const cleanQuery = query.trim();

        if (!cleanQuery) {
            setSearchResults([]);
            return;
        }

        try {
            setSearchLoading(true);
            setError(null);

            console.log(
                "🔎 Searching:",
                cleanQuery
            );

            const data =
                await searchShows(cleanQuery);

            const formattedResults = data
                .map((item) => formatShow(item.show))
                .filter(Boolean);

            setSearchResults(formattedResults);

            console.log(
                "✅ Search Results:",
                formattedResults
            );
        } catch (err) {
            console.error(
                "❌ Search failed:",
                err
            );

            setError(err.message);
            setSearchResults([]);
        } finally {
            setSearchLoading(false);
        }
    }, []);

    /**
     * Initial API request
     */
    useEffect(() => {
        loadShows();
    }, [loadShows]);

    return {
        shows,
        searchResults,

        loading,
        searchLoading,

        error,

        loadShows,
        search,
    };
}

export default useShows;