export interface APIResponse<T = unknown> {
  success: boolean;
  data?: T;
  meta?: Meta;
  error?: APIError;
}

export interface Meta {
  totalCount: number;
}
export interface APIError {
  message: string;
  code?: string; // Optional: for specific error identifiers (e.g., "VALIDATION_ERROR", "NETWORK_ERROR")
  field?: string; // Optional: for form field-specific errors
}
