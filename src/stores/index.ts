import { getLS, removeLS, setLS } from "@/lib/utils";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AuthSlice, authSlice } from "./slice/auth";

export type Store = AuthSlice & { reset: () => void };

export const useStore = create<Store>()(
  persist(
    (...a) => ({
      ...authSlice(...a),
      reset: () => {
        authSlice(...a).resetAuth();
      },
    }),
    {
      name: "leadway_voc",
      storage: {
        getItem: getLS,
        setItem: setLS,
        removeItem: removeLS,
      },
    }
  )
);
