import { createApiClient } from "@/lib/api";
import { useToast } from "./use-toast";
import { useMutation } from "@tanstack/react-query";
import { useCallback } from "react";
import { AxiosError } from "axios";

export interface ISendOptions<T, Variables> {
  params?: unknown;
  useAuth?: boolean;
  baseUrl?: string;
  onSuccess?: (data: T, variables: Variables) => void;
  hideToast?: "none" | "success" | "error" | "all";
  successMessage?: string;
  errorMessage?: string;
  enabled?: boolean;
  onError?: (error: Error, variables: Variables) => void;
  method?: "post" | "put" | "patch";
}

export const useSend = <Variables, T = unknown>(
  url: string,
  options: ISendOptions<T, Variables> = {}
) => {
  const {
    params,
    useAuth = true,
    baseUrl,
    onSuccess,
    successMessage,
    errorMessage,
    onError,
    hideToast = "none",
    method = "post",
  } = options;
  const { client } = createApiClient({ useAuth, baseUrl });
  const { toast } = useToast();
  const mutationFn = useCallback(
    async (variables: Variables) => {
      const { data } = await client[method](url, variables, { params });

      return data;
    },
    [client, method, params, url]
  );
  const mutation = useMutation({
    mutationFn,
    onSuccess(data, variables) {
      onSuccess?.(data, variables);
      if (!["success", "all"].includes(hideToast))
        toast({
          variant: "success",
          title: "Success",
          description: successMessage,
        });
    },
    onError(err, variables) {
      onError?.(err, variables);
      const error = err as AxiosError<{
        message: string;
        error: string;
        statusCode: number;
      }>;
      if (!["error", "all"].includes(hideToast))
        toast({
          variant: "destructive",
          title: "Error",
          description: error?.response?.data?.message || errorMessage,
        });
    },
  });

  return { ...mutation };
};
