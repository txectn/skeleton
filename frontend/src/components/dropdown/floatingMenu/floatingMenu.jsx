
import { Link } from "react-router-dom";
import {
    Fragment,
    useState,
    useRef,
    useEffect,
    useCallback,
    useLayoutEffect,
} from "react";

import { ChevronDown } from "lucide-react";

import { iconStyle } from "../../../assets/theme/theme";

import styles from "./floatingMenu.module.css";

export default function FloatingMenu({
    data,
    selected,
    setSelected,
    selectedItem,
    hover = false,
    btn = false,
    parentClass,
    menuBtnClass,
    valueClass,
    arrowClass,
    arrowActiveClass,
    menuClass,
    openClass,
    menuItemClass,
}) {
    const [open, setOpen] = useState(false);

    // Internal selection fallback
    const [internalSelected, setInternalSelected] = useState(
        data?.menuItem?.[0] ?? null
    );

    // Determine selection source
    const currentSelected = selected !== undefined
        ? selected
        : internalSelected;

    const parentRef = useRef(null);
    const btnRef = useRef(null);
    const menuRef = useRef(null);

    // Sync internal selection when menu data changes
    useEffect(() => {
        const firstItem = data?.menuItem?.[0] ?? null;

        setInternalSelected(firstItem);

        if (typeof setSelected === "function") {
            setSelected(firstItem);
        }
    }, [data?.menuItem, setSelected]);

    // Notify parent about selection changes
    useEffect(() => {
        if (btn && currentSelected && typeof selectedItem === "function") {
            selectedItem(currentSelected);
        }
    }, [currentSelected, btn, selectedItem]);

    // Toggle menu (click mode)
    const toggleMenu = () => {
        if (!hover) {
            setOpen(prev => !prev);
        }
    };

    // Select menu item
    const handleSelect = (item) => {
        setInternalSelected(item);

        if (typeof setSelected === "function") {
            setSelected(item);
        }

        setOpen(false);
    };

    // Collision handling
    const applyCollision = useCallback(() => {
        const parent = parentRef.current;
        const menu = menuRef.current;

        if (!parent || !menu || !open) return;

        const EDGE_MARGIN = 8;

        // Reset previous collision styles
        menu.classList.remove(styles.dropUp, styles.capped);
        menu.style.left = "0px";
        menu.style.maxHeight = "";

        const viewportWidth = document.documentElement.clientWidth;
        const viewportHeight = window.innerHeight;

        const parentBox = parent.getBoundingClientRect();

        const menuWidth = menu.offsetWidth;
        const menuHeight = menu.offsetHeight;

        // Horizontal collision
        let shift = 0;

        const menuLeft = parentBox.left;
        const menuRight = menuLeft + menuWidth;

        if (menuRight > viewportWidth - EDGE_MARGIN) {
            shift = viewportWidth - EDGE_MARGIN - menuRight;
        }

        if (menuLeft + shift < EDGE_MARGIN) {
            shift = EDGE_MARGIN - menuLeft;
        }

        menu.style.left = `${shift}px`;

        // Vertical collision
        const roomBelow = viewportHeight - parentBox.bottom - EDGE_MARGIN;
        const roomAbove = parentBox.top - EDGE_MARGIN;

        const shouldDropUp =
            menuHeight > roomBelow && roomAbove > roomBelow;

        if (shouldDropUp) {
            menu.classList.add(styles.dropUp);
        }

        // Height restriction
        const availableHeight = shouldDropUp ? roomAbove : roomBelow;

        if (menuHeight > availableHeight) {
            menu.style.maxHeight = `${Math.max(0, availableHeight)}px`;
            menu.classList.add(styles.capped);
        }
    }, [open]);

    // Calculate collision before paint
    useLayoutEffect(() => {
        if (open) {
            applyCollision();
        }
    }, [open, applyCollision]);

    // Outside click
    useEffect(() => {
        if (!open || hover) return;

        const handleOutsideClick = (event) => {
            if (!parentRef.current?.contains(event.target)) {
                setOpen(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);

        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
        };
    }, [open, hover]);

    // Recalculate collision on resize and scroll
    useEffect(() => {
        if (!open) return;

        const handlePositionChange = () => {
            applyCollision();
        };

        window.addEventListener("resize", handlePositionChange);
        window.addEventListener("scroll", handlePositionChange, true);

        return () => {
            window.removeEventListener("resize", handlePositionChange);
            window.removeEventListener("scroll", handlePositionChange, true);
        };
    }, [open, applyCollision]);

    return (
        <div
            className={`${styles.parent} ${parentClass}`}
            ref={parentRef}
            onMouseEnter={hover ? () => setOpen(true) : undefined}
            onMouseLeave={hover ? () => setOpen(false) : undefined}
        >
            <button
                ref={btnRef}
                className={`${styles.menuBtn} ${menuBtnClass}`}
                type="button"
                aria-expanded={open}
                onClick={toggleMenu}
            >
                <span className={`${styles.value} ${valueClass}`}>
                    {btn ? currentSelected?.name : data?.menuBtn?.name}
                </span>

                <span
                    className={`
                        ${styles.arrow}
                        ${arrowClass}
                        ${open ? styles.arrowActive : ""}
                        ${open ? arrowActiveClass : ""}
                    `}
                >
                    <ChevronDown size={iconStyle.size.sm} />
                </span>
            </button>

            <div
                ref={menuRef}
                className={`
                    ${styles.menu}
                    ${menuClass}
                    ${open ? styles.open : ""}
                    ${open ? openClass : ""}
                `}
            >
                {data?.menuItem?.map((item, index) => (
                    <Fragment key={index}>
                        {btn ? (
                            <button
                                type="button"
                                onClick={() => handleSelect(item)}
                                className={`${styles.menuItem} ${menuItemClass}`}
                            >
                                {item.name}
                            </button>
                        ) : (
                            <Link
                                to={item.link}
                                onClick={() => setOpen(false)}
                                className={`${styles.menuItem} ${menuItemClass}`}
                            >
                                {item.name}
                            </Link>
                        )}
                    </Fragment>
                ))}
            </div>
        </div>
    );
}
