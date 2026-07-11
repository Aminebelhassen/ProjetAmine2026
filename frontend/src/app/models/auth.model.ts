export interface LoginRequest {
  username: string;
  password: string;
}

export interface AuthResponse {
  message: string;
  username: string;
}