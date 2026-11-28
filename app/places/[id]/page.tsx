
"use client";

import { use } from "react";
import Link from "next/link";
import { Async, Empty } from "@/components/Shell";
import PlaceThumb from "@/components/PlaceThumb";
import { useTrip, placeById } from "@/lib/store";
import { PLACES, rupiah } from "@/lib/data";

export default function Detail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // Mengambil ID tempat dari URL
  const { id } = use(params);

  // Mengambil data trip dan detail tempat
  const t = useTrip();
  const p = placeById(id);

  // Mengecek apakah tempat sudah disimpan
  const on = t.saved.includes(id);

  return (
    <>
      <h1>Detail Tempat</h1>

      <Async>
        {!p ? (
          <Empty
            text="Tempat tidak ditemukan."
            href="/places/candi-sunrise"
            cta="Lihat tempat lain"
          />
        ) : (
          <div className="grid">
            {/* Bagian detail tempat */}
            <section className="card">
              <PlaceThumb p={p} size="lg" />

              <h2 style={{ marginTop: 0 }}>{p.name}</h2>

              <p>{p.desc}</p>

              <p className="mute">
                {p.area} • {p.hours} • {rupiah(p.cost)}
              </p>

              <div className="row" style={{ marginTop: 12 }}>
                <button
                  className="btn"
                  aria-pressed={on}
                  onClick={() => t.toggleSave(id)}
                >
                  {on ? "Hapus dari tersimpan" : "Simpan tempat"}
                </button>

                {t.days.map((_, i) => (
                  <button
                    key={i}
                    className="btn sec"
                    onClick={() => t.addToDay(i, id)}
                  >
                    Ke Hari {i + 1}
                  </button>
                ))}
              </div>
            </section>

            {/* Bagian rekomendasi tempat lain */}
            <section className="card">
              <h2 style={{ marginTop: 0 }}>Tempat lain</h2>

              {PLACES.filter((x) => x.id !== id).map((x) => (
                <p key={x.id}>
                  <Link href={`/places/${x.id}`}>
                    {x.name}
                  </Link>{" "}
                  <span className="mute">• {x.area}</span>
                </p>
              ))}
            </section>
          </div>
        )}
      </Async>
    </>
  );
}