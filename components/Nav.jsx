"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { links } from "@/lib/data";

const Nav = ({ className = "", onNavigate }) => {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className={className}>
      {links.map((link) => {
        const active = link.path === pathname;
        return (
          <Link
            key={link.path}
            href={link.path}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`py-2 font-medium border-b-2 transition-colors hover:text-accent ${
              active ? "text-accent border-accent" : "border-transparent"
            }`}
          >
            {link.name}
          </Link>
        );
      })}
    </nav>
  );
};

export default Nav;
