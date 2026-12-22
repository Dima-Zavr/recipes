import { api } from "../api/api";
import { changeAllRecipes } from "../store/allRecipesSlice";
import { addLikeRecipes, eraseLikeRecipes } from "../store/likeRecipesSlice";
import { changeMyRecipes } from "../store/myRecipesSlice";

export const like = (event, dispatch, recipe, isLike) => {
    event.stopPropagation();

    if (isLike) {
        dispatch(eraseLikeRecipes(recipe.id));
    } else {
        const newRecipe = Object.assign({}, recipe);
        newRecipe.like = !isLike;
        dispatch(addLikeRecipes([newRecipe]));
    }

    api.post(
        "/recipes/like_recipe/" + recipe.id + "/",
        {},
        localStorage.getItem("access_token")
    ).then();

    dispatch(changeAllRecipes({ id: recipe.id }));
    dispatch(changeMyRecipes({ id: recipe.id }));

    return !isLike;
};
