import Navbar from "./components/Navbar";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body className="bg-background text-foreground font-sans">
        {/* ✅ ใช้ Navbar Component */}
        <Navbar />

        {/* 📄 เนื้อหาเพจ */}
        <main className="max-w-6xl mx-auto p-6">{children}</main>
      </body>
    </html>
  );
}
