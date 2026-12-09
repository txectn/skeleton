import { useApiQuery } from "../useApiQuery";

export const useProductQuery = ({
    // Path parameters
    pathParams = null,

    // Query parameters
    params = {},

    // TanStack Query options
    ...queryOptions
} = {}) => {

    const path = pathParams
        ? `/api/products/${pathParams}/`
        : "/api/products/";

    const queryKey = pathParams
        ? ["products", "detail", pathParams, params]
        : ["products", "list", params];

    return useApiQuery({
        path,
        params,
        queryKey,
        ...queryOptions,
    });
};