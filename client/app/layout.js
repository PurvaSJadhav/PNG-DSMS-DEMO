// frontend/app/layout.js
import { Inter } from "next/font/google";
import "./globals.css";                    // ✅ use a relative import from app/
import { AuthProvider } from "@/context/AuthContext";
import ClientLayout from "./ClientLayout";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "PNG: Driver Security App",
  description: "PNG: Driver Security App's Admin side",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <AuthProvider>
          <ClientLayout>
            {children}
          </ClientLayout>
        </AuthProvider>
      </body>
    </html>
  );
}
