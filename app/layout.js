// src/app/layout.js
import '../styles/globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>
        {/* No Sidebar here! Just the "children" */}
        {children}
      </body>
    </html>
  );
}