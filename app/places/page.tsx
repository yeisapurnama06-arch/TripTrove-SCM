//simpan LOVEE DISINI
"use client";

import { useState } from "react";
import Link from "next/link";
import { Async } from "@/components/Shell";
import PlaceThumb from "@/components/PlaceThumb";
import { useTrip } from "@/lib/store";
import { PLACES, rupiah } from "@/lib/data";

export default function Places() {
  // Mengambil data trip pengguna
  const t = useTrip();

  // State untuk pencarian dan filter tempat tersimpan
  const [q, setQ] = useState("");
  const [only, setOnly] = useState(false);

  // Menyaring tempat berdasarkan pencarian dan status tersimpan
  const list = PLACES.filter(
    (p) =>
      (!only || t.saved.includes(p.id)) &&
      (p.name + p.area)
        .toLowerCase()
        .includes(q.trim().toLowerCase())
  );

  return (
    <>
      <h1>Tempat</h1>

      <p className="mute">
        Cari inspirasi, simpan favorit, lalu masukkan ke itinerary.
      </p>

      {/* Bagian pencarian tempat */}
      <label htmlFor="q">Cari tempat</label>

      <input
        id="q"
        type="search"
        placeholder="Candi, kopi, Malioboro…"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />

      {/* Filter semua tempat atau tempat tersimpan */}
      <div className="tabs" style={{ marginTop: 10 }}>
        <button
          aria-pressed={!only}
          onClick={() => setOnly(false)}
          className={!only ? "act" : ""}
        >
          Semua ({PLACES.length})
        </button>

        <button
          aria-pressed={only}
          onClick={() => setOnly(true)}
          className={only ? "act" : ""}
        >
          Tersimpan ({t.saved.length})
        </button>
      </div>

      {/* Bagian daftar tempat */}
      <Async>
        {list.length === 0 ? (
          <div className="dash">
            <p>Tidak ada tempat yang cocok.</p>

            <p>
              <button
                className="btn sec"
                onClick={() => {
                  setQ("");
                  setOnly(false);
                }}
              >
                Reset filter
              </button>
            </p>
          </div>
        ) : (
          <div className="grid g3">
            {list.map((p) => {
              const on = t.saved.includes(p.id);

              return (
                <article key={p.id} className="card">
                  <PlaceThumb p={p} />

                  <strong>{p.name}</strong>

                  <p className="mute">
                    {p.area} • {p.hours}
                  </p>

                  <p>
                    <b>{rupiah(p.cost)}</b>
                  </p>

                  {/* Tombol simpan dan detail */}
                  <div className="row" style={{ marginTop: 10 }}>
                    <button
                      className={"btn sm " + (on ? "" : "sec")}
                      aria-pressed={on}
                      onClick={() => t.toggleSave(p.id)}
                    >
                      {on ? "♥ Tersimpan" : "♡ Simpan"} 
                    </button>

                    <Link
                      className="btn sec sm"
                      href={`/places/${p.id}`}
                    >
                      Detail
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </Async>
    </>
  );
}
