
import { useQuery } from "@tanstack/react-query";
import { fetchUsers } from "../../api/users";

// Query key factory
export const userKeys = {
  all: ["users"],
  lists: () => [...userKeys.all, "list"],
  list: (params) => [...userKeys.lists(), params],
};

// Fetch users with React Query
export function useUsers(params) {
  return useQuery({
    queryKey: userKeys.list(params),
    queryFn: () => fetchUsers(params),
    placeholderData: (previousData) => previousData,
    staleTime: 30_000,
  });
}
