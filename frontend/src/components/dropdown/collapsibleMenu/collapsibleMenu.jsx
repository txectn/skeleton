import { Link } from "react-router-dom";

import { useState, useRef, useEffect } from "react";

import { Button } from "@mui/material";

import { btnStyle, iconStyle } from "../../../assets/theme/theme";

import styles from "./collapsibleMenu.module.css";

export default function CollapsibleMenu({
    data,
    parentClass,
    menuClass,
    menuBtnSx,
    menuItemSx,
    btnIcon,
    btnSpan
}) {
    const [open, setOpen] = useState(false);
    const parentRef = useRef(null);

    const toggleMenu = () => {
        setOpen(!open);
    }

    useEffect(() => {

        const handleClickOutside = (event) => {
            if (
                parentRef.current &&
                !parentRef.current.contains(event.target)
            ) {
                setOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };

    }, []);

    return (
        <div className={`${parentClass} ${styles.parent}`} ref={parentRef}>
            <Button
                component={data.menuBtn.link ? Link : "button"}
                to={data.menuBtn.link || undefined}
                onClick={toggleMenu}
                sx={{
                    ...btnStyle.default,
                    width: "100%",
                    height: "4.5rem",
                    paddingLeft: "2.5rem",
                    justifyContent: "flex-start",
                    gap: "1.5rem",
                    ...menuBtnSx
                }}
            >
                {data.menuBtn.icon ? <data.menuBtn.icon size={btnIcon?.size ?? iconStyle.size.base} color={btnIcon?.color ?? iconStyle.color.main} /> : ""}
                {data.menuBtn.name ?
                    <span style={{
                        display: "flex",
                        alignItems: "center",
                        ...btnSpan
                    }}
                    >
                        {data.menuBtn.name}
                    </span>
                    : "Menu Btn"
                }
            </Button>
            <div
                style={{
                    marginLeft: data.menuBtn.icon ? "3.45rem" : "4rem",
                }}
                className={`${open ? styles.menuOpen : ""} ${menuClass} ${styles.menu}`}>
                {data?.menuItem?.map((item, index) => (
                    <Button
                        component={Link}
                        to={item.link}
                        onClick={toggleMenu}
                        sx={{
                            ...btnStyle.default,
                            borderRadius: "0",
                            height: "4.3rem",
                            paddingLeft: data.menuBtn.icon ? "2.5rem" : "2rem",
                            justifyContent: "flex-start",
                            gap: "1rem",
                            ...menuItemSx
                        }}
                        key={index}
                    >
                        {item.icon ? <item.icon size={btnIcon?.size ?? iconStyle.size.base} color={btnIcon?.color ?? iconStyle.color.main} /> : ""}
                        <span style={{ display: "flex", alignItems: "center", ...btnSpan }}>{item.name}</span>
                    </Button>
                ))}
            </div>
        </div>
    )
}