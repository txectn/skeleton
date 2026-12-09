import { Link, useLocation } from "react-router-dom";

import { useApiQuery } from "../../../hooks/queries/useApiQuery";

import { iconStyle } from "../../../assets/theme/theme";

import styles from "./logo.module.css";

export default function Logo() {
    const { pathname } = useLocation();

    const {
        data: site_settings,
        isLoading,
    } = useApiQuery({
        path: "/api/site-settings/",
        auth: false,
        queryKey: ["site_settings"],
        refetchOnWindowFocus: false,
    });

    // const siteName = site_settings?.site_name || "LAPHAEL";
    const siteName = "LAPHAEL";
    // const logo = site_settings?.logo || "/logo.png";
    const logo = "/logo.png";

    const handleClick = () => {
        if (pathname === "/") {
            window.scrollTo({
                top: 0,
                behavior: "smooth",
            });
        }
    };

    return (
        <Link onClick={handleClick} to="/" className={styles.logo}>
            {logo && (
                <img
                    src={logo}
                    alt={`${siteName} logo`}
                    width={iconStyle.size.base}
                />
            )}

            <span>{siteName}</span>
        </Link>
    );
}