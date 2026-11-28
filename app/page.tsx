//DASHBOARD PAGE DISINI

"use client";

// Slice 1 — Import Mengambil komponen dan fungsi yang dibutuhkan Dashboard agar bisa berjalan.
import Link from "next/link";
import PlaceThumb from "@/components/PlaceThumb";
import { NAV } from "@/components/Shell";
import { useTrip, placeById } from "@/lib/store";
import { rupiah } from "@/lib/data";
import { useAuth } from "@/lib/auth";

// Slice 2 — Komponen Halaman Home Membuat komponen utama halaman Dashboard dan mengambil data yang akan ditampilkan.
export default function Home() {
  const t = useTrip();
  const { user } = useAuth();
  const has = !!t.tripName;

  // Slice 3 — Menghitung Total Biaya Tempat di Itinerary Menghitung total biaya seluruh tempat wisata yang dimasukkan ke itinerary.
  const total = t.days.reduce(
    (s, ids) =>
      s +
      ids.reduce(
        (a, id) => a + (placeById(id)?.cost ?? 0),
        0
      ),
    0
  );

  return (
    <>
      {/* Slice 4 — Sapaan dan Judul Halaman Memberikan sapaan personal kepada pengguna dan menampilkan judul Dashboard. */}
      <p className="mute">
        Halo, {user?.name.split(" ")[0]} 💖
      </p>

      <h1>Kamu stress butuh liburan, ayok jalan jalan?</h1>

      {/* Slice 5 — Kartu Trip Aktif Menampilkan informasi trip dan memberikan tombol untuk melanjutkan perjalanan atau membuat trip baru. */}
      <section className="card ticket">
        <span className="chip">
          {has
            ? `📍 ${t.destination}`
            : "Belum ada trip aktif"}
        </span>

        <h2>
          {has
            ? t.tripName
            : "Rencanakan liburan pertamamu"}
        </h2>

        <p>
          {has
            ? "Lanjutkan menyusun itinerary dan ajak temanmu."
            : "Tentukan tujuan, tanggal, dan teman perjalanan. Semua rencanamu akan muncul di sini."}
        </p>

        <div className="perf" aria-hidden="true" />

        <div className="tfoot">
          <span>
            {t.days.length} hari • {rupiah(total)}
          </span>

          <Link
            className="btn"
            href={has ? "/itinerary" : "/trips"}
          >
            {has ? "Susun itinerary" : "Buat trip baru"}
          </Link>
        </div>
      </section>

      {/* Slice 6 — Pintasan Navigasi Menampilkan beberapa menu pintasan agar pengguna dapat berpindah ke halaman lain dengan cepat. */}
      <nav className="quick" aria-label="Pintasan">
        {NAV.slice(1, 5).map(([h, l, ic]) => (
          <Link
            key={h}
            href={h}
            className="card tile"
          >
            <span className="ico">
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
            </span>

            {l}
          </Link>
        ))}
      </nav>

      {/* Slice 7 — Statistik Trip Menampilkan ringkasan statistik perjalanan pengguna.*/}
      <div className="stats">
        <div className="stat">
          <b>{t.days.length}</b>
          Hari
        </div>

        <div className="stat">
          <b>{t.saved.length}</b>
          Tempat disimpan
        </div>

        <div className="stat">
          <b>{t.collabs.length}</b>
          Teman
        </div>
      </div>

      {/* Slice 8 — Daftar Tempat Tersimpan Menampilkan daftar tempat wisata yang telah disimpan pengguna. */}
      <h2>Tempat tersimpan</h2>

      {t.saved.length === 0 ? (
        <div className="dash">
          <p>Belum ada tempat tersimpan.</p>

          <p className="mute">
            Simpan tempat dari halaman{" "}
            <Link href="/places">Tempat</Link>.
          </p>
        </div>
      ) : (
        <div className="grid g3">
          {t.saved.map((id) => {
            const p = placeById(id)!;

            return (
              <Link
                key={id}
                href={`/places/${id}`}
                className="card place"
              >
                <PlaceThumb p={p} />

                <strong>{p.name}</strong>

                <p className="mute">
                  {p.area} • {rupiah(p.cost)}
                </p>
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}