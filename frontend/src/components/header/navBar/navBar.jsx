import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

import styles from "./navBar.module.css";

let isLoaded = false;

export default function NavBar() {
    const [loading, setLoading] = useState(!isLoaded);

    useEffect(() => {
        if (isLoaded) return;

        const timer = setTimeout(() => {
            isLoaded = true;
            setLoading(false);
        }, 700);

        return () => clearTimeout(timer);
    }, []);

    const data = [
        { name: "Home", path: "/" },
        { name: "Shop", path: "/shop" },
        { name: "Blogs", path: "/blogs" },
        { name: "About", path: "/about" },
        { name: "Contact", path: "/contact" }
    ];

    return (
        <div className={styles.navBar}>
            {data.map((item) => (
                <Link
                    to={item.path}
                    className={`underline ${styles.link}`}
                    key={item.name}
                >
                    {item.name}
                </Link>
            ))}
        </div>
    );
}