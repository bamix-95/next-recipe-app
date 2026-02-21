"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center gap-6 min-h-[calc(100vh-8rem)]">
      <motion.h1
        className="text-3xl md:text-6xl text-center font-bold tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Welcome to Spice 🍳
      </motion.h1>

      <motion.p
        className="text-muted-foreground text-center text-lg md:text-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        Discover, save, and cook your favorite recipes.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 120 }}
      >
        <Button asChild size="lg" className="h-12 text-base font-semibold mt-4">
          <Link
            href="/recipe-list"
            className="hover:scale-105 transition-transform duration-200"
          >
            View Recipes
          </Link>
        </Button>
      </motion.div>
    </div>
  );
}
