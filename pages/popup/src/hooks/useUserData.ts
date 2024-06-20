import axios from "axios";
import useSWR from "swr";
import { User } from "../types/user";


export function useUserData(url: string): { user: User | undefined, isLoading: boolean, isError: Error | null } {
  const fetcher = (url: string) => axios.get(url).then((res) => res.data);

  const { data, error, isLoading } = useSWR<User>(url, fetcher);

  return {
    user: data,
    isLoading,
    isError: error,
  };
}

