"use client";

import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
  body {
    background: ${({ theme }) => theme.bg};
    color: ${({ theme }) => theme.text};
    transition: background 0.2s ease, color 0.2s ease;
  }

  ::-webkit-scrollbar { width: 8px; }
  ::-webkit-scrollbar-track { background: ${({ theme }) => theme.bgSecondary}; }
  ::-webkit-scrollbar-thumb { background: ${({ theme }) => theme.border}; border-radius: 4px; }
`;

export default GlobalStyles;
