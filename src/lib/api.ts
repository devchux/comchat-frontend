import { useStore } from "@/stores";
import axios, { CreateAxiosDefaults } from "axios";

export const createApiClient = (params?: {
  baseUrl?: string;
  useAuth?: boolean;
}) => {
  const { baseUrl, useAuth = true } = params || {};
  const baseURL = baseUrl || (process.env.NEXT_PUBLIC_API_URL as string);

  const subscription = useStore.subscribe(() => {});

  subscription();

  const { auth } = useStore.getState();

  const config: CreateAxiosDefaults = { baseURL };

  if (useAuth) {
    config["headers"] = {
      ...config?.["headers"],
      Authorization: `Bearer ${auth.token}`,
    };
  }

  const client = axios.create(config);

  client.interceptors.response.use(
    function (response) {
      return response.data;
    },
    function (error) {
      return Promise.reject(error);
    }
  );

  const setBaseURL = (url: string) => {
    client.defaults.baseURL = url;
  };

  return { client, setBaseURL };
};
