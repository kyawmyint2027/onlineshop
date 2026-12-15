"use client";
import Link from "next/link";
import { useStore } from "../lib/store";

export default function Footer() {
  const { config } = useStore();
  const s = config.shop;
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong>{s.logoEmoji} {s.name}</strong>
          <p>{s.tagline}</p>
        </div>
        <div>
          {s.phone && <p>📞 <a href={`tel:${s.phone}`}>{s.phone}</a></p>}
          {s.address && <p>📍 {s.address}</p>}
          {s.facebook && <p>📘 <a href={s.facebook} target="_blank" rel="noreferrer">Facebook</a></p>}
        </div>
        <div className="footer-small">
          © {new Date().getFullYear()} {s.name} · <Link href="/admin/">Admin</Link>
        </div>
      </div>
    </footer>
  );
}
