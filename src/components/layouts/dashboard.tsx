import { cn, nameAcronym } from "@/lib/utils";
import Link from "next/link";
import React, { FC, ReactNode, useContext } from "react";
import { FaMessage, FaMoon, FaSun, FaUserGroup } from "react-icons/fa6";
import { GiHamburgerMenu, GiPublicSpeaker } from "react-icons/gi";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { DashboardContext } from "@/contexts/dashboard";
import { useStore } from "@/stores";

const NAV_LINKS: Array<{ title: string; link: string; icon: ReactNode }> = [
  {
    icon: <GiPublicSpeaker />,
    title: "Announcements",
    link: "/announcements",
  },
  {
    icon: <FaMessage />,
    title: "Chat",
    link: "/chat",
  },
  {
    icon: <FaUserGroup />,
    title: "Users",
    link: "/users",
  },
];

const DashboardLayout: FC<{ children: ReactNode }> = ({ children }) => {
  const { auth } = useStore()
  const { darkMode, openNav, isActive, toggleNav, toggleMode } =
    useContext(DashboardContext);

  return (
    <main className="h-dvh overflow-hidden">
      <div className="border-b border-b-slate-600 h-[4em]">
        <nav className="w-full mx-auto h-full flex items-center justify-between px-5">
          <div className="flex items-center gap-5">
            <button onClick={toggleNav}>
              <GiHamburgerMenu className="w-5 h-5" />
            </button>
            <Link href="/" className="text-2xl font-bold">
              1click
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={toggleMode}>
              {darkMode ? (
                <FaSun className="w-4 h-5" />
              ) : (
                <FaMoon className="w-4 h-5" />
              )}
            </button>
            <Avatar className="cursor-pointer">
              <AvatarImage src={auth.details?.avatar} />
              <AvatarFallback>{nameAcronym(auth.details?.firstName ?? '', auth.details?.lastName ?? '')}</AvatarFallback>
            </Avatar>
          </div>
        </nav>
      </div>
      <div className="flex h-[calc(100dvh_-_4em)] mx-auto">
        <section
          className={cn("w-full max-w-[18em] h-full overflow-x-hidden", {
            "w-0": !openNav,
          })}
        >
          <div className="py-8 flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                href={item.link}
                key={item.title}
                className={cn(
                  "flex w-full items-center gap-3 py-3 px-5 hover:bg-gray-400/15",
                  { "border-r-4 border-r-slate-500": isActive(item.link) }
                )}
              >
                {item.icon}
                <span className="font-semibold text-lg">{item.title}</span>
              </Link>
            ))}
          </div>
        </section>
        <section className="w-full h-full max-w-[calc(100%_-_18em)] border-x border-x-slate-600 overflow-auto">
          {children}
        </section>
      </div>
    </main>
  );
};

export default DashboardLayout;
