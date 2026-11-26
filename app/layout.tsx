import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  title: 'Renith Roshan | Full-Stack Developer & Designer',
  description: 'Portfolio of Renith Roshan — a freelance full-stack web developer and designer who creates intuitive, high-performance web experiences.',
  keywords: ['Full-stack developer', 'Web designer', 'Freelance developer', 'Renith', 'Next.js', 'Portfolio', 'Web development'],
  authors: [{ name: 'Renith Roshan' }],
  creator: 'Renith Roshan',
  icons: {
    icon: '/icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head />
      <body className={`${inter.className} bg-[#03040A] text-[#E6E6F1] overflow-x-hidden`}>
        <main>{children}</main>
      </body>
    </html>
  );
}
