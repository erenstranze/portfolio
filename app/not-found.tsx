import Link from "next/link";
import { site } from "@/lib/site";
import { ArrowUpRight } from "@/components/icons";

export default function NotFound() {
  return (
    <main className="not-found">
      <div>
        <p className="not-found-code">404 / Sayfa bulunamadı</p>
        <h1>
          Bu sayfa
          <br />
          <em>inşa edilmedi.</em>
        </h1>
        <p>
          Aradığın şey burada değil. Ama portfolyoda hâlâ güzel şeyler var.
        </p>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            justifyContent: "center",
            marginTop: 28,
          }}
        >
          <Link className="button button--solid" href="/">
            Ana sayfaya dön
          </Link>
          <a className="button" href={site.github} target="_blank" rel="noopener noreferrer">
            GitHub <ArrowUpRight />
          </a>
        </div>
      </div>
    </main>
  );
}
