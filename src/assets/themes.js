import { createTheme } from "@mui/material";

const clearPalette = {
  palette: {
    mode: 'light',
    primary: {
      main: '#0284c7',
    },
    secondary: {
      main: '#bbdefb',
    },
    background: {
      default: '#AAC8DB',
      paper: '#1976d2',
    },
  },
};

const rainyPalette = {
  palette: {
    mode: 'light',
    primary: {
      main: '#876c00',
    },
    secondary: {
      main: '#87001b',
    },
    background: {
      default: '#001c87',
      paper: '#1c46a9',
    },
    text: {
      // primary: 'rgba(255,255,255,0.87)',
      // secondary: 'rgba(255,255,255,0.6)',
      // disabled: 'rgba(255,255,255,0.38)',
    },
  },
};

const cloudyPalette = {
  palette: {
    mode: 'light',
    primary: {
      main: '#4c4c4c',
    },
    secondary: {
      main: '#d8d6d6',
    },
    background: {
      default: '#a4a4a4',
      paper: '#5b5b5b',
    },
    divider: 'rgba(0,0,0,0.12)',
    text: {
      // primary: 'rgba(255,255,255,0.87)',
    },
  },
}

export const clearTheme = createTheme(clearPalette);
export const rainyTheme = createTheme(rainyPalette);
export const cloudyTheme = createTheme(cloudyPalette);
