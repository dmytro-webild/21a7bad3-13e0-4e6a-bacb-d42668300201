import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { DM_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Koi Sushi Smart Menu | Hagen, Luxembourg',
  description: 'Explore the delicious smart digital menu of Koi Sushi in Hagen, Luxembourg. Featuring fresh sushi, maki, sashimi, hot dishes, and drinks with easy filtering and search.',
  keywords: ["Koi Sushi, Sushi Luxembourg, Japanese restaurant, smart menu, online menu, sushi, maki, sashimi, hot dishes, drinks, Hagen"],
  openGraph: {
    "title": "Koi Sushi Smart Menu | Authentic Japanese Cuisine",
    "description": "Discover our exquisite menu and experience the best Japanese flavors in Hagen, Luxembourg.",
    "url": "https://koisushi.lu",
    "siteName": "Koi Sushi",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/top-view-composition-delicious-poke-bowl_23-2148873849.jpg",
        "alt": "Gourmet sushi platter"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Koi Sushi Smart Menu | Authentic Japanese Cuisine",
    "description": "Discover our exquisite menu and experience the best Japanese flavors in Hagen, Luxembourg.",
    "images": [
      "http://img.b2bpic.net/free-photo/top-view-composition-delicious-poke-bowl_23-2148873849.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${dmSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
