import { ReactNode } from 'react';

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html>
      <head>
        <title>PlayVerse India - Premium Multilingual Gaming Platform</title>
        <meta name="description" content="Explore engaging games in your favorite language" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>{children}</body>
    </html>
  );
}
