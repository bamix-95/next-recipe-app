"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const RecipeCard = ({ recipe }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      whileHover={{ scale: 1.05 }}
      className="relative"
    >
      <Link
        href={`/recipe-list/${recipe?.id}`}
        className="block border border-border rounded-lg shadow-md bg-accent overflow-hidden"
      >
        <span className="absolute top-2 left-2 bg-primary text-white text-xs px-2 py-1 rounded">
          New
        </span>

        <div className="relative w-full h-72 sm:h-48">
          {recipe?.image && (
            <Image
              src={recipe.image}
              alt={recipe.name}
              fill
              className="object-cover w-full h-full rounded-lg"
            />
          )}
        </div>

        <div className="px-4 py-6">
          <h3 className="text-lg text-foreground font-semibold truncate">
            {recipe?.name}
          </h3>
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
            {recipe?.cuisine}
          </p>

          <div className="flex justify-between mt-2 text-sm text-muted-foreground">
            <span>
              ⏱{" "}
              {(recipe?.prepTimeMinutes || 20) +
                (recipe?.cookTimeMinutes || 15)}{" "}
              mins
            </span>
            <span>⭐ {recipe?.rating || "4.5"}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default RecipeCard;
