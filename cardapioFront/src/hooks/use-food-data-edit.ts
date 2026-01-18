import axios from "axios";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { FoodData } from "../interface/FoodData";

export const API_URL = "http://localhost:8080";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const editData = async (food: FoodData): Promise<any> => {
  const response = await axios.patch(`${API_URL}/food/${food.id}`, food);
  return response.data;
};

export function useFoodEdit() {
  const queryClient = useQueryClient();
  const mutate = useMutation({
    mutationFn: editData,
    retry: 2,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["food-data"] });
    },
  });
  return mutate;
}
