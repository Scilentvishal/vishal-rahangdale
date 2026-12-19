import type { Metadata } from "next";
import "@fontsource-variable/space-grotesk";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vishal Rahangdale | Full-Stack Software Engineer",
  description: "Experience and projects in full-stack software engineering, B2B SaaS, and production AI systems.",
  icons: { icon: "/profile-icon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            const theme = localStorage.getItem("profile-theme");
            if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
          } catch {}
        ` }} />
        {children}
      </body>
    </html>
  );
}
