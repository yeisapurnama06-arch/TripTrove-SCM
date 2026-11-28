
"use client";

import { useState, type FormEvent } from "react";
import { Async } from "@/components/Shell";
import { useTrip } from "@/lib/store";
import { rupiah } from "@/lib/data";

export default function Trips() {
  // Mengambil data dan fungsi trip
  const t = useTrip();
  const has = !!t.tripName;

  // State untuk form perjalanan
  const [n, setN] = useState(t.tripName);
  const [d, setD] = useState(t.destination);
  const [nd, setNd] = useState(t.days.length || 3);
  const [b, setB] = useState(String(t.budget || ""));

  // State untuk menyimpan pesan validasi
  const [e, setE] = useState<{
    n?: string;
    d?: string;
    b?: string;
  }>({});

  // Memvalidasi dan menyimpan data perjalanan
  const submit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();

    const er: typeof e = {};

    if (n.trim().length < 3) {
      er.n = "Nama perjalanan minimal 3 karakter.";
    }

    if (!d.trim()) {
      er.d = "Isi kota atau daerah tujuan.";
    }

    if (!b || Number(b) <= 0) {
      er.b = "Isi anggaran lebih dari Rp0.";
    }

    setE(er);

    if (!er.n && !er.d && !er.b) {
      t.createTrip(n.trim(), d.trim(), nd, Number(b));
    }
  };

  return (
    <>
      <h1>Trip Saya</h1>

      <Async>
        <div className="grid">
          {/* Bagian informasi trip aktif */}
          <section className="card">
            <span className="chip pinkchip">
              {has ? "Trip aktif" : "Belum ada trip"}
            </span>

            <h2 style={{ marginTop: ".6rem" }}>
              {has ? t.tripName : "Buat trip pertamamu"}
            </h2>

            {has ? (
              <>
                <p className="mute">
                  📍 {t.destination} • {t.days.length} hari •{" "}
                  {t.collabs.length + 1} orang
                </p>

                <p className="mute">
                  Anggaran {rupiah(t.budget)}
                </p>

                <p style={{ marginTop: 14 }}>
                  <button
                    className="btn ghost"
                    onClick={() => {
                      if (
                        confirm(
                          "Hapus trip ini beserta rencananya?"
                        )
                      ) {
                        t.deleteTrip();
                      }
                    }}
                  >
                    Hapus trip
                  </button>
                </p>
              </>
            ) : (
              <p className="mute">
                Isi form di samping untuk mulai merencanakan.
              </p>
            )}
          </section>

          {/* Bagian form membuat atau mengubah trip */}
          <form
            className="card"
            onSubmit={submit}
            noValidate
          >
            <h2 style={{ marginTop: 0 }}>
              {has ? "Ubah trip" : "Trip baru"}
            </h2>

            {/* Input nama perjalanan */}
            <label htmlFor="tn">Nama perjalanan</label>
            <input
              id="tn"
              value={n}
              onChange={(x) => setN(x.target.value)}
              aria-invalid={!!e.n}
              aria-describedby={e.n ? "en" : undefined}
            />

            {e.n && (
              <p id="en" className="err">
                {e.n}
              </p>
            )}

            {/* Input tujuan perjalanan */}
            <label htmlFor="td">Tujuan</label>
            <input
              id="td"
              value={d}
              onChange={(x) => setD(x.target.value)}
              aria-invalid={!!e.d}
              aria-describedby={e.d ? "ed" : undefined}
            />

            {e.d && (
              <p id="ed" className="err">
                {e.d}
              </p>
            )}

            {/* Pilihan lama perjalanan */}
            <label htmlFor="nd">Lama perjalanan</label>
            <select
              id="nd"
              value={nd}
              onChange={(x) => setNd(Number(x.target.value))}
            >
              {[1, 2, 3, 4, 5, 6, 7].map((k) => (
                <option key={k} value={k}>
                  {k} hari
                </option>
              ))}
            </select>

            {/* Input anggaran perjalanan */}
            <label htmlFor="tb">Anggaran (Rp)</label>
            <input
              id="tb"
              type="number"
              min={0}
              step={50000}
              value={b}
              onChange={(x) => setB(x.target.value)}
              aria-invalid={!!e.b}
              aria-describedby={e.b ? "eb" : undefined}
            />

            {e.b && (
              <p id="eb" className="err">
                {e.b}
              </p>
            )}

            {/* Tombol menyimpan data trip */}
            <p style={{ marginTop: 16 }}>
              <button className="btn" type="submit">
                {has ? "Simpan perubahan" : "Buat trip"}
              </button>
            </p>
          </form>
        </div>
      </Async>
    </>
  );
}
