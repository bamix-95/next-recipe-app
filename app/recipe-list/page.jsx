import RecipeCard from "@/components/recipe/RecipeCard";

const fetchAllRecipes = async () => {
  try {
    const url = process.env.RECIPE_URL;
    if (!url) throw new Error("RECIPE_URL is not defined");

    const res = await fetch(url);

    if (!res.ok) throw new Error(`Failed to fetch recipes: ${res.status}`);

    const data = await res.json();
    console.log("API Response:", data);

    return data.recipes || [];
  } catch (error) {
    console.error("Error fetching recipes:", error);
    return [];
  }
};

const RecipeLists = async () => {
  const recipes = await fetchAllRecipes();

  if (!recipes || recipes.length === 0) {
    return (
      <p className="text-center text-muted-foreground mt-8">
        No recipes found.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {recipes.map((recipe) => (
        <RecipeCard recipe={recipe} key={recipe.id} />
      ))}
    </div>
  );
};

export default RecipeLists;
