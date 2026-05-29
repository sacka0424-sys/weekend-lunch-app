import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '週末昼飯決定アプリ',
  description: '7人家族の週末昼ごはんを30秒で決めるアプリ',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
