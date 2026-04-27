import type { Metadata } from "next";
import StyledComponentsRegistry from "./registry";
import { AppThemeProvider } from "./context/ThemeContext";
import GlobalStyles from "./components/GlobalStyles";
import "./globals.css";

export const metadata: Metadata = {
  title: "Your Name — Portfolio",
  description: "Personal portfolio of Your Name",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <StyledComponentsRegistry>
          <AppThemeProvider>
            <GlobalStyles />
            {children}
          </AppThemeProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
