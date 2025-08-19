import localFont from "next/font/local";
import "./globals.css";
import { ResponseLogger } from "../components/reponse-logger";
import { cookies } from "next/headers";

// const geistSans = localFont({
//   src: "./fonts/GeistVF.woff",
//   variable: "--font-geist-sans",
//   weight: "100 900",
// });
// const geistMono = localFont({
//   src: "./fonts/GeistMonoVF.woff",
//   variable: "--font-geist-mono",
//   weight: "100 900",
// });

export const metadata = {
  title: "Should I Buy This Game?",
  description: "A gamer's tool to decide game purchases using reviews, playtime, player base, and price data from Steam, Metacritic, Reddit, and more. Provides a simple traffic light verdict.",
  other: {
    "fc:frame": JSON.stringify({
      version: "next",
      imageUrl: "https://usdozf7pplhxfvrl.public.blob.vercel-storage.com/thumbnail_ddea5ddf-0551-4741-a2e4-b97669ccc214-cPMwHSYdmfztUuTA9gzmkecGmMuBGO",
      button: {
        title: "Open with Ohara",
        action: {
          type: "launch_frame",
          name: "Game Buyer's Guide",
          url: "https://nuts-porch-860.preview.series.engineering",
          splashImageUrl: "https://usdozf7pplhxfvrl.public.blob.vercel-storage.com/farcaster/splash_images/splash_image1.svg",
          splashBackgroundColor: "#ffffff"
        }
      }
    })
  }
};

export default async function RootLayout({ children }) {
  const cookieStore = await cookies();        // ✅ await cookies first
  const requestId = cookieStore.get("x-request-id")?.value;

  return (
    <html lang="en">
      <head>
        {requestId && <meta name="x-request-id" content={requestId} />}
      </head>
      <body
        // className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <ResponseLogger />
      </body>
    </html>
  );
}