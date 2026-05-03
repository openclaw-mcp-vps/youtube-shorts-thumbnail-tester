import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ThumbnailAB – A/B Test YouTube Shorts Thumbnails",
  description: "Automatically test multiple thumbnail variations for YouTube Shorts and optimize for CTR. Connect your YouTube channel and let data decide the winner."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1f6ece8d-c54d-4d92-926e-d4a33168b833"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
