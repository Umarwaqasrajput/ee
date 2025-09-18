import "./globals.css";

export const metadata = {
  title: "Golden Project",
  description: "A Royal Golden Themed Next.js Project",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>
          <h1>👑 Golden Project 👑</h1>
          <nav>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/services">Services</a>
            <a href="/contact">Contact</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer>© 2025 Golden Project | Shine Like Gold ✨</footer>
      </body>
    </html>
  );
}
