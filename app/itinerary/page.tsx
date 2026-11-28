
"use client";

// SLICE 1 — IMPORT
// Mengambil fungsi dan komponen yang dibutuhkan halaman Itinerary.
import { useState } from "react";
import Link from "next/link";
import { Async, Empty } from "@/components/Shell";
import PlaceThumb from "@/components/PlaceThumb";
import { useTrip, placeById } from "@/lib/store";
import { PLACES, rupiah } from "@/lib/data";

// SLICE 2 — KOMPONEN UTAMA DAN STATE
export default function Itinerary() {
  // Mengambil data trip dan fungsi untuk mengelola perjalanan.
  const t = useTrip();

  // Menyimpan indeks hari yang sedang dipilih.
  // Nilai 0 berarti Hari 1 karena indeks array dimulai dari 0.
  const [d, setD] = useState(0);

  // Menyimpan ID tempat yang dipilih dari dropdown.
  const [pick, setPick] = useState("");

  // SLICE 3 — MENGAMBIL DATA TEMPAT
  // Mengambil ID tempat dari hari aktif.
  // Jika datanya tidak tersedia, gunakan array kosong.
  const ids = t.days[d] ?? [];

  // Mengubah setiap ID menjadi informasi lengkap tempat wisata.
  const stops = ids.map((id) => placeById(id)!);

  // Menampilkan pilihan tempat yang belum ditambahkan
  // ke hari aktif agar tidak dipilih dua kali pada hari yang sama.
  const opts = PLACES.filter(
    (p) => !ids.includes(p.id)
  );

  // SLICE 4 — KONDISI JIKA BELUM ADA TRIP
  // Jika belum ada hari perjalanan, tampilkan pesan
  // dan arahkan pengguna ke halaman untuk membuat trip.
  if (!t.days.length) {
    return (
      <>
        <h1>Itinerary</h1>

        <Empty
          text="Belum ada trip. Buat trip dulu untuk menyusun itinerary."
          href="/trips"
          cta="Buat trip baru"
        />
      </>
    );
  }

  return (
    <>
      {/* SLICE 5 — JUDUL DAN TAB HARI */}
      {/* Menampilkan judul serta petunjuk penggunaan itinerary. */}
      <h1>Itinerary</h1>

      <p className="mute">
        Atur urutan tempat tiap hari. Urutan menentukan rute.
      </p>

      <Async>
        {/* Menampilkan tab untuk memilih hari perjalanan. */}
        <div
          className="tabs"
          role="tablist"
          aria-label="Hari"
        >
          {t.days.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === d}
              // Mengubah hari aktif ketika tab ditekan.
              onClick={() => setD(i)}
            >
              Hari {i + 1}
            </button>
          ))}

          {/* Memanggil fungsi untuk menambahkan hari baru. */}
          <button onClick={t.addDay}>
            + Hari
          </button>
        </div>

        <div className="grid">
          {/* SLICE 6 — DAFTAR DAN PENGATURAN TEMPAT */}
          <section aria-label={`Tempat hari ${d + 1}`}>
            {/* Jika belum ada tempat, tampilkan pesan kosong. */}
            {stops.length === 0 ? (
              <Empty
                text="Hari ini belum punya tempat."
                href="/places"
                cta="Cari tempat"
              />
            ) : (
              // Jika ada tempat, tampilkan setiap tempat dalam kartu.
              stops.map((p, i) => (
                <div
                  className="card stop"
                  key={p.id}
                  style={{ marginBottom: 8 }}
                >
                  {/* Menampilkan nomor urutan kunjungan. */}
                  <span className="n">
                    {i + 1}
                  </span>

                  {/* Menampilkan gambar tempat wisata. */}
                  <PlaceThumb
                    p={p}
                    size="sm"
                  />

                  {/* Menampilkan nama, jam buka, dan biaya tempat. */}
                  <div className="t">
                    <Link href={`/places/${p.id}`}>
                      {p.name}
                    </Link>

                    <p className="mute">
                      {p.hours} • {rupiah(p.cost)}
                    </p>
                  </div>

                  {/* Tombol untuk mengatur urutan dan menghapus tempat. */}
                  <div className="row">
                    {/* Memindahkan tempat satu posisi ke atas. */}
                    {/* Dinonaktifkan jika tempat sudah berada di urutan pertama. */}
                    <button
                      className="btn sec sm"
                      aria-label={`Naikkan ${p.name}`}
                      disabled={i === 0}
                      onClick={() => t.move(d, i, -1)}
                    >
                      ↑
                    </button>

                    {/* Memindahkan tempat satu posisi ke bawah. */}
                    {/* Dinonaktifkan jika tempat berada di urutan terakhir. */}
                    <button
                      className="btn sec sm"
                      aria-label={`Turunkan ${p.name}`}
                      disabled={i === stops.length - 1}
                      onClick={() => t.move(d, i, 1)}
                    >
                      ↓
                    </button>

                    {/* Menghapus tempat dari hari yang sedang dipilih. */}
                    <button
                      className="btn ghost sm"
                      aria-label={`Hapus ${p.name}`}
                      onClick={() => t.removeFromDay(d, i)}
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))
            )}

            {/* SLICE 7 — FORM TAMBAH TEMPAT */}
            <div className="card">
              <label
                htmlFor="add"
                style={{ marginTop: 0 }}
              >
                {/* Menunjukkan hari tujuan penambahan tempat. */}
                Tambah tempat ke Hari {d + 1}
              </label>

              <div className="row">
                {/* Dropdown untuk memilih tempat wisata. */}
                <select
                  id="add"
                  value={pick}
                  // Menyimpan ID tempat yang dipilih pengguna.
                  onChange={(e) => setPick(e.target.value)}
                  style={{ flex: 1 }}
                >
                  <option value="">
                    Pilih tempat
                  </option>

                  {/* Membuat pilihan dari daftar tempat yang tersedia. */}
                  {opts.map((p) => (
                    <option
                      key={p.id}
                      value={p.id}
                    >
                      {p.name}
                    </option>
                  ))}
                </select>

                {/* Menambahkan tempat ke hari aktif. */}
                <button
                  className="btn"
                  // Tombol tidak aktif jika belum memilih tempat.
                  disabled={!pick}
                  onClick={() => {
                    // Menambahkan tempat berdasarkan hari dan ID pilihan.
                    t.addToDay(d, pick);

                    // Mengosongkan dropdown setelah tombol ditekan.
                    setPick("");
                  }}
                >
                  Tambah
                </button>
              </div>
            </div>
          </section>

          {/* SLICE 8 — GAMBARAN PETA RUTE */}
          <section
            className="card"
            aria-label="Peta rute"
          >
            <h2 style={{ marginTop: 0 }}>
              Rute Hari {d + 1}
            </h2>

            {/* Rute hanya digambar jika ada minimal dua tempat. */}
            {stops.length < 2 ? (
              <p className="mute">
                Tambah minimal 2 tempat untuk melihat rute.
              </p>
            ) : (
              <svg
                className="map"
                viewBox="0 0 340 200"
                role="img"
                // Memberikan deskripsi urutan tempat untuk pembaca layar.
                aria-label={
                  "Rute: " +
                  stops
                    .map((p) => p.name)
                    .join(", lalu ")
                }
              >
                {/* Menghubungkan koordinat tempat sesuai urutan itinerary. */}
                <polyline
                  points={stops
                    .map((p) => `${p.x},${p.y}`)
                    .join(" ")}
                  fill="none"
                  stroke="#0072b0"
                  strokeWidth="3"
                  strokeDasharray="6 4"
                />

                {/* Membuat titik lokasi dan nomor urutan setiap tempat. */}
                {stops.map((p, i) => (
                  <g key={p.id}>
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r="12"
                      fill="#0072b0"
                    />

                    <text
                      x={p.x}
                      y={p.y + 4}
                      textAnchor="middle"
                      fill="#fff"
                      fontSize="12"
                      fontWeight="700"
                    >
                      {i + 1}
                    </text>
                  </g>
                ))}
              </svg>
            )}

            {/* SLICE 9 — NAVIGASI KE HALAMAN ANGGARAN */}
            {/* Mengarahkan pengguna ke halaman Budget. */}
            {/* Tombol ini berpindah halaman, bukan mengunci rute. */}
            <p style={{ marginTop: 12 }}>
              <Link
                className="btn"
                href="/budget"
              >
                Konfirmasi rute dan cek anggaran
              </Link>
            </p>
          </section>
        </div>
      </Async>
    </>
  );
}
