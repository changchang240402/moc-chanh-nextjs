import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mộc Chanh | Thực Phẩm Dinh Dưỡng & Thức Uống Chức Năng",
  description: "Cửa hàng thực phẩm dinh dưỡng & thức uống chức năng từ thiên nhiên",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg-secondary text-text-primary">
        {children}
      </body>
    </html>
  );
}
