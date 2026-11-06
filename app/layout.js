import { Bricolage_Grotesque, Instrument_Sans } from 'next/font/google';
import './globals.css';

const head = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-head', display: 'swap' });
const body = Instrument_Sans({ subsets: ['latin'], variable: '--font-body', display: 'swap' });

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#0a2a3a' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable}`}>
      <body>
        {children}
        <noscript><style>{'.rv,.seq{opacity:1!important;transform:none!important}'}</style></noscript>
      </body>
    </html>
  );
}
