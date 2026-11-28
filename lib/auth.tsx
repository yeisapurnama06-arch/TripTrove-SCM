//DATA login,register,logout DISINI

"use client";

// Slice 1 — Import
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

// Slice 2 — Tipe Data Pengguna
export type User = {
  name: string;
  email: string;
};

// Slice 3 — Tipe Data Autentikasi
type A = {
  user: User | null;
  ready: boolean;
  login: (e: string, p: string) => Promise<string | null>;
  register: (
    n: string,
    e: string,
    p: string
  ) => Promise<string | null>;
  logout: () => void;
};

// Slice 4 — Membuat Context Autentikasi
const Ctx = createContext<A | null>(null);

// Slice 5 — Hook untuk Mengakses Autentikasi
export const useAuth = () => {
  const c = useContext(Ctx);

  if (!c) {
    throw new Error("AuthProvider hilang");
  }

  return c;
};

// Slice 6 — Fungsi Hash Kata Sandi
const hash = async (s: string) => {
  const b = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(s)
  );

  return [...new Uint8Array(b)]
    .map((x) => x.toString(16).padStart(2, "0"))
    .join("");
};

// Slice 7 — Mengambil Data Pengguna dari localStorage
const users = (): Record<string, { name: string; h: string }> => {
  try {
    return JSON.parse(
      localStorage.getItem("tt_users") || "{}"
    );
  } catch {
    return {};
  }
};

/**
 * Auth prototipe:
 * akun disimpan di localStorage browser.
 * Tidak ditujukan untuk produksi.
 */

// Slice 8 — AuthProvider
export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  // Slice 9 — Memeriksa Sesi Login
  useEffect(() => {
    const e = localStorage.getItem("tt_session");
    const u = e ? users()[e] : null;

    if (e && u) {
      setUser({
        name: u.name,
        email: e,
      });
    }

    setReady(true);
  }, []);

  // Slice 10 — Memulai Sesi Pengguna
  const start = (name: string, email: string) => {
    localStorage.setItem("tt_session", email);

    setUser({
      name,
      email,
    });
  };

  // Slice 11 — Proses Login
  const login = async (
    email: string,
    pass: string
  ): Promise<string | null> => {
    const em = email.trim().toLowerCase();
    const u = users()[em];

    if (!u) {
      return "Email belum terdaftar. Silakan daftar dulu.";
    }

    if (u.h !== (await hash(pass))) {
      return "Kata sandi salah.";
    }

    start(u.name, em);

    return null;
  };

  // Slice 12 — Proses Registrasi
  const register = async (
    name: string,
    email: string,
    pass: string
  ): Promise<string | null> => {
    const em = email.trim().toLowerCase();
    const all = users();

    if (all[em]) {
      return "Email ini sudah terdaftar. Silakan masuk.";
    }

    all[em] = {
      name: name.trim(),
      h: await hash(pass),
    };

    localStorage.setItem(
      "tt_users",
      JSON.stringify(all)
    );

    start(name.trim(), em);

    return null;
  };

  // Slice 13 — Proses Logout
  const logout = () => {
    localStorage.removeItem("tt_session");
    setUser(null);
  };

  // Slice 14 — Menyediakan Data Autentikasi
  return (
    <Ctx.Provider
      value={{
        user,
        ready,
        login,
        register,
        logout,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}
