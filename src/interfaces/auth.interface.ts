/**
 * Authentication Request Interface
 */
export interface ILoginRequest {
  email: string;
  password: string;
}

/**
 * Authentication Response Interface
 * Structure returned from login endpoint
 */
export interface IAuthResponse {
  access_token: string;
  user: {
    id: number;
    email: string;
    name: string;
    isAdmin: boolean;
  };
}

/**
 * JWT Payload Interface
 * Structure of decoded JWT token
 */
export interface IJwtPayload {
  sub: number;
  email: string;
  isAdmin: boolean;
  iat?: number;
  exp?: number;
}

/**
 * Registration Request Interface
 */
export interface IRegisterRequest {
  email: string;
  password: string;
  name: string;
}

/**
 * User Registration Response Interface
 */
export interface IRegisterResponse {
  id: number;
  email: string;
  name: string;
  created_at: Date;
}
