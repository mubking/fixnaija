import "./globals.css";
import { Providers } from "@/components/Providers";

export const metadata = {
  title: "FixNaija",
  description: "Connecting trusted service providers",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
