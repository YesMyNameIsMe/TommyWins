'use client';
import { createContext, useContext } from 'react';

// Two reveal stages after the loader's final frame:
//   revealed     -> loader fades out, the logo pieces (face, sparkle, pill) appear
//   pageRevealed -> the rest of the home page (background, subtitle, links, content)
// Both default to true so pages rendered without the gate just animate normally.
export const PreloadContext = createContext({ revealed: true, pageRevealed: true });
export const usePreload = () => useContext(PreloadContext);