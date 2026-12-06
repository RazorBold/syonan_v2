import localFont from 'next/font/local';
import './globals.css';

const sans = localFont({ src: './fonts/Geist.ttf', weight: '100 900', variable: '--f-sans' });
const mono = localFont({ src: './fonts/GeistMono.ttf', weight: '100 900', variable: '--f-mono' });
const serif = localFont({ src: [{ path: './fonts/InstrumentSerif-Regular.ttf', style: 'normal' }, { path: './fonts/InstrumentSerif-Italic.ttf', style: 'italic' }], weight: '400', variable: '--f-serif' });

export const metadata = {
  title: 'Synona — Studio Desain & Sistem Digital',
  description: 'Synona membantu bisnis mewujudkan desain, website, dashboard, dan otomasi yang profesional dan sesuai kebutuhan.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${sans.variable} ${mono.variable} ${serif.variable}`}>
      <body className="is-loading">{children}</body>
    </html>
  );
}
