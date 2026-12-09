import { useState, useEffect, useRef } from "react";

import styles from "./floatingMenuShell.module.css";

export default function FloatingMenuShell({
    open,
    setOpen,
    stateKey,
    button,
    children,
    hover = false,
    parentClass = "",
    menuClass = "",
    openClass = "",
}) {
    const [internalOpen, setInternalOpen] = useState(false);

    const parentRef = useRef(null);

    // Detect state type
    const isObjectBased =
        typeof open === "object" &&
        open !== null &&
        !Array.isArray(open);

    const isBooleanBased = typeof open === "boolean";

    const isControlled = isObjectBased || isBooleanBased;

    // Validate object-based state
    if (isObjectBased && stateKey === undefined) {
        console.warn(
            "FloatingMenuShell: stateKey is required when using object-based state."
        );
    }

    // Determine current open state
    const isOpen = isObjectBased
        ? Boolean(open[stateKey])
        : isBooleanBased
            ? open
            : internalOpen;

    // Handle open state
    const handleOpen = (value) => {
        if (typeof setOpen === "function") {
            if (isObjectBased) {
                if (stateKey === undefined) return;

                setOpen(prev => ({
                    ...prev,
                    [stateKey]: value,
                }));
            } else if (isBooleanBased) {
                setOpen(value);
            }
        } else if (!isControlled) {
            setInternalOpen(value);
        }
    };

    // Toggle menu (click mode)
    const toggleMenu = () => {
        if (!hover) {
            handleOpen(!isOpen);
        }
    };

    // Outside click (toggle mode)
    useEffect(() => {
        if (!isOpen || hover) return;

        const handleOutsideClick = (event) => {
            if (!parentRef.current?.contains(event.target)) {
                handleOpen(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);

        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
        };
    }, [isOpen, hover]);

    return (
        <div
            ref={parentRef}
            className={`${styles.parent} ${parentClass}`}
            onMouseEnter={hover ? () => handleOpen(true) : undefined}
            onMouseLeave={hover ? () => handleOpen(false) : undefined}
        >
            <button
                type="button"
                className={styles.menuBtn}
                aria-expanded={isOpen}
                onClick={toggleMenu}
            >
                {button}
            </button>

            <div
                className={`
                    ${styles.menu}
                    ${menuClass}
                    ${isOpen ? styles.open : ""}
                    ${isOpen ? openClass : ""}
                `}
            >
                {children}
            </div>
        </div>
    );
}