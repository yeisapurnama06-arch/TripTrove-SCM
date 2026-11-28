
"use client";

import { useState, type FormEvent } from "react";

import { Async, Empty } from "@/components/Shell";
import { useTrip, placeById } from "@/lib/store";
import { rupiah } from "@/lib/data";

export default function Budget() {
  // Mengambil data perjalanan dari store
  const t = useTrip();

  // State untuk form pengeluaran tambahan
  const [label, setLabel] = useState("");
  const [amt, setAmt] = useState("");

  // State untuk menyimpan pesan validasi
  const [e, setE] = useState<{
    l?: string;
    a?: string;
  }>({});

  // Jika belum ada trip, tampilkan pesan
  if (!t.tripName) {
    return (
      <>
        <h1>Anggaran</h1>

        <Empty
          text="Buat trip dulu untuk mengatur anggaran."
          href="/trips"
          cta="Buat trip baru"
        />
      </>
    );
  }

  // Menghitung biaya tempat untuk setiap hari
  const per = t.days.map((d) =>
    d.reduce(
      (s, id) => s + (placeById(id)?.cost ?? 0),
      0
    )
  );

  // Total biaya seluruh tempat
  const places = per.reduce((a, b) => a + b, 0);

  // Total pengeluaran tambahan
  const extra = t.expenses.reduce(
    (s, x) => s + x.amount,
    0
  );

  // Total keseluruhan biaya perjalanan
  const total = places + extra;

  // Memeriksa apakah anggaran terlampaui
  const over = total > t.budget;

  // Menghitung persentase pemakaian anggaran
  const pct = t.budget
    ? Math.min(
        100,
        Math.round((total / t.budget) * 100)
      )
    : 0;

  // Menambahkan pengeluaran baru
  const add = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();

    const er: typeof e = {};

    // Validasi nama pengeluaran
    if (!label.trim()) {
      er.l =
        "Isi nama pengeluaran, misalnya Makan malam.";
    }

    // Validasi nominal pengeluaran
    if (!amt || Number(amt) <= 0) {
      er.a = "Isi nominal lebih dari Rp0.";
    }

    setE(er);

    // Simpan jika semua input valid
    if (!er.l && !er.a) {
      t.addExpense(label.trim(), Number(amt));

      setLabel("");
      setAmt("");
    }
  };

  return (
    <>
      <h1>Anggaran</h1>

      <Async>
        <div className="grid">
          {/* Ringkasan anggaran */}
          <section className="card">
            <h2 style={{ marginTop: 0 }}>
              Total {rupiah(total)}
            </h2>

            {/* Progress bar penggunaan anggaran */}
            <div
              className={"bar" + (over ? " over" : "")}
              role="progressbar"
              aria-valuenow={pct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Pemakaian anggaran"
            >
              <i style={{ width: `${pct}%` }} />
            </div>

            {/* Sisa atau kelebihan anggaran */}
            <p
              role={over ? "alert" : undefined}
              className={over ? "err" : "mute"}
            >
              {over
                ? `Melebihi anggaran ${rupiah(
                    total - t.budget
                  )}.`
                : `Sisa ${rupiah(
                    t.budget - total
                  )} dari ${rupiah(t.budget)}.`}
            </p>

            {/* Mengatur batas anggaran */}
            <label htmlFor="bg">
              Batas anggaran (Rp)
            </label>

            <input
              id="bg"
              type="number"
              min={0}
              step={50000}
              value={t.budget}
              onChange={(x) =>
                t.setBudget(
                  Math.max(0, Number(x.target.value))
                )
              }
            />

            {/* Rincian biaya perjalanan */}
            <h2>Rincian</h2>

            <p>
              Tiket dan tempat:{" "}
              <strong>{rupiah(places)}</strong>
            </p>

            {per.map((c, i) => (
              <p key={i} className="mute">
                • Hari {i + 1}: {rupiah(c)}
              </p>
            ))}

            <p>
              Pengeluaran lain:{" "}
              <strong>{rupiah(extra)}</strong>
            </p>
          </section>

          {/* Pengeluaran tambahan */}
          <section className="card">
            <h2 style={{ marginTop: 0 }}>
              Pengeluaran lain
            </h2>

            {/* Daftar pengeluaran */}
            {t.expenses.length === 0 ? (
              <p className="mute">
                Belum ada. Tambah makan, transport,
                atau oleh-oleh.
              </p>
            ) : (
              t.expenses.map((x) => (
                <div
                  key={x.id}
                  className="stop"
                  style={{ marginBottom: 6 }}
                >
                  <div className="t">
                    <strong>{x.label}</strong>

                    <p className="mute">
                      {rupiah(x.amount)}
                    </p>
                  </div>

                  {/* Menghapus pengeluaran */}
                  <button
                    className="btn ghost sm"
                    aria-label={`Hapus ${x.label}`}
                    onClick={() => t.removeExpense(x.id)}
                  >
                    Hapus
                  </button>
                </div>
              ))
            )}

            {/* Form tambah pengeluaran */}
            <form onSubmit={add} noValidate>
              <label htmlFor="xl">
                Nama pengeluaran
              </label>

              <input
                id="xl"
                value={label}
                onChange={(x) => setLabel(x.target.value)}
                aria-invalid={!!e.l}
                aria-describedby={e.l ? "el" : undefined}
              />

              {e.l && (
                <p id="el" className="err">
                  {e.l}
                </p>
              )}

              <label htmlFor="xa">
                Nominal (Rp)
              </label>

              <input
                id="xa"
                type="number"
                min={0}
                step={5000}
                value={amt}
                onChange={(x) => setAmt(x.target.value)}
                aria-invalid={!!e.a}
                aria-describedby={e.a ? "ea" : undefined}
              />

              {e.a && (
                <p id="ea" className="err">
                  {e.a}
                </p>
              )}

              <p style={{ marginTop: 14 }}>
                <button className="btn" type="submit">
                  Tambah pengeluaran
                </button>
              </p>
            </form>
          </section>
        </div>
      </Async>
    </>
  );
}