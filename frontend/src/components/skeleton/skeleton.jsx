import { Box } from "@mui/material";

export default function Skeleton({ width, height, borderRadius = "0.5rem", children, sx, ...props }) {
    return (
        <Box
            sx={{
                width: width,
                height: height,
                borderRadius: borderRadius,
                background: "var(--bg-skeleton-main)",
                position: "relative",
                overflow: "hidden",

                "&::after": {
                    content: '""',
                    position: "absolute",
                    inset: 0,
                    background: `linear-gradient(
                    90deg,
                    transparent,
                    var(--bg-skeleton-main-70),
                    transparent
                )`,
                    transform: "translateX(-100%)",
                    animation: "skeleton-wave 1.5s ease-in-out infinite",
                },

                "@keyframes skeleton-wave": {
                    "100%": {
                        transform: "translateX(100%)",
                    },
                },
                ...sx
            }}
            {...props}
        >
            {children}
        </Box >
    )
}