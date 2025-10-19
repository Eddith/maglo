import { AxiosRequestConfig } from "axios";

// Define the structure of a retry queue item
export type RetryQueueItem = {
  resolve: (value?: unknown) => void;
  reject: (error?: unknown) => void;
  config: AxiosRequestConfig;
};

export type SortOrder = "asc" | "desc" | "";

export type PermissionMap = Record<string, boolean>;
