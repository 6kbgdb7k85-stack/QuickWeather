import { Card, CardContent, CardHeader, Grid, Typography } from "@mui/material";
import React from "react";
import { useOutletContext } from "react-router-dom";
import { WiSunrise, WiSunset } from "weather-icons-react";
import { formatTime } from "../../services/utils";
import CardWrapper from "../UtilityComponents/CardWrapper";

const ICON_SIZE = 100;

export default function SunriseSunsetCard({ sunrise, sunset, is24HrTime }) {
  const sunriseDatetime = new Date(sunrise);
  const sunsetDatetime = new Date(sunset);

  return (
    <CardWrapper sx={{ height: "100%" }}>
      <CardHeader
        title={
          <Typography align="center" sx={{ fontWeight: "bold" }} variant="h4">
            Sunrise and Sunset
          </Typography>
        }
      />
      <CardContent>
        <Grid container spacing={1} sx={{textAlign:"center"}}>
          <Grid size={6} >
            <WiSunrise size={ICON_SIZE} />
            <Typography
              variant="h5"
              sx={{ fontWeight: "bold", marginBottom: "1rem" }}
              component={"p"}
            >
              {formatTime(sunriseDatetime, is24HrTime)}
            </Typography>
          </Grid>
          <Grid size={6}>
            <WiSunset size={ICON_SIZE} />
            <Typography
              variant="h5"
              sx={{ fontWeight: "bold", marginBottom: "1rem" }}
              component={"p"}
            >
              {formatTime(sunsetDatetime, is24HrTime)}
            </Typography>
          </Grid>
        </Grid>
      </CardContent>
    </CardWrapper>
  );
}
