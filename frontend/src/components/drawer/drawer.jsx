import { Drawer as MuiDrawer } from "@mui/material";

import { useUIState } from "../../hooks/uiStateProvider/uiStateProvider";
import { drawerStyle } from "../../assets/theme/theme";

export default function Drawer({
    children,
    anchor = "left",
    stateKey = "drawer",
    ...props
}) {
    const { close, isOpen } = useUIState();

    const isHorizontal = anchor === "left" || anchor === "right";

    const styles = isHorizontal
        ? drawerStyle.horizontal
        : drawerStyle.vertical;

    return (
        <MuiDrawer
            {...props}
            open={isOpen(stateKey)}
            onClose={() => close(stateKey)}
            anchor={anchor}
            slotProps={{
                ...props.slotProps,
                backdrop: {
                    ...props.slotProps?.backdrop,
                    sx: {
                        ...styles.backdrop,
                        ...props.slotProps?.backdrop?.sx,
                    },
                },
            }}
            sx={{
                ...styles.paper,
                ...props.sx,
            }}
        >
            {children}
        </MuiDrawer>
    );
}