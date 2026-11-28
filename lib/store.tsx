//MENAMBAH, MENGHAPUS, MENGUBAH DATA TRIP, TEMAN, PENGELUARAN, DAN MENYIMPAN KE LOCALSTORAGE DISINI
//tempat yang menghubungkan data dengan halaman TripTrove.
   
"use client";

// Slice 1 — Import
import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from "react";

import { PLACES } from "./data";

// Slice 2 — Tipe Data Kolaborator
export type Collab = {
  name: string;
  email: string;
};

// Slice 3 — Tipe Data Pengeluaran
export type Expense = {
  id: string;
  label: string;
  amount: number;
};

// Slice 4 — Struktur Data Trip
type Data = {
  tripName: string;
  destination: string;
  budget: number;
  days: string[][];
  saved: string[];
  collabs: Collab[];
  expenses: Expense[];
};

// Slice 5 — Data Awal
const EMPTY: Data = {
  tripName: "",
  destination: "",
  budget: 0,
  days: [],
  saved: [],
  collabs: [],
  expenses: [],
};

// Slice 6 — Tipe Data Store
type S = Data & {
  toast: string;
  notify: (m: string) => void;

  createTrip: (
    n: string,
    d: string,
    days: number,
    b: number
  ) => void;

  deleteTrip: () => void;
  setBudget: (b: number) => void;

  toggleSave: (id: string) => void;
  addToDay: (d: number, id: string) => void;
  removeFromDay: (d: number, i: number) => void;
  move: (d: number, i: number, dir: -1 | 1) => void;
  addDay: () => void;

  invite: (c: Collab) => void;
  removeCollab: (e: string) => void;

  addExpense: (label: string, amount: number) => void;
  removeExpense: (id: string) => void;
};

// Slice 7 — Membuat Context
const Ctx = createContext<S | null>(null);

// Slice 8 — Hook untuk Mengakses Data Trip
export const useTrip = () => {
  const c = useContext(Ctx);

  if (!c) {
    throw new Error("TripProvider hilang");
  }

  return c;
};

// Slice 9 — TripProvider
export function TripProvider({
  uid,
  children,
}: {
  uid: string;
  children: ReactNode;
}) {
  const key = "tt_data_" + uid;

  const [d, setD] = useState<Data>(EMPTY);
  const [loaded, setLoaded] = useState(false);
  const [toast, setToast] = useState("");

  // Slice 10 — Memuat Data dari localStorage
  useEffect(() => {
    try {
      const r = localStorage.getItem(key);

      if (r) {
        setD({
          ...EMPTY,
          ...JSON.parse(r),
        });
      } else {
        setD(EMPTY);
      }
    } catch {
      setD(EMPTY);
    }

    setLoaded(true);
  }, [key]);

  // Slice 11 — Menyimpan Data ke localStorage
  useEffect(() => {
    if (!loaded) return;

    try {
      localStorage.setItem(key, JSON.stringify(d));
    } catch {
      // Penyimpanan gagal, misalnya karena kuota penuh.
    }
  }, [d, loaded, key]);

  // Slice 12 — Notifikasi Toast
  const notify = useCallback((m: string) => {
    setToast(m);

    setTimeout(() => {
      setToast("");
    }, 2500);
  }, []);

  // Slice 13 — Memperbarui Isi Hari
  const day = (
    i: number,
    f: (a: string[]) => string[]
  ) => {
    setD((x) => ({
      ...x,
      days: x.days.map((a, k) =>
        k === i ? f(a) : a
      ),
    }));
  };

  // Slice 14 — Kumpulan Fungsi Trip
  const v: S = {
    ...d,
    toast,
    notify,

    // Membuat atau memperbarui trip
    createTrip: (n, dest, nd, b) => {
      setD((x) => ({
        ...x,
        tripName: n,
        destination: dest,
        budget: b,
        days: Array.from(
          { length: nd },
          (_, i) => x.days[i] ?? []
        ),
      }));

      notify("Trip disimpan");
    },

    // Menghapus data trip
    deleteTrip: () => {
      setD((x) => ({
        ...x,
        tripName: "",
        destination: "",
        budget: 0,
        days: [],
        expenses: [],
      }));

      notify("Trip dihapus");
    },

    // Mengubah anggaran
    setBudget: (b) => {
      setD((x) => ({
        ...x,
        budget: b,
      }));
    },

    // Menyimpan atau menghapus tempat favorit
    toggleSave: (id) => {
      const on = d.saved.includes(id);

      setD((x) => ({
        ...x,
        saved: on
          ? x.saved.filter((s) => s !== id)
          : [...x.saved, id],
      }));

      notify(
        on
          ? "Dihapus dari tersimpan"
          : "Tempat disimpan"
      );
    },

    // Menambahkan tempat ke itinerary
    addToDay: (i, id) => {
      day(i, (a) =>
        a.includes(id) ? a : [...a, id]
      );

      notify("Ditambahkan ke Hari " + (i + 1));
    },

    // Menghapus tempat dari itinerary
    removeFromDay: (i, k) => {
      day(i, (a) =>
        a.filter((_, j) => j !== k)
      );

      notify("Tempat dihapus dari hari");
    },

    // Mengubah urutan tempat
    move: (i, k, dir) =>
      day(i, (a) => {
        const b = [...a];
        const j = k + dir;

        if (j < 0 || j >= b.length) {
          return a;
        }

        [b[k], b[j]] = [b[j], b[k]];

        return b;
      }),

    // Menambahkan hari perjalanan
    addDay: () => {
      setD((x) => ({
        ...x,
        days: [...x.days, []],
      }));

      notify("Hari baru ditambahkan");
    },

    // Menambahkan teman kolaborator
    invite: (c) => {
      setD((x) => ({
        ...x,
        collabs: [...x.collabs, c],
      }));

      notify("Undangan terkirim ke " + c.email);
    },

    // Menghapus teman kolaborator
    removeCollab: (e) => {
      setD((x) => ({
        ...x,
        collabs: x.collabs.filter(
          (c) => c.email !== e
        ),
      }));

      notify("Teman dihapus");
    },

    // Menambahkan pengeluaran
    addExpense: (label, amount) => {
      setD((x) => ({
        ...x,
        expenses: [
          ...x.expenses,
          {
            id: String(Date.now()),
            label,
            amount,
          },
        ],
      }));

      notify("Pengeluaran ditambahkan");
    },

    // Menghapus pengeluaran
    removeExpense: (id) => {
      setD((x) => ({
        ...x,
        expenses: x.expenses.filter(
          (e) => e.id !== id
        ),
      }));

      notify("Pengeluaran dihapus");
    },
  };

  // Slice 15 — Menyediakan Data kepada Komponen
  return (
    <Ctx.Provider value={v}>
      {children}
    </Ctx.Provider>
  );
}

// Slice 16 — Mencari Tempat Berdasarkan ID
export const placeById = (id: string) =>
  PLACES.find((p) => p.id === id);
