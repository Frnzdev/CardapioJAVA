import axios from "axios";

import { useMutation, useQueryClient } from "@tanstack/react-query";

export const API_URL = "http://localhost:8080";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const deleteData = async (id: number): Promise<any> => {
  const response = await axios.delete(`${API_URL}/food/${id}`);
  return response.data;
};

export function useFoodDataDelete() {
  const queryClient = useQueryClient();
  const mutate = useMutation({
    mutationFn: deleteData,
    retry: 2,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["food-data"] });
    },
  });
  return mutate;
}
