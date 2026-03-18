import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'GL Bajaj Institute of Management | Admission Portal',
  description: 'Premium Lead Management System and Admission Portal',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark">
      <body>{children}</body>
    </html>
  );
}
