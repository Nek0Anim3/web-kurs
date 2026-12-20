import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://wishlist.nekoanime.dev"),
  title: {
    default: "Wishlist | nekoanime.dev",
    template: "%s | Wishlist",
  },
  description: "My wishlist",
  openGraph: {
    type: "website",
    siteName: "Wishlist",
    title: "Wishlist | nekoanime.dev",
    description: "My wishlist",
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wishlist | nekoanime.dev",
    description: "My wishlist",
  },
};


export const viewport: Viewport = {
  themeColor: "#7ec7ff",
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AppRouterCacheProvider>
          {children}
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
