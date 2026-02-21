import RecipeDetailComponent from "@/components/recipe/RecipeDetailComponent";
import Image from "next/image";

const fetchRecipeDetails = async (recipeId) => {
  try {
    const url = process.env.RECIPE_URL;
    if (!url) throw new Error("RECIPE_URL is not defined");

    const res = await fetch(`${url}/${recipeId}`);

    if (!res.ok)
      throw new Error(`Failed to fetch recipe details: ${res.status}`);

    return await res.json();
  } catch (error) {
    console.error("Error fetching recipe details:", error);
    return null;
  }
};

const RecipeDetails = async ({ params }) => {
  const resolvedParams = await params;
  const recipeId = resolvedParams.details;

  console.log(recipeId);

  const recipeDetails = await fetchRecipeDetails(recipeId);

  if (!recipeDetails) {
    return (
      <div className="text-center text-muted-foreground mt-8">
        Recipe not found.
      </div>
    );
  }

  return <RecipeDetailComponent recipeDetails={recipeDetails} />;
};

export default RecipeDetails;
