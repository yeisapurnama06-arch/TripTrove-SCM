
"use client";

import { useState, type FormEvent } from "react";
import { useAuth } from "@/lib/auth";

export default function Login() {
  // Mengambil fungsi login dan register
  const { login, register } = useAuth();

  // Menentukan mode masuk atau daftar
  const [mode, setMode] = useState<"in" | "up">("in");

  // State untuk menyimpan data pengguna
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  // State untuk pesan validasi dan error
  const [e, setE] = useState<{
    n?: string;
    m?: string;
    p?: string;
    f?: string;
  }>({});

  // State ketika proses autentikasi berlangsung
  const [busy, setBusy] = useState(false);

  // Fungsi untuk memproses login atau pendaftaran
  const submit = async (
    ev: FormEvent<HTMLFormElement>
  ) => {
    ev.preventDefault();

    const er: typeof e = {};

    // Validasi nama saat mendaftar
    if (mode === "up" && name.trim().length < 2) {
      er.n = "Isi nama minimal 2 karakter.";
    }

    // Validasi email
    if (!email.trim()) {
      er.m = "Isi email kamu.";
    } else if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      er.m =
        "Format email belum benar, contoh: nama@mail.com.";
    }

    // Validasi kata sandi
    if (pass.length < 6) {
      er.p = "Kata sandi minimal 6 karakter.";
    }

    // Menampilkan pesan validasi
    setE(er);

    // Berhenti jika ada input yang tidak valid
    if (er.n || er.m || er.p) {
      return;
    }

    // Menjalankan proses autentikasi
    setBusy(true);

    try {
      const f =
        mode === "in"
          ? await login(email.trim(), pass)
          : await register(name.trim(), email.trim(), pass);

      // Menampilkan pesan jika autentikasi gagal
      if (f) {
        setE({ f });
      }
    } catch {
      // Menangani error yang tidak terduga
      setE({
        f: "Terjadi kesalahan. Silakan coba lagi.",
      });
    } finally {
      // Mengakhiri status proses
      setBusy(false);
    }
  };

  return (
    <main className="authwrap">
      <div className="card authcard">
        {/* Identitas aplikasi */}
        <strong className="authbrand">
          TripTrove
        </strong>

        {/* Judul sesuai mode */}
        <h1>
          {mode === "in"
            ? "Masuk, bestie 💖"
            : "Bikin akun baru ✨"}
        </h1>

        <p className="mute">
          Simpan rencana liburanmu dan ajak teman.
        </p>

        {/* Pilihan mode masuk dan daftar */}
        <div
          className="seg"
          role="tablist"
          aria-label="Mode"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "in"}
            onClick={() => {
              setMode("in");
              setE({});
            }}
          >
            Masuk
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={mode === "up"}
            onClick={() => {
              setMode("up");
              setE({});
            }}
          >
            Daftar
          </button>
        </div>

        {/* Form autentikasi */}
        <form onSubmit={submit} noValidate>
          {/* Nama hanya muncul saat daftar */}
          {mode === "up" && (
            <>
              <label htmlFor="nm">
                Nama
              </label>

              <input
                id="nm"
                value={name}
                autoComplete="name"
                onChange={(x) => setName(x.target.value)}
                aria-invalid={!!e.n}
                aria-describedby={
                  e.n ? "en" : undefined
                }
              />

              {e.n && (
                <p id="en" className="err">
                  {e.n}
                </p>
              )}
            </>
          )}

          {/* Input email */}
          <label htmlFor="em">
            Email
          </label>

          <input
            id="em"
            type="email"
            value={email}
            autoComplete="email"
            onChange={(x) => setEmail(x.target.value)}
            aria-invalid={!!e.m}
            aria-describedby={
              e.m ? "ee" : undefined
            }
          />

          {e.m && (
            <p id="ee" className="err">
              {e.m}
            </p>
          )}

          {/* Input kata sandi */}
          <label htmlFor="pw">
            Kata sandi
          </label>

          <input
            id="pw"
            type="password"
            value={pass}
            autoComplete={
              mode === "in"
                ? "current-password"
                : "new-password"
            }
            onChange={(x) => setPass(x.target.value)}
            aria-invalid={!!e.p}
            aria-describedby={
              e.p ? "ep" : undefined
            }
          />

          {e.p && (
            <p id="ep" className="err">
              {e.p}
            </p>
          )}

          {/* Pesan kegagalan autentikasi */}
          {e.f && (
            <p role="alert" className="err">
              {e.f}
            </p>
          )}

          {/* Tombol submit */}
          <p style={{ marginTop: 16 }}>
            <button
              className="btn full"
              type="submit"
              disabled={busy}
            >
              {busy
                ? "Memproses…"
                : mode === "in"
                  ? "Masuk"
                  : "Daftar"}
            </button>
          </p>
        </form>

        {/* Informasi penyimpanan akun */}
        <p
          className="mute"
          style={{ fontSize: ".8rem" }}
        >
          
        </p>
      </div>
    </main>
  );
}
