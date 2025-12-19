"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({ href, children }) {
  const pathname = usePathname();
  const isActive = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <NextLink
      href={href}
      className={`
        px-6 py-2 rounded font-medium border transition-all duration-200
        ${
          isActive
            ? `
              bg-primary text-white border-primary shadow-sm
            `
            : `
              bg-base-100 text-secondary border-transparent
              hover:bg-base-200 hover:text-primary
            `
        }
        dark:${
          isActive
            ? `
              bg-primary text-white border-primary
            `
            : `
              bg-base-100 text-secondary
              hover:bg-base-200 hover:text-primary
            `
        }
      `}
    >
      {children}
    </NextLink>
  );
}
