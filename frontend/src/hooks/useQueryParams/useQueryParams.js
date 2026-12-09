import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";

export function useQueryParams() {
    const [searchParams, setSearchParams] = useSearchParams();

    // Convert params into a regular object
    const params = useMemo(
        () => Object.fromEntries(searchParams.entries()),
        [searchParams]
    );

    // Query string for API
    const queryString = searchParams.toString();

    const apiQuery = queryString
        ? `?${queryString}`
        : "";

    // Update multiple parameters
    const setParams = useCallback((updates, options = {}) => {
        setSearchParams(current => {
            const next = options.reset
                ? new URLSearchParams()
                : new URLSearchParams(current);

            Object.entries(updates).forEach(([key, value]) => {
                if (
                    value === null ||
                    value === undefined ||
                    value === ""
                ) {
                    next.delete(key);
                } else {
                    next.set(key, String(value));
                }
            });

            return next;
        }, {
            replace: options.replace ?? false
        });
    }, [setSearchParams]);

    // Update one parameter
    const setParam = useCallback((key, value, options) => {
        setParams({ [key]: value }, options);
    }, [setParams]);

    // Remove one parameter
    const removeParam = useCallback((key, options) => {
        setParams({ [key]: null }, options);
    }, [setParams]);

    // Remove all parameters
    const clearParams = useCallback(() => {
        setSearchParams(new URLSearchParams());
    }, [setSearchParams]);

    return {
        params,
        searchParams,

        queryString,
        apiQuery,

        setParam,
        setParams,
        removeParam,
        clearParams
    };
}