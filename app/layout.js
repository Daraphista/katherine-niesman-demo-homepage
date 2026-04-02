import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
});

export const metadata = {
  title: 'The Kai Wong Team | Luxury Real Estate',
  description: 'Bespoke luxury real estate services in New York City and globally.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-white text-brand-navy" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
