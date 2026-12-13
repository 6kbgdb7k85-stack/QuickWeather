import React, { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import MenuIcon from "@mui/icons-material/Menu";
import { getTheme } from "../../services/utils";
import {
  AppBar,
  Box,
  Button,
  Card,
  Container,
  FormControl,
  FormControlLabel,
  FormGroup,
  FormLabel,
  IconButton,
  Menu,
  MenuItem,
  Paper,
  Stack,
  Switch,
  Toolbar,
  Typography,
} from "@mui/material";

export default function AppLayout() {
  const [weatherCondition, setWeatherCondition] = useState(0);
  const [pageName, setPageName] = useState("");
  const [is24HrTime, setIs24HrTime] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState(null);

  const { pathname } = useLocation();
  const navigate = useNavigate();

  const theme = getTheme(weatherCondition);

  function openMenu(e) {
    setMenuAnchor(e.currentTarget);
  }

  function closeMenu(e) {
    setMenuAnchor(null);
  }

  return (
    <ThemeProvider theme={theme}>
      <Container
        maxWidth="100%"
        sx={{
          bgcolor: theme.palette.background.default,
          height: "100dvh",
          padding: "0 !important",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <AppBar position="static">
          <Toolbar>
            <IconButton color="inherit" onClick={openMenu}>
              <MenuIcon />
            </IconButton>
            <Menu
              anchorEl={menuAnchor}
              open={Boolean(menuAnchor)}
              onClose={closeMenu}
            >
              <MenuItem
                onClick={() => {
                  closeMenu();
                  setWeatherCondition(95);
                }}
              >
                Preview Rain Theme
              </MenuItem>
              <MenuItem
                onClick={() => {
                  closeMenu();
                  setWeatherCondition(0);
                }}
              >
                Preview Clear Theme
              </MenuItem>
              <MenuItem
                onClick={() => {
                  closeMenu();
                  setWeatherCondition(3);
                }}
              >
                Preview Cloudy Theme
              </MenuItem>
            </Menu>
            <Typography variant="h3" align="center" sx={{ flexGrow: 1 }}>
              QuickWeather
            </Typography>
            <FormControl component={"fieldset"}>
              <FormGroup>
                <FormControlLabel
                  value="on"
                  control={
                    <Switch
                      color="secondary"
                      checked={is24HrTime}
                      onChange={(e) => setIs24HrTime(e.target.checked)}
                    />
                  }
                  label="24Hr"
                  labelPlacement="End"
                />
              </FormGroup>
            </FormControl>
            {pathname !== "/dashboard" ? (
              <Button
                sx={{ color: "inherit", marginLeft: "1rem" }}
                onClick={() => navigate(-1)}
                variant="text"
              >
                Return
              </Button>
            ) : (
              <></>
            )}
          </Toolbar>
        </AppBar>
        <Box sx={{ padding: ".5rem", overflow: "scroll", flexGrow: 1 }}>
          <Box
            sx={(theme) => ({
              mb: ".5rem",
              color: theme.palette.getContrastText(
                theme.palette.background.default,
              ),
            })}
          >
            <Typography variant="h5" align="center">
              <strong>{pageName}</strong>
            </Typography>
          </Box>
          <Outlet
            context={{
              setWeatherTheme: setWeatherCondition,
              setPageName,
              is24HrTime,
            }}
          />
        </Box>
        <Box
          sx={(theme) => ({
            width: "100%",
            backgroundColor: theme.palette.primary.main,
            borderTop:"1px solid black"
          })}
        >
          <Typography
            align="center"
            variant="h6"
            sx={(theme) => ({
              color: theme.palette.getContrastText(theme.palette.primary.main),
            })}
          >
            &copy; 2026 Nathan Baggs
          </Typography>
        </Box>
      </Container>
    </ThemeProvider>
  );
}
