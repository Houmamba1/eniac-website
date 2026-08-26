import type { Metadata } from "next";
import { Hanken_Grotesk, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JoinModal from "@/components/JoinModal";
import CartDrawer from "@/components/CartDrawer";
import Toast from "@/components/Toast";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  weight: ["400", "600", "700", "800"],
});

const vietnam = Be_Vietnam_Pro({
  subsets: ["latin"],
  variable: "--font-vietnam",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ENIAC - IT & Innovation Student Club",
  description:
    "Join a vibrant community of forward-thinking IT students. Learn cutting-edge tech, build real-world projects, and accelerate your career.",
  keywords: ["ENIAC", "IT Club", "Tech Students", "Hackathon", "Web Development", "AI Club"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${hanken.variable} ${vietnam.variable} scroll-smooth`}>
      <body className="bg-bg-base text-on-surface font-body-md overflow-x-hidden min-h-screen flex flex-col">
        <AppProvider>
          <Navbar />
          <div className="flex-grow pt-20">{children}</div>
          <Footer />
          <JoinModal />
          <CartDrawer />
          <Toast />
        </AppProvider>
      </body>
    </html>
  );
}
