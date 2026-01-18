import axios from "axios";
import type { FoodData } from "../interface/FoodData";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const API_URL = "http://localhost:8080";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const postData = async (data: FoodData): Promise<any> => {
  const response = await axios.post(`${API_URL}/food`, data);
  return response.data;
};

export function useFoodDataMutate() {
  const queryClient = useQueryClient();
  const mutate = useMutation({
    mutationFn: postData,
    retry: 2,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["food-data"] });
    },
  });
  return mutate;
}
