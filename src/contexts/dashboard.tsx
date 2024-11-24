import { useRouter } from "next/router";
import React, {
  createContext,
  FC,
  ReactNode,
  useEffect,
  useState,
} from "react";

type ContextValue = {
  darkMode: boolean;
  openNav: boolean;
  isActive: (value: string) => boolean;
  toggleNav: () => void;
  toggleMode: () => void;
};

export const DashboardContext = createContext<ContextValue>({} as ContextValue);

const DashboardProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const router = useRouter();
  const [openNav, setOpenNav] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  const html =
    typeof document !== "undefined" ? document?.querySelector?.("html") : null;

  const isActive = (link: string) => {
    return router.pathname.startsWith(link);
  };

  const toggleNav = () => setOpenNav((prev) => !prev);

  const toggleMode = () => setDarkMode((prev) => !prev);

  useEffect(() => {
    if (darkMode) {
      html?.classList?.add("dark");
    } else {
      html?.classList?.remove("dark");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [darkMode]);

  return (
    <DashboardContext.Provider
      value={{
        darkMode,
        openNav,
        isActive,
        toggleNav,
        toggleMode,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export default DashboardProvider;
