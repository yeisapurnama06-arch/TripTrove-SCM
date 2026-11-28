
"use client";

// Slice 1 — Import
import { useState } from "react";
import type { Place } from "@/lib/data";

// Slice 2 — Membuat Warna Gradasi Berdasarkan ID Tempat
const hue = (id: string) =>
  ([...id].reduce((a, c) => a + c.charCodeAt(0), 0) % 60 + 310) % 360;

// Slice 3 — Komponen PlaceThumb
/** Menampilkan foto tempat; jika foto tidak tersedia atau gagal dimuat,
 * tampilkan gradasi warna dan huruf pertama nama tempat.
 */
export default function PlaceThumb({
  p,
  size = "md",
}: {
  p: Place;
  size?: "sm" | "md" | "lg";
}) {
  // Slice 4 — Memeriksa Ketersediaan Gambar
  const [bad, setBad] = useState(!p.img);
  const h = hue(p.id);

  // Slice 5 — Tampilan Gambar atau Placeholder
  return (
    <div
      className={`thumb ${size}`}
      style={
        bad
          ? {
              background: `linear-gradient(
                135deg,
                hsl(${h} 80% 55%),
                hsl(${(h + 40) % 360} 75% 42%)
              )`,
            }
          : undefined
      }
    >
      {bad ? (
        <span aria-hidden="true">{p.name[0]}</span>
      ) : (
        <img
          src={p.img}
          alt={size === "sm" ? "" : p.name}
          loading="lazy"
          onError={() => setBad(true)}
        />
      )}
    </div>
  );
}
