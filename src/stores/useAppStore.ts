import {create} from "zustand"
import {devtools} from "zustand/middleware"
import { createRecipeSlice, type RecipeSliceType } from "./recipeSlice"
import {type FavoritesSliceType, createFavoritesSlice} from "./favoritesSlice"
import {type NotificationSliceType, createNotificationSlice} from './notificationSlice'

export const useAppStore = create<RecipeSliceType & FavoritesSliceType & NotificationSliceType>()(devtools ((...a)=>({
...createRecipeSlice(...a),
...createFavoritesSlice(...a),
...createNotificationSlice(...a),
})))