export interface RegisterRequest {
  email: string;
  full_name: string;
}

export interface VerifyOTPRequest {
  email: string;
  otp: string;
  fcm_token: string;
}

export interface LoginRequest {
  email: string;
}

export interface GoogleLoginRequest {
  credentials: string;
  fcm_token: string;
}


