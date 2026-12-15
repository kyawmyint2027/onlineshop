import "./globals.css";
import { StoreProvider } from "../lib/store";
import Header from "./Header";
import Footer from "./Footer";
import config from "../shop.config.json";

export const metadata = {
  title: config.shop.name,
  description: config.shop.tagline,
};

export default function RootLayout({ children }) {
  return (
    <html lang="my">
      <body>
        <StoreProvider>
          <Header />
          <main className="container">{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
