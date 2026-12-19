"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface FooterHomeLinkProps {
  className?: string;
  ariaLabel?: string;
  children: React.ReactNode;
}

export default function FooterHomeLink({
  className,
  ariaLabel,
  children,
}: FooterHomeLinkProps) {
  const pathname = usePathname();

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      e.preventDefault();
      if (window.location.hash) {
        window.history.replaceState(null, "", "/");
      }
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
      document.documentElement.scrollTo({ top: 0, left: 0, behavior: "smooth" });
      if (document.body.scrollTop > 0) {
        document.body.scrollTo({ top: 0, left: 0, behavior: "smooth" });
      }
    }
  };

  return (
    <Link
      href="/"
      scroll={true}
      onClick={handleHomeClick}
      aria-label={ariaLabel}
      className={className}
    >
      {children}
    </Link>
  );
}
