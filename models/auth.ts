export interface RegisterRequest {
  email: string;
  full_name: string;
}

export interface VerifyOTPRequest {
  email: string;
  otp: string;
}

export interface LoginRequest {
  email: string;
}

export interface GoogleLoginRequest {
  credentials: string;
}


