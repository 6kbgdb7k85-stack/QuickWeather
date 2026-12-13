import { useTheme } from "@emotion/react";
import { Card } from "@mui/material";

export default function CardWrapper({children, sx, variant = "elevation"}){
    const {palette}=useTheme()

    return (
        <Card sx={{color:palette.getContrastText(palette.background.paper),...sx}} variant={variant}>
            {children}
        </Card>
    )
}