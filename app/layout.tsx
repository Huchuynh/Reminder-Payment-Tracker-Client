import type { Metadata } from "next";
import "../styles/globals.css";
import { Poppins } from "next/font/google";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { Toaster } from "react-hot-toast";

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  title: "Tracker",
  description: "Tracker - The only tracking solution you'll ever need",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <GoogleOAuthProvider clientId={process.env.NEXT_GOOGLE_CLIENT_ID || ""}>
      <html lang="en" suppressHydrationWarning>
        <body
          className={`${poppins.variable} font-poppins antialiased`}
          suppressHydrationWarning
        >
          {children} <Toaster />
        </body>
      </html>
    </GoogleOAuthProvider>
  );
}
