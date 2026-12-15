"use client";
import Link from "next/link";
import { useStore } from "../lib/store";

export default function Header() {
  const { config, cart } = useStore();
  const count = cart.reduce((s, i) => s + i.qty, 0);
  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="brand">
          <span className="brand-logo">{config.shop.logoEmoji}</span>
          <span>{config.shop.name}</span>
        </Link>
        <nav className="nav">
          <Link href="/">ပစ္စည်းများ</Link>
          <Link href="/cart/" className="cart-link">
            🛒 ခြင်းတောင်း{count > 0 && <span className="badge">{count}</span>}
          </Link>
        </nav>
      </div>
    </header>
  );
}
