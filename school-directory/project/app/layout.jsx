import './globals.css';

export const metadata = { title: 'School Directory' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav className="nav">
          <a href="/">Home</a>
          <a href="/addSchool">Add School</a>
          <a href="/showSchools">Show Schools</a>
        </nav>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
