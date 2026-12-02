import './globals.css';
import { site } from '../site.config';

export const metadata = {
  title: `${site.name} | ${site.title}${site.place ? `, ${site.place}` : ''}`,
  description: `${site.name}, ${site.title}. Confidential therapy in person and online. Book a session or send an enquiry.`,
  // Concept preview: keep out of search results until Suhas approves. Remove when going live.
  robots: { index: false, follow: false },
};

export const viewport = { themeColor: '#24383A' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,500;6..72,600&family=DM+Sans:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
