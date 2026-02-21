"use client";

import { ChefHat } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Search from "./Search";

const Header = () => {
  const pathname = usePathname();

  const showSearch = pathname !== "/";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center px-6 md:px-8 lg:px-12 gap-4">
        <Link href="/" className="flex items-center gap-2">
          <ChefHat className="h-7 w-7 text-primary" />
          <span className="text-lg font-semibold tracking-tight">Spice</span>
        </Link>

        <div className="flex-1" />

        {showSearch && <Search />}
      </div>
    </header>
  );
};

export default Header;
