import axios from "axios";
import useSWR from "swr";
import { User } from "../types/user";

const getToken = async () => {
  return new Promise<string>((resolve) => {
    chrome.storage.local.get(['token'], (result) => resolve(result.token));
  });
};

const fetcher = async (url: string) => {
  const token = await getToken();
  if (!token) {
    throw new Error("No token found");
  }
  const response = await axios.get(url, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export function useUserData(url: string) {
  const { data, error, isLoading, mutate } = useSWR<User>(url, fetcher, {
    revalidateOnFocus: false,
    shouldRetryOnError: false,
  });

  return {
    user: data,
    isLoading,
    isError: error,
    mutate
  };
}