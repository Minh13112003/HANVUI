import type { Metadata, Viewport } from 'next';
import { Be_Vietnam_Pro } from 'next/font/google';
import { AuthProvider } from '@/lib/auth';
import { UiProvider } from '@/lib/ui';
import MuaFx from '@/components/MuaFx';
import SwRegister from './sw-register';
import './globals.css';
import './theme.css';
import './theme-v2.css';
import './theme-bt.css';
import './theme-mua.css';

// Chữ Hán dùng phông có sẵn của máy (Noto Serif SC / PingFang / Microsoft YaHei) như bản demo:
// phông CJK rất nặng, tải về sẽ làm app chậm trên điện thoại.
const ui = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-be',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'HanVui — Học tiếng Trung mỗi ngày',
  description: 'Học tiếng Trung cho người Việt: từ vựng, hội thoại, viết chữ từng nét và sự kiện truyện.',
  manifest: '/manifest.webmanifest',
  appleWebApp: { capable: true, title: 'HanVui', statusBarStyle: 'default' },
  icons: { icon: '/icon.svg', apple: '/icon.svg' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#EEF8FF' },
    { media: '(prefers-color-scheme: dark)', color: '#0A1A2B' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={ui.variable} suppressHydrationWarning>
      <head>
        {/* Đặt giao diện sáng/tối, chủ đề mùa (hv.season) và kiểu nút (hv.btn) trước khi vẽ để không bị nháy màu. Mặc định là "Biển & Trời", nút kiểu A. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var d=document.documentElement,t=localStorage.getItem('hv.theme');if(t==='light'||t==='dark')d.setAttribute('data-theme',t);var m=localStorage.getItem('hv.season');if(m==='winter'||m==='autumn'||m==='tet')d.setAttribute('data-season',m);var b=localStorage.getItem('hv.btn');if(b==='B'||b==='C'||b==='D'||b==='E'||b==='F')d.setAttribute('data-btn',b)}catch(e){}",
          }}
        />
      </head>
      <body>
        <AuthProvider>
          <UiProvider>{children}</UiProvider>
        </AuthProvider>
        <MuaFx />
        <SwRegister />
      </body>
    </html>
  );
}
