"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface MenuProps {
  home?: boolean;
  isContactVisible?: boolean;
}

const Menubar = ({ home, isContactVisible = false }: MenuProps) => {
  const pathname = usePathname();

  return (
    <nav className={home ? "hidden sm:block" : ""}>
      <ul className={home ? "flex items-center gap-1 rounded-full border border-[#e7e9ee] bg-white p-1 text-sm font-bold text-[#667085]" : "flex flex-wrap items-center gap-5 text-sm font-bold text-[#667085]"}>
        {[
          ["/", "Home"],
          ["/projects", "Projects"],
          ["/about", "About"],
          ...(isContactVisible ? [["/contact", "Contact"]] : []),
        ].map(([href, label]) => (
          <li key={href}>
            <Link
              href={href}
              className={
                home
                  ? `block rounded-full px-4 py-2 transition ${pathname === href ? "bg-[#111827] text-white" : "hover:text-[#111827]"}`
                  : `transition hover:text-[#7055d9] ${pathname === href ? "text-[#7055d9]" : ""}`
              }
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Menubar;
