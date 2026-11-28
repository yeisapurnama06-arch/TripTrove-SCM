//SIDEBAR DISINI

"use client";

// Slice 1 — Import
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  type ReactNode,
  useEffect,
  useState,
} from "react";

import { AuthProvider, useAuth } from "@/lib/auth";
import { TripProvider, useTrip } from "@/lib/store";

// Slice 2 — Daftar Navigasi
export const NAV = [
  [
    "/",
    "Beranda",
    "M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z",
  ],
  [
    "/trips",
    "Trip",
    "M3 8h18v12H3zM8 8V5h8v3",
  ],
  [
    "/itinerary",
    "Rencana",
    "M6 18a2 2 0 100-4 2 2 0 000 4zM18 10a2 2 0 100-4 2 2 0 000 4zM8 16l8-6",
  ],
  [
    "/places",
    "Tempat",
    "M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11zM12 12a2 2 0 100-4 2 2 0 000 4z",
  ],
  [
    "/budget",
    "Anggaran",
    "M3 7h18v12H3zM3 7l3-3h12l3 3M16 13h2",
  ],
  [
    "/collaborators",
    "Teman",
    "M16 20v-1a4 4 0 00-4-4H8a4 4 0 00-4 4v1M10 11a3 3 0 100-6 3 3 0 000 6zM20 20v-1a3 3 0 00-2-3",
  ],
] as const;

// Slice 3 — Frame atau Kerangka Utama
function Frame({ children }: { children: ReactNode }) {
  const path = usePathname();
  const { toast } = useTrip();
  const { user, logout } = useAuth();

  return (
    <div className="shell">
      {/* Slice 4 — Tombol Lewati ke Konten */}
      <a className="skip" href="#main">
        Lewati ke konten
      </a>

      {/* Slice 5 — Sidebar Navigasi */}
      <nav
        className="nav"
        aria-label="Navigasi utama"
      >
        <strong className="brand">TripTrove</strong>

        {NAV.map(([h, l, ic]) => {
          const on =
            h === "/"
              ? path === "/"
              : path.startsWith(h);

          return (
            <Link
              key={h}
              href={h}
              aria-current={on ? "page" : undefined}
              className={on ? "on" : ""}
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={ic} />
              </svg>

              <span>{l}</span>
            </Link>
          );
        })}

        {/* Slice 6 — Informasi Pengguna dan Logout */}
        <div className="navfoot">
          <strong>{user?.name}</strong>

          <button
            className="btn sec sm"
            onClick={logout}
          >
            Keluar
          </button>
        </div>
      </nav>

      {/* Slice 7 — Area Konten Utama */}
      <main id="main" className="main">
        <div className="topbar">
          <span>
            Hai, {user?.name.split(" ")[0]}
          </span>

          <button
            className="btn sec sm"
            onClick={logout}
          >
            Keluar
          </button>
        </div>

        {children}
      </main>

      {/* Slice 8 — Notifikasi Toast */}
      <div
        role="status"
        aria-live="polite"
        className={"toast" + (toast ? " show" : "")}
      >
        {toast}
      </div>
    </div>
  );
}

// Slice 9 — Gate atau Pengatur Akses Halaman
function Gate({ children }: { children: ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const { user, ready } = useAuth();

  const isLogin = path === "/login";

  useEffect(() => {
    if (!ready) return;

    if (!user && !isLogin) {
      router.replace("/login");
    }

    if (user && isLogin) {
      router.replace("/");
    }
  }, [ready, user, isLogin, router]);

  if (!ready) return null;

  if (!user) {
    return isLogin ? <>{children}</> : null;
  }

  if (isLogin) return null;

  return (
    <TripProvider
      key={user.email}
      uid={user.email}
    >
      <Frame>{children}</Frame>
    </TripProvider>
  );
}

// Slice 10 — Shell Utama dengan AuthProvider
export default function Shell({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <AuthProvider>
      <Gate>{children}</Gate>
    </AuthProvider>
  );
}

// Slice 11 — Simulasi Loading dan Error
/** Simulasi loading + error jaringan untuk data dummy */
export function Async({
  children,
}: {
  children: ReactNode;
}) {
  const [s, setS] = useState<
    "loading" | "error" | "ok"
  >("loading");

  const [n, setN] = useState(0);

  useEffect(() => {
    setS("loading");

    const t = setTimeout(() => {
      setS("ok");
    }, 350);

    return () => clearTimeout(t);
  }, [n]);

  if (s === "loading") {
    return (
      <div aria-busy="true" aria-label="Memuat">
        <div className="skel" />
        <div className="skel" />
      </div>
    );
  }

  if (s === "error") {
    return (
      <div role="alert" className="card">
        <p>Koneksi terputus. Data belum dimuat.</p>

        <button
          className="btn"
          onClick={() => setN(n + 1)}
        >
          Coba lagi
        </button>
      </div>
    );
  }

  return <>{children}</>;
}

// Slice 12 — Komponen Tampilan Kosong
export const Empty = ({
  text,
  href,
  cta,
}: {
  text: string;
  href: string;
  cta: string;
}) => (
  <div className="card empty">
    <p>{text}</p>

    <Link className="btn" href={href}>
      {cta}
    </Link>
  </div>
);
