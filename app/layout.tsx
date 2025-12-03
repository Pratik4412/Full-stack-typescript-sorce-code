import "./globals.css";
import { ThemeProvider } from "../context/ThemeContext";
export const metadata = { title: "AI UI Prototype" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <div className="min-h-screen bg-bgLight dark:bg-slate-900 text-slate-900 dark:text-white transition-colors">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
