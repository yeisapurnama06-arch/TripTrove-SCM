
"use client";

import { useState, type FormEvent } from "react";

import { Async, Empty } from "@/components/Shell";
import { useTrip } from "@/lib/store";

export default function Collab() {
  // Mengambil data kolaborator dari store
  const t = useTrip();

  // State untuk menyimpan nama dan email teman
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // State untuk menyimpan pesan validasi
  const [e, setE] = useState<{
    n?: string;
    m?: string;
  }>({});

  // Fungsi untuk mengirim undangan
  const submit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();

    const er: typeof e = {};

    // Validasi nama
    if (!name.trim()) {
      er.n = "Isi nama teman.";
    }

    // Validasi email
    if (!email.trim()) {
      er.m = "Isi email teman.";
    } else if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      er.m =
        "Format email belum benar, contoh: nama@mail.com.";
    } else if (
      t.collabs.some(
        (c) => c.email === email.trim()
      )
    ) {
      er.m = "Email ini sudah diundang.";
    }

    // Menampilkan pesan validasi
    setE(er);

    // Menyimpan undangan jika semua input valid
    if (!er.n && !er.m) {
      t.invite({
        name: name.trim(),
        email: email.trim(),
      });

      // Mengosongkan form setelah berhasil
      setName("");
      setEmail("");
    }
  };

  return (
    <>
      {/* Judul halaman */}
      <h1>Kolaborator</h1>

      <Async>
        <div className="grid">
          {/* Daftar kolaborator */}
          <section>
            {t.collabs.length === 0 ? (
              // Ditampilkan jika belum ada undangan
              <Empty
                text="Belum ada teman yang diundang."
                href="#nm"
                cta="Undang teman"
              />
            ) : (
              // Menampilkan setiap kolaborator
              t.collabs.map((c) => (
                <div
                  className="card stop"
                  key={c.email}
                  style={{ marginBottom: 8 }}
                >
                  {/* Inisial nama teman */}
                  <span className="n">
                    {c.name[0]}
                  </span>

                  {/* Informasi kolaborator */}
                  <div className="t">
                    <strong>{c.name}</strong>

                    <p className="mute">
                      {c.email}
                    </p>
                  </div>

                  {/* Tombol hapus kolaborator */}
                  <button
                    className="btn ghost"
                    aria-label={`Hapus ${c.name}`}
                    onClick={() =>
                      t.removeCollab(c.email)
                    }
                  >
                    Hapus
                  </button>
                </div>
              ))
            )}
          </section>

          {/* Form undangan teman */}
          <form
            className="card"
            onSubmit={submit}
            noValidate
          >
            <h2 style={{ marginTop: 0 }}>
              Undang teman
            </h2>

            {/* Input nama */}
            <label htmlFor="nm">
              Nama
            </label>

            <input
              id="nm"
              value={name}
              onChange={(x) => setName(x.target.value)}
              aria-invalid={!!e.n}
              aria-describedby={
                e.n ? "e1" : undefined
              }
            />

            {e.n && (
              <p id="e1" className="err">
                {e.n}
              </p>
            )}

            {/* Input email */}
            <label htmlFor="em">
              Email
            </label>

            <input
              id="em"
              type="email"
              value={email}
              onChange={(x) => setEmail(x.target.value)}
              aria-invalid={!!e.m}
              aria-describedby={
                e.m ? "e2" : undefined
              }
            />

            {e.m && (
              <p id="e2" className="err">
                {e.m}
              </p>
            )}

            {/* Tombol kirim undangan */}
            <p style={{ marginTop: 16 }}>
              <button
                className="btn"
                type="submit"
              >
                Kirim undangan
              </button>
            </p>
          </form>
        </div>
      </Async>
    </>
  );
}
