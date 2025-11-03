export interface LoginResponse {
  jwt: string;
  success: boolean;
  failureReason?: string;
}