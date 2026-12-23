import './globals.css';
import { Inter, Outfit } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata = {
  title: 'BOMA SHIELD — ASAL Banditry, Rustling & Kidnap Defense Network',
  description: 'Protecting the ranch, the herd, the NGO, and the border—where the state cannot be everywhere. Community-embedded AI-powered defense network.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="bg-boma-deep text-white antialiased">{children}</body>
    </html>
  );
}
