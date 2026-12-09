import { useState } from "react";

import { useProductQuery } from "../../../hooks/queries/appQueries/productQuery";

import styles from "./searchBar.module.css";

export default function SearchBar() {
    const [query, setQuery] = useState("");

    const {
        data,
        isLoading,
        isError,
        error,
    } = useProductQuery({
        params: {
            search: query,
        },
        refetchOnWindowFocus: false,
    });

    return (
        <div>
            <input
                type="text"
                placeholder="Search..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            <h1><pre>{JSON.stringify(data, null, 2)}</pre></h1>
        </div>
    )
}