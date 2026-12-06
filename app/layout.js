import './globals.css';

export const metadata = {
  title: 'Git App',
  description: 'A Next.js app created from the GitHub repository.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
