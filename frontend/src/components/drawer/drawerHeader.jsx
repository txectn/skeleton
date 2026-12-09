import { Button } from "@mui/material";

import { X } from "lucide-react";

import { useUIState } from "../../hooks/uiStateProvider/uiStateProvider";

import { btnStyle, iconStyle } from "../../assets/theme/theme";

import { useResponsiveAction } from "../../hooks/responsiveAction/responsiveAction";

import styles from "./drawerHeader.module.css";

export default function DrawerHeader({
    stateKey = "drawer",
    label = "Menu",
    headerClass,
    leftClass,
    rightClass,
    buttonSx,
}) {
    const { close } = useUIState();
    const runResponsive = useResponsiveAction();

    const handleClose = () => {
        runResponsive(() => close(stateKey));
    };

    return (
        <div className={styles.header + " " + headerClass}>
            <div className={styles.left + " " + leftClass}>
                {label}
            </div>
            <div className={styles.right + " " + rightClass}>
                <Button
                    onClick={handleClose}
                    sx={{
                        ...btnStyle.default,
                        borderRadius: "12px",
                        minHeight: "40px",
                        minWidth: "40px",
                        minWidth: {
                            xs: "45px",
                            sm: "40px",
                        },
                        minHeight: {
                            xs: "45px",
                            sm: "40px",
                        },
                        ...buttonSx
                    }}
                >
                    <X size={iconStyle.size.base} />
                </Button>
            </div>
        </div>
    );
}