// import { useEffect } from "react";

// import { useApiQuery } from "../hooks/queries/useApiQuery";

// export default function SiteMetadata() {
//     const {
//         data: site_settings,
//         error,
//     } = useApiQuery({
//         path: "/api/site-settings/",
//         auth: false,
//         queryKey: ["site_settings"],
//         refetchOnWindowFocus: false,
//     });

//     useEffect(() => {
//         if (error || !site_settings) return;

//         const favicon = site_settings?.favicon;
//         const site_name = site_settings?.site_name;

//         // Update page title
//         if (site_name) {
//             let title = document.querySelector("title");

//             if (!title) {
//                 title = document.createElement("title");
//                 document.head.appendChild(title);
//             }

//             title.textContent = `${site_name} Shop`
//                 .toLowerCase()
//                 .replace(/\b\w/g, char => char.toUpperCase());
//         }

//         // Update favicon
//         if (favicon) {
//             let link = document.querySelector("link[rel~='icon']");

//             if (!link) {
//                 link = document.createElement("link");
//                 link.rel = "icon";
//                 document.head.appendChild(link);
//             }

//             link.href = favicon;
//         }

//     }, [site_settings, error]);

//     return null;
// }









// import { useEffect } from "react";
// import { useLocation } from "react-router-dom";

// import { useApiQuery } from "../hooks/queries/useApiQuery";

// export default function SiteMetadata() {
//     const { pathname } = useLocation();

//     const {
//         data: site_settings,
//         error,
//     } = useApiQuery({
//         path: "/api/site-settings/",
//         auth: false,
//         queryKey: ["site_settings"],
//         refetchOnWindowFocus: false,
//     });

//     useEffect(() => {
//         if (error || !site_settings) return;

//         const siteName = site_settings.site_name || "Shop";
//         const favicon = site_settings.favicon;

//         // Route titles
//         const routes = {
//             "/": "Home",
//             "/home": "Home",
//         };

//         const pageTitle = routes[pathname] || "Page";

//         // Update page title
//         document.title = `${pageTitle} | ${siteName}`
//             .toLowerCase()
//             .replace(/\b\w/g, char => char.toUpperCase());

//         // Update favicon
//         if (favicon) {
//             let link = document.querySelector("link[rel~='icon']");

//             if (!link) {
//                 link = document.createElement("link");
//                 link.rel = "icon";
//                 document.head.appendChild(link);
//             }

//             link.href = favicon;
//         }

//     }, [pathname, site_settings, error]);

//     return null;
// }







// import { useEffect } from "react";
// import { useLocation, matchPath } from "react-router-dom";

// import { useApiQuery } from "../hooks/queries/useApiQuery";

// export default function SiteMetadata() {
//     const { pathname } = useLocation();

//     const {
//         data: site_settings,
//         error,
//     } = useApiQuery({
//         path: "/api/site-settings/",
//         auth: false,
//         queryKey: ["site_settings"],
//         refetchOnWindowFocus: false,
//     });

//     useEffect(() => {
//         if (error || !site_settings) return;

//         const siteName = site_settings.site_name || "Shop";
//         const favicon = site_settings.favicon;

//         // Static routes
//         const routes = {
//             "/": "Home",
//             "/home": "Home",
//             "/products": "Products",
//             "/blogs": "Blogs",
//             "/collections": "Collections",
//             "/cart": "Cart",
//             "/about": "About Us",
//             "/contact": "Contact",
//         };

//         // Dynamic routes
//         const dynamicRoutes = [
//             { path: "/products/:slug", title: "Product" },
//             { path: "/blogs/:slug", title: "Blog" },
//             { path: "/collections/:slug", title: "Collection" },
//             { path: "/categories/:slug", title: "Category" },
//         ];

//         // Match dynamic routes
//         const matchedRoute = dynamicRoutes.find(route =>
//             matchPath(route.path, pathname)
//         );

//         const pageTitle = routes[pathname] || matchedRoute?.title || "Page";

//         // Update page title
//         document.title = pathname === "/"
//             ? `${siteName} Shop`
//             : `${pageTitle} | ${siteName}`;

//         // Update favicon
//         if (favicon) {
//             let link = document.querySelector("link[rel~='icon']");

//             if (!link) {
//                 link = document.createElement("link");
//                 link.rel = "icon";
//                 link.type = "image/png";
//                 document.head.appendChild(link);
//             }

//             link.href = favicon;
//         }

//     }, [pathname, site_settings, error]);

//     return null;
// }




import { useEffect } from "react";

import { useApiQuery } from "../hooks/queries/useApiQuery";

export default function SiteMetadata() {
    const {
        data: site_settings,
    } = useApiQuery({
        path: "/api/site-settings/",
        auth: false,
        queryKey: ["site_settings"],
        refetchOnWindowFocus: false,
    });

    useEffect(() => {
        const favicon = site_settings?.favicon;

        if (!favicon) return;

        let link = document.querySelector("link[rel~='icon']");

        if (!link) {
            link = document.createElement("link");
            link.rel = "icon";
            link.type = "image/png";
            document.head.appendChild(link);
        }

        link.href = favicon;

    }, [site_settings]);

    return null;
}