import { useEffect, useRef } from "react";

import { useUIState } from "../../../hooks/uiStateProvider/uiStateProvider";

import styles from "./menu.module.css";

export default function Menu({
    children,
    stateKey = "dropDownMenu",
    ...props
}) {
    const { isOpen, close } = useUIState();

    const menuRef = useRef(null);
    const open = isOpen(stateKey);

    useEffect(() => {
        if (!open) return;

        const handleOutsideClick = (event) => {
            const menu = menuRef.current;

            // Outside the safe zone
            if (menu && !menu.contains(event.target)) {
                close(stateKey);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);

        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
        };
    }, [open, close, stateKey]);

    return (
        <div
            ref={menuRef}
            className={`${styles.menu} ${open ? styles.open : ""}`}
            {...props}
        >
            {children}
        </div>
    );
}