import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RevealObserver } from "@/components/RevealObserver";
import { ScrollProgress } from "@/components/ScrollProgress";

export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div id="top">
      <a className="skip-link" href="#main">
        İçeriğe geç
      </a>
      <ScrollProgress />
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <RevealObserver />
    </div>
  );
}
