"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const RecipeDetailComponent = ({ recipeDetails }) => {
  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <motion.h1
        className="text-3xl font-bold"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {recipeDetails.name}
      </motion.h1>

      {recipeDetails.image && (
        <motion.div
          className="relative w-full h-72 sm:h-96 rounded-lg overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Image
            src={recipeDetails.image}
            alt={recipeDetails.name}
            fill
            className="object-cover w-full h-full rounded-lg"
          />
        </motion.div>
      )}

      <motion.div
        className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm text-muted-foreground"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div>⏱ Prep: {recipeDetails.prepTimeMinutes || 20} mins</div>
        <div>🔥 Cook: {recipeDetails.cookTimeMinutes || 15} mins</div>
        <div>🍽 Servings: {recipeDetails.servings || 1}</div>
        <div>⚡ Difficulty: {recipeDetails.difficulty || "Easy"}</div>
        <div>🌎 Cuisine: {recipeDetails.cuisine || "Unknown"}</div>
        <div>🔥 Calories: {recipeDetails.caloriesPerServing || 0} kcal</div>
      </motion.div>

      {/* Ingredients */}
      {recipeDetails.ingredients && recipeDetails.ingredients.length > 0 && (
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h2 className="text-xl font-semibold mb-2">Ingredients</h2>
          <ul className="list-disc list-inside text-muted-foreground">
            {recipeDetails.ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>
        </motion.div>
      )}

      {/* Instructions */}
      {recipeDetails.instructions && recipeDetails.instructions.length > 0 && (
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <h2 className="text-xl font-semibold mb-2">Instructions</h2>
          <ol className="list-decimal list-inside text-muted-foreground">
            {recipeDetails.instructions.map((step, index) => (
              <li key={index} className="mb-1">
                {step}
              </li>
            ))}
          </ol>
        </motion.div>
      )}

      <motion.div
        className="flex justify-between mt-4 text-sm text-muted-foreground"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <span>
          ⏱ Total Time:{" "}
          {(recipeDetails.prepTimeMinutes || 20) +
            (recipeDetails.cookTimeMinutes || 15)}{" "}
          mins
        </span>
        <span>⭐ {recipeDetails.rating || "4.5"}</span>
      </motion.div>
    </div>
  );
};

export default RecipeDetailComponent;
