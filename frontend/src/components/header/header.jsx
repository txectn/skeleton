import { Link, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

import { Button as MuiButton, useMediaQuery } from "@mui/material";

import { Search, ShoppingBag, UserRound, TextAlignJustify, House, Store, ShoppingCart } from "lucide-react";

import { useResponsiveAction } from "../../hooks/responsiveAction/responsiveAction";
import { useUIState } from "../../hooks/uiStateProvider/uiStateProvider";

import { btnStyle, iconStyle } from "../../assets/theme/theme";

import styles from "./header.module.css";

import Logo from "./left/logo";
import Badge from "../badge/badge";
import Menu from "../dropdown/menu/menu";
import NavBar from "./navBar/navBar";

import Drawer from "../drawer/drawer";
import DrawerHeader from "../drawer/drawerHeader";
import SearchBar from "./searchBar/searchBar";

export default function Header() {
    const headerRef = useRef(null);

    const [activeButton, setActiveButton] = useState(null);

    const timeoutRef = useRef(null);

    const bottomHeaderRef = useRef(null);
    const [bScrolled, setBScrolled] = useState(false);

    const [scrolled, setScrolled] = useState(false);

    const [loading, setLoading] = useState(true);

    const { toggle, isOpen, close } = useUIState();

    const location = useLocation();

    const runResponsive = useResponsiveAction();

    const isTablet = useMediaQuery("(max-width: 800px)");
    const isMobile = useMediaQuery("(max-width: 600px)");

    const menuAnchor = isTablet && !isMobile ? "left" : "right";

    useEffect(() => {
        const handleScroll = () => {
            const headerHeight = headerRef.current?.offsetHeight || 0;

            setScrolled(
                window.scrollY > 0 && window.scrollY > headerHeight
            );
        };

        window.addEventListener("scroll", handleScroll, { passive: true });

        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    useEffect(() => {
        let lastScrollY = window.scrollY;

        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            const headerHeight =
                bottomHeaderRef.current?.offsetHeight || 0;

            if (currentScrollY <= 0) {
                setBScrolled(false);
            }
            else if (
                currentScrollY > lastScrollY &&
                currentScrollY > headerHeight
            ) {
                setBScrolled(true);
            }
            else if (currentScrollY < lastScrollY) {
                setBScrolled(false);
            }

            lastScrollY = currentScrollY;
        };

        window.addEventListener("scroll", handleScroll, {
            passive: true
        });

        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 700);

        return () => clearTimeout(timer);
    }, []);

    const handleOpen = (stateKey) => {
        runResponsive(() => toggle(stateKey));
    };

    const isCurrentPath = (path) => {
        if (path === "/") {
            return location.pathname === "/";
        }

        return location.pathname.startsWith(path);
    };

    const trigger = (buttonId) => {
        setActiveButton(buttonId);

        clearTimeout(timeoutRef.current);

        timeoutRef.current = setTimeout(() => {
            setActiveButton(null);
        }, 200);
    };

    const Button = ({
        id,
        icon: Icon,
        sx,
        size = iconStyle.size.base,
        color = iconStyle.color.main,
        right = "0",
        badge = false,
        badge_value = 0,
        onClick,
    }) => {

        return (
            <MuiButton
                onClick={() => {
                    onClick?.();
                    if (id) {
                        trigger(id);
                    }
                }}

                className={
                    activeButton === id
                        ? "btn-effect"
                        : ""
                }

                sx={{
                    ...btnStyle.default,
                    borderRadius: "12px",
                    minWidth: {
                        xs: "45px",
                        sm: "40px",
                    },
                    minHeight: {
                        xs: "45px",
                        sm: "40px",
                    },

                    position: "absolute",
                    top: "50%",
                    transform: "translateY(-50%)",
                    right: right,
                    zIndex: "1",

                    // background: "yellow",

                    ...sx
                }}
            >
                {badge && (
                    <Badge value={badge_value} />
                )}
                <Icon size={size} color={color} />
            </MuiButton>
        );
    };

    const BottomNavBtn = ({
        id,
        onClick,
        icon: Icon,
        strokeWidth,
        size = iconStyle.size.base,
        color = iconStyle.color.main,
        label,
        sx,
        isLink = false,
        to,
        badge = false,
        badge_value = 0,
        currentPath = false,
    }) => {

        return (
            <MuiButton
                component={isLink ? Link : "button"}
                to={isLink ? to : undefined}
                onClick={() => {
                    onClick?.();
                    if (id) {
                        trigger(id);
                    }
                }}
                className={`${styles.bottomNavCol} ${activeButton === id ? "btn-effect" : ""}`}
                sx={{
                    ...btnStyle.default,
                    padding: 0,
                    borderRadius: 0,
                    ...sx,
                }}
            >
                <span className={styles.bottomNavIcon}>
                    <Icon
                        strokeWidth={strokeWidth}
                        size={size}
                        color={currentPath ? "var(--badge-bg)" : color}
                    />
                    {badge && (
                        <Badge
                            sx={{
                                top: "-0.5rem",
                                right: "-1rem",
                            }}
                            value={badge_value}
                        />
                    )}
                </span>
                <span style={{ color: currentPath ? "var(--badge-bg)" : "var(--text-main)" }} className={styles.bottomNavLabel}>{label}</span>
            </MuiButton>
        );
    };

    return (
        <>
            <header
                ref={headerRef}
                className={`layout-wrapper ${styles.header} ${scrolled ? styles.scrolled : ""}`}
            >
                <div className={`layout ${styles.container}`}>
                    <div className={styles.left}>
                        <Button
                            onClick={() => handleOpen("menu")}
                            right="-1rem"
                            icon={TextAlignJustify} size={iconStyle.size.base + 0}
                            sx={{
                                position: "relative",
                                right: "1rem",
                                top: "auto",
                                transform: "none",
                                display: "none",
                                "@media(max-width: 800px)": {
                                    display: "flex",
                                },
                                "@media(max-width: 600px)": {
                                    display: "none",
                                },
                            }}
                        />
                        <Logo />
                    </div>
                    <div className={styles.center}>
                        <NavBar />
                    </div>
                    <div className={styles.right}>
                        <Button
                            onClick={() => handleOpen("search")}
                            icon={Search}
                            size={iconStyle.size.base + 1.75}
                            sx={{
                                right: "8rem",
                                "@media(max-width: 600px)": {
                                    position: "relative",
                                    top: "auto",
                                    transform: "none",
                                    right: "-2.3rem"
                                }
                            }}
                        />
                        <Button
                            onClick={() => handleOpen("cart")}
                            right="3.5rem"
                            icon={ShoppingBag}
                            badge={true}
                            badge_value={2}
                            sx={{
                                "@media(max-width: 600px)": {
                                    display: "none",
                                }
                            }}
                        />
                        <Button
                            onClick={() => handleOpen("user")}
                            right="-1rem"
                            icon={UserRound} size={iconStyle.size.base + 2}
                            sx={{
                                "@media(max-width: 600px)": {
                                    display: "none",
                                }
                            }}
                        />
                        <Button
                            onClick={() => handleOpen("menu")}
                            right="-1rem"
                            icon={TextAlignJustify} size={iconStyle.size.base + 0}
                            sx={{
                                display: "none",
                                "@media(max-width: 600px)": {
                                    display: "flex",
                                    position: "relative",
                                    top: "auto",
                                    transform: "none",
                                    right: "-1.3rem",
                                }
                            }}
                        />
                    </div>

                    <Menu stateKey="search">
                        <SearchBar />
                    </Menu>

                    <Drawer stateKey="cart" anchor="right" >
                        <DrawerHeader stateKey="cart" label="Shopping Cart" />
                    </Drawer>

                    <Drawer stateKey="user" anchor="right" >
                        <DrawerHeader stateKey="user" label="Profile" />
                    </Drawer>

                    <Drawer stateKey="menu" anchor={menuAnchor} >
                        <DrawerHeader stateKey="menu" label="Menu" />
                        <NavBar />
                    </Drawer>
                </div>
            </header>
            <nav
                ref={bottomHeaderRef}
                className={`${styles.bottomNav} ${bScrolled ? styles.bScrolled : ""}`}
            >
                <BottomNavBtn
                    id="home"
                    isLink={true}
                    to="/"
                    label="Home"
                    icon={House}
                    currentPath={!(isOpen("cart") || isOpen("user")) && (isCurrentPath("/") || isCurrentPath("/home"))}
                />
                <BottomNavBtn
                    id="shop"
                    isLink={true}
                    to="/shop"
                    label="Shop"
                    icon={Store}
                    currentPath={isCurrentPath("/shop")}
                />
                <BottomNavBtn
                    onClick={() => handleOpen("cart")}
                    label="Cart"
                    icon={ShoppingCart}
                    strokeWidth={1.9}
                    badge={true}
                    badge_value={0}
                    currentPath={isOpen("cart")}
                />
                <BottomNavBtn
                    onClick={() => handleOpen("user")}
                    label="Profile"
                    icon={UserRound}
                    size={iconStyle.size.base + 1.5}
                    currentPath={isOpen("user")}
                />
            </nav>
        </>
    );
}