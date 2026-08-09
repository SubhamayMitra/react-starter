export interface ApiError {
  message: string;
  status?: number | undefined;
  data?: unknown;
}
