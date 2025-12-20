import { Geist, Geist_Mono } from "next/font/google";

import "@/styles/globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartProvider from "@/context/CartProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Yantun Khaijan",
    template: "%s | Yantun Khaijan",
  },
  description: "Best Foods in Tap of a Button",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <CartProvider>
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col justify-between gap-6`}
        >
          <Header />

          {children}

          <Footer />
        </body>
      </CartProvider>
    </html>
  );
}
